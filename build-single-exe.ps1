$ErrorActionPreference = "Stop"

$root = $PSScriptRoot
$dist = Join-Path $root "dist"
$work = Join-Path $dist ("jupiter-build-" + [Guid]::NewGuid().ToString("N"))
$runtime = Join-Path $work "runtime"
$appStage = Join-Path $work "app"
$sourceFile = Join-Path $work "JupiterLauncher.cs"
$stubFile = Join-Path $work "JupiterLauncher.stub.exe"
$payloadFile = Join-Path $work "runtime.zip"
$outputTemp = Join-Path $work "JupiterBrowser.exe"
$electronDist = Join-Path $root "app\node_modules\electron\dist"
$asarCli = Join-Path $root "app\node_modules\@electron\asar\bin\asar.js"
$node = Join-Path $root "node-v26.8.1-win-x64\node-v26.8.1-win-x64\node.exe"
$compiler = Join-Path $env:WINDIR "Microsoft.NET\Framework64\v4.0.30319\csc.exe"
$icon = Join-Path $root "app\assets\jupiter-icon.ico"
$reseditModule = Join-Path $root "app\node_modules\resedit"
$appPackage = Get-Content -LiteralPath (Join-Path $root "app\package.json") -Raw | ConvertFrom-Json
$version = [string]$appPackage.version
$output = Join-Path $root "JupiterBrowser-$version.exe"
$buildId = [Guid]::NewGuid().ToString("N").Substring(0,12)

if (!(Test-Path -LiteralPath $electronDist)) { throw "Electron runtime was not found. Run npm install in the app folder." }
if (!(Test-Path -LiteralPath $asarCli)) { throw "The asar packer was not found. Run npm install in the app folder." }
if (!(Test-Path -LiteralPath $compiler)) { throw ".NET Framework C# compiler was not found on this Windows system." }
if (!(Test-Path -LiteralPath $icon)) { throw "The Jupiter Browser icon was not found at $icon." }
if (!(Test-Path -LiteralPath $reseditModule)) { throw "The Windows executable icon editor was not found. Run npm install in the app folder." }
if (!(Test-Path -LiteralPath $node)) { $node = (Get-Command node.exe -ErrorAction Stop).Source }
if (!(Test-Path -LiteralPath $dist)) { New-Item -ItemType Directory -Path $dist | Out-Null }

New-Item -ItemType Directory -Path $appStage,$runtime | Out-Null
try {
    $appFiles = @("main.js", "preload.js", "profiles-preload.js", "profiles.js", "profiles.html", "renderer.js", "settings.js", "games.js", "storage-bootstrap.js", "index.html", "styles.css", "package.json")
    foreach ($file in $appFiles) {
        Copy-Item -LiteralPath (Join-Path $root "app\$file") -Destination $appStage
    }
    Copy-Item -LiteralPath (Join-Path $root "app\assets") -Destination (Join-Path $appStage "assets") -Recurse
    foreach ($payloadFolder in @("optional-emulators", "optional-emulator-sources", "homebrew-roms")) {
        $stagedPayload = Join-Path $appStage "assets\$payloadFolder"
        if (Test-Path -LiteralPath $stagedPayload) { Remove-Item -LiteralPath $stagedPayload -Recurse -Force }
    }

    & $node $asarCli pack $appStage (Join-Path $runtime "app.asar")
    if ($LASTEXITCODE -ne 0) { throw "Could not package the browser application." }

    Copy-Item -Path (Join-Path $electronDist "*") -Destination $runtime -Recurse -Force
    Move-Item -LiteralPath (Join-Path $runtime "electron.exe") -Destination (Join-Path $runtime "Jupiter Browser.exe") -Force

    $iconPatchSource = Join-Path $work "patch-windows-icon.cjs"
    $reseditRequire = $reseditModule.Replace("\", "/")
    $iconPatchScript = @"
const fs = require("node:fs/promises");
const { NtExecutable, NtExecutableResource, Resource, Data } = require("$reseditRequire");
(async () => {
  const file = process.argv[2];
  const iconPath = process.argv[3];
  const executable = NtExecutable.from(await fs.readFile(file));
  const resources = NtExecutableResource.from(executable);
  const versions = Resource.VersionInfo.fromEntries(resources.entries);
  const languages = versions.length ? versions[0].getAllLanguagesForStringValues() : [];
  const language = languages.length ? languages[0].lang : 0x0409;
  const icon = Data.IconFile.from(await fs.readFile(iconPath));
  Resource.IconGroupEntry.replaceIconsForResource(resources.entries, 1, language, icon.icons.map(item => item.data));
  resources.outputResource(executable);
  await fs.writeFile(file, Buffer.from(executable.generate()));
})().catch(error => { console.error(error); process.exitCode = 1; });
"@
    Set-Content -LiteralPath $iconPatchSource -Value $iconPatchScript -Encoding UTF8
    & $node $iconPatchSource (Join-Path $runtime "Jupiter Browser.exe") $icon
    if ($LASTEXITCODE -ne 0) { throw "Could not apply the Jupiter Browser icon to its Chromium runtime." }

    $runtimeResources = Join-Path $runtime "resources"
    New-Item -ItemType Directory -Force -Path $runtimeResources | Out-Null
    Move-Item -LiteralPath (Join-Path $runtime "app.asar") -Destination (Join-Path $runtimeResources "app.asar") -Force
    $bundledEmulators = Join-Path $root "app\assets\optional-emulators"
    $emulatorSources = Join-Path $root "app\assets\optional-emulator-sources"
    $homebrewRoms = Join-Path $root "app\assets\homebrew-roms"
    if (Test-Path -LiteralPath $bundledEmulators) {
        Copy-Item -LiteralPath $bundledEmulators -Destination (Join-Path $runtimeResources "Emulators") -Recurse
    }
    if (Test-Path -LiteralPath $emulatorSources) {
        Copy-Item -LiteralPath $emulatorSources -Destination (Join-Path $runtimeResources "Emulator-Licenses-Sources") -Recurse
    }
    if (Test-Path -LiteralPath $homebrewRoms) {
        Copy-Item -LiteralPath $homebrewRoms -Destination (Join-Path $runtimeResources "Homebrew-ROMs") -Recurse
    }

    $escapedVersion = $version.Replace("\", "\\").Replace('"', '\"')
    $launcherSource = @"
using System;
using System.Diagnostics;
using System.IO;
using System.IO.Compression;
using System.Reflection;
using System.Runtime.InteropServices;
using System.Text;
using System.Threading;
using System.Windows.Forms;
[assembly: AssemblyVersion("$escapedVersion.0")]
[assembly: AssemblyFileVersion("$escapedVersion.0")]
internal static class JupiterLauncher {
 delegate bool EnumWindowsCallback(IntPtr window, IntPtr parameter);
 const uint WM_CLOSE=0x0010;
 [DllImport("user32.dll")] static extern bool EnumWindows(EnumWindowsCallback callback, IntPtr parameter);
 [DllImport("user32.dll",CharSet=CharSet.Unicode)] static extern int GetWindowText(IntPtr window, StringBuilder text, int maxCount);
 [DllImport("user32.dll")] static extern bool GetWindowThreadProcessId(IntPtr window, out uint processId);
 [DllImport("user32.dll")] static extern bool PostMessage(IntPtr window, uint message, IntPtr wParam, IntPtr lParam);
 static System.Collections.Generic.Dictionary<int,Process> FindJupiterProcesses(string currentRuntime) {
  System.Collections.Generic.Dictionary<int,Process> processes=new System.Collections.Generic.Dictionary<int,Process>();
  string runtimeRoot=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"JupiterBrowser","Runtime-");
  foreach(Process process in Process.GetProcessesByName("Jupiter Browser")) {
   try {
    string image=process.MainModule.FileName;
    if(image.StartsWith(runtimeRoot,StringComparison.OrdinalIgnoreCase)
     && !image.StartsWith(Path.GetFullPath(currentRuntime)+Path.DirectorySeparatorChar,StringComparison.OrdinalIgnoreCase)) processes[process.Id]=process;
    else process.Dispose();
   } catch { process.Dispose(); }
  }
  return processes;
 }
 static System.Collections.Generic.List<IntPtr> FindJupiterWindows(System.Collections.Generic.HashSet<int> processIds) {
  System.Collections.Generic.List<IntPtr> windows=new System.Collections.Generic.List<IntPtr>();
  EnumWindows(delegate(IntPtr window, IntPtr parameter) {
   uint processId; GetWindowThreadProcessId(window,out processId);
   if(processId==0 || !processIds.Contains((int)processId)) return true;
   StringBuilder title=new StringBuilder(512);
   GetWindowText(window,title,title.Capacity);
   string text=title.ToString();
   if(text.StartsWith("Jupiter Browser v",StringComparison.OrdinalIgnoreCase)
    || String.Equals(text,"Jupiter Browser Profiles",StringComparison.OrdinalIgnoreCase)) windows.Add(window);
   return true;
  },IntPtr.Zero);
  return windows;
 }
 static bool RuntimeIsOpen(string folder) {
  foreach(Process process in Process.GetProcessesByName("Jupiter Browser")) {
   try { string image=process.MainModule.FileName; if(image.StartsWith(Path.GetFullPath(folder)+Path.DirectorySeparatorChar,StringComparison.OrdinalIgnoreCase)) return true; }
   catch {}
   finally { process.Dispose(); }
  }
  return false;
 }
 static void ClearReadOnlyAttributes(string folder) {
  try { File.SetAttributes(folder, FileAttributes.Normal); } catch {}
  try { foreach(string file in Directory.GetFiles(folder,"*",SearchOption.AllDirectories)) File.SetAttributes(file,FileAttributes.Normal); } catch {}
  try { foreach(string directory in Directory.GetDirectories(folder,"*",SearchOption.AllDirectories)) File.SetAttributes(directory,FileAttributes.Normal); } catch {}
 }
 static bool RuntimeFolderMissing(string folder) {
  try { File.GetAttributes(folder); return false; }
  catch(DirectoryNotFoundException) { return true; }
  catch(FileNotFoundException) { return true; }
 }
 static bool TryDeleteRuntime(string folder, out string failure) {
  failure="";
  if(RuntimeFolderMissing(folder)) return true;
  for(int attempt=0;attempt<6;attempt++) {
   try {
    if(RuntimeFolderMissing(folder)) return true;
    ClearReadOnlyAttributes(folder);
    Directory.Delete(folder,true);
    return true;
   }
   catch(Exception ex) {
    if((ex is DirectoryNotFoundException || ex is FileNotFoundException) && RuntimeFolderMissing(folder)) return true;
    failure=ex.Message;
    Thread.Sleep(500);
   }
  }
  return false;
 }
 static bool CloseOlderJupiterWindows(string currentRuntime) {
  System.Collections.Generic.Dictionary<int,Process> older=FindJupiterProcesses(currentRuntime);
  if(older.Count==0) return true;
  System.Collections.Generic.HashSet<int> olderIds=new System.Collections.Generic.HashSet<int>(older.Keys);
  System.Collections.Generic.List<IntPtr> windows=FindJupiterWindows(olderIds);
  System.Collections.Generic.List<string> titles=new System.Collections.Generic.List<string>();
  foreach(IntPtr window in windows) { StringBuilder title=new StringBuilder(512); GetWindowText(window,title,title.Capacity); if(title.Length>0 && !titles.Contains(title.ToString())) titles.Add(title.ToString()); }
  string prompt=windows.Count>0
   ? "Another Jupiter Browser window is still open ("+String.Join(", ",titles.ToArray())+"). Close it normally so it can save and lock its profile, then open this copy?"
   : "Jupiter is still finishing its previous shutdown in the background. Wait for it to save and lock the profile, then open this copy?";
  DialogResult answer=MessageBox.Show(prompt,"Open Jupiter Browser",MessageBoxButtons.YesNo,MessageBoxIcon.Question);
  if(answer!=DialogResult.Yes) { foreach(Process process in older.Values) process.Dispose(); return false; }
  foreach(IntPtr window in windows) { try { PostMessage(window,WM_CLOSE,IntPtr.Zero,IntPtr.Zero); } catch {} }
  // Give a closing profile time to finish, without making relaunch wait for minutes.
  // Never terminate the old process: it may still be saving its encrypted profile.
  DateTime deadline=DateTime.UtcNow.AddSeconds(45);
  bool stillOpen=true;
  while(stillOpen && DateTime.UtcNow<deadline) {
   stillOpen=false;
   foreach(Process process in older.Values) { try { process.Refresh(); if(!process.HasExited) stillOpen=true; } catch {} }
   if(stillOpen) Thread.Sleep(300);
  }
  foreach(Process process in older.Values) process.Dispose();
  if(stillOpen) {
   string message=windows.Count>0
    ? "The other Jupiter window did not finish closing. Its profile may need attention. Resolve the message in that window, close it, then open this file again."
    : "Jupiter is still finishing shutdown in the background. Keep that process open so it can protect the profile, then try opening this file again.";
   MessageBox.Show(message,"Jupiter Browser is still open",MessageBoxButtons.OK,MessageBoxIcon.Warning);
   return false;
  }
  return true;
 }
 static void OfferOldRuntimeCleanup(string currentRuntime) {
  string parent=Path.GetDirectoryName(currentRuntime);
  if(!Directory.Exists(parent)) return;
  Version current; string currentName=Path.GetFileName(currentRuntime).Substring("Runtime-".Length).Split('-')[0]; if(!Version.TryParse(currentName,out current)) return;
  string[] candidates=Directory.GetDirectories(parent,"Runtime-*");
  System.Collections.Generic.List<string> older=new System.Collections.Generic.List<string>();
  foreach(string folder in candidates) {
   if(String.Equals(Path.GetFullPath(folder),Path.GetFullPath(currentRuntime),StringComparison.OrdinalIgnoreCase)) continue;
   Version found; string name=Path.GetFileName(folder);
   string versionText=name.StartsWith("Runtime-",StringComparison.OrdinalIgnoreCase) ? name.Substring("Runtime-".Length).Split('-')[0] : "";
   if(Version.TryParse(versionText,out found) && (found<current || (found==current && !String.Equals(Path.GetFullPath(folder),Path.GetFullPath(currentRuntime),StringComparison.OrdinalIgnoreCase)))) older.Add(folder);
  }
  if(older.Count==0) return;
  // Keep the newest prior runtime until the new app has imported that
  // version's file-origin localStorage into the encrypted profile.
  string keepForMigration=""; Version newestVersion=new Version(0,0); DateTime newestWrite=DateTime.MinValue;
  foreach(string folder in older) {
   Version found; string name=Path.GetFileName(folder); string versionText=name.Substring("Runtime-".Length).Split('-')[0];
   if(!Version.TryParse(versionText,out found)) continue;
   DateTime modified=Directory.GetLastWriteTimeUtc(folder);
   if(found>newestVersion || (found==newestVersion && modified>newestWrite)) { newestVersion=found; newestWrite=modified; keepForMigration=folder; }
  }
  if(keepForMigration!="") older.RemoveAll(folder=>String.Equals(Path.GetFullPath(folder),Path.GetFullPath(keepForMigration),StringComparison.OrdinalIgnoreCase));
  if(older.Count==0) return;
  System.Collections.Generic.List<string> removable=new System.Collections.Generic.List<string>();
  int open=0;
  foreach(string folder in older) { if(RuntimeIsOpen(folder)) open++; else removable.Add(folder); }
  if(removable.Count==0) return;
  string promptMarker=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"JupiterBrowser","CleanupPrompted-"+Path.GetFileName(currentRuntime)+".txt");
  if(File.Exists(promptMarker)) return;
  string openNote=open>0 ? "\r\n\r\n"+open+" runtime copy/copies are still in use by Jupiter background processes and will be left alone." : "";
  if(keepForMigration!="") openNote+="\r\n\r\nThe newest previous runtime is being kept briefly so Jupiter can preserve your saved browser settings.";
  DialogResult answer=MessageBox.Show("Jupiter found "+removable.Count+" older runtime copy/copies that can be cleaned up to free disk space. Delete them?"+openNote,"Free space for Jupiter",MessageBoxButtons.YesNo,MessageBoxIcon.Question);
  try { Directory.CreateDirectory(Path.GetDirectoryName(promptMarker)); File.WriteAllText(promptMarker,DateTime.UtcNow.ToString("O")); } catch {}
  if(answer!=DialogResult.Yes) return;
  int removed=0;
  System.Collections.Generic.List<string> failures=new System.Collections.Generic.List<string>();
  foreach(string folder in removable) {
   string failure;
   if(TryDeleteRuntime(folder,out failure)) removed++;
   else failures.Add(Path.GetFileName(folder)+": "+failure);
  }
  string message=removed+" older runtime copy/copies removed.";
  if(failures.Count>0) message+="\r\n\r\n"+failures.Count+" copy/copies could not be removed. Jupiter will still open normally. Close all Jupiter windows and retry later.\r\n\r\n"+String.Join("\r\n",failures.ToArray());
  MessageBox.Show(message,"Jupiter storage cleanup",MessageBoxButtons.OK,MessageBoxIcon.Information);
 }
 [STAThread] private static int Main() {
  using(Mutex launchMutex=new Mutex(false,"Local\\JupiterBrowserLauncher")) {
   bool ownsLaunchMutex=false;
   try {
    try { ownsLaunchMutex=launchMutex.WaitOne(0); } catch(AbandonedMutexException) { ownsLaunchMutex=true; }
    if(!ownsLaunchMutex) return 0;
  string runtime=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"JupiterBrowser","Runtime-$escapedVersion-$buildId");
  string browser=Path.Combine(runtime,"Jupiter Browser.exe");
  string marker=Path.Combine(runtime,".complete");
  using(Mutex mutex=new Mutex(false,"Local\\JupiterBrowserRuntime$($version.Replace('.', ''))-$buildId")) {
   try {
    if(!mutex.WaitOne(TimeSpan.FromMinutes(5))) throw new Exception("Timed out preparing Jupiter Browser.");
    if(!File.Exists(marker)||!File.Exists(browser)) {
     if(Directory.Exists(runtime)) Directory.Delete(runtime,true);
     Directory.CreateDirectory(runtime);
     string payload=Path.Combine(Path.GetTempPath(),"JupiterBrowser-"+Guid.NewGuid().ToString("N")+".zip");
     try {
      using(FileStream input=new FileStream(Process.GetCurrentProcess().MainModule.FileName,FileMode.Open,FileAccess.Read,FileShare.Read)) {
       input.Seek(-8,SeekOrigin.End); byte[] trailer=new byte[8]; if(input.Read(trailer,0,8)!=8) throw new InvalidDataException("Browser package is incomplete.");
       long size=BitConverter.ToInt64(trailer,0), start=input.Length-8-size; if(size<=0||start<0) throw new InvalidDataException("Browser package is invalid."); input.Seek(start,SeekOrigin.Begin);
       using(FileStream output=new FileStream(payload,FileMode.CreateNew,FileAccess.Write)) { byte[] buffer=new byte[1024*1024]; long left=size; while(left>0) { int read=input.Read(buffer,0,(int)Math.Min(buffer.Length,left)); if(read==0) throw new EndOfStreamException(); output.Write(buffer,0,read); left-=read; } }
      }
      ZipFile.ExtractToDirectory(payload,runtime); File.WriteAllText(marker,"Jupiter Browser $escapedVersion");
     } finally { if(File.Exists(payload)) File.Delete(payload); }
    }
   } catch(Exception ex) { try { System.Windows.Forms.MessageBox.Show("Jupiter Browser could not start.\r\n\r\n"+ex.Message,"Jupiter Browser",System.Windows.Forms.MessageBoxButtons.OK,System.Windows.Forms.MessageBoxIcon.Error); } catch {} return 1; }
   finally { try { mutex.ReleaseMutex(); } catch {} }
  }
  if(!CloseOlderJupiterWindows(runtime)) return 0;
  try { OfferOldRuntimeCleanup(runtime); } catch {}
  Process.Start(new ProcessStartInfo(browser){WorkingDirectory=runtime}); return 0;
   } finally { if(ownsLaunchMutex) try { launchMutex.ReleaseMutex(); } catch {} }
  }
 }
}
"@
    Set-Content -LiteralPath $sourceFile -Value $launcherSource -Encoding UTF8
    & $compiler /nologo /target:winexe "/win32icon:$icon" "/out:$stubFile" /reference:System.IO.Compression.dll /reference:System.IO.Compression.FileSystem.dll /reference:System.Windows.Forms.dll $sourceFile
    if ($LASTEXITCODE -ne 0) { throw "Could not compile the single-file launcher." }

    Add-Type -AssemblyName System.IO.Compression.FileSystem
    [System.IO.Compression.ZipFile]::CreateFromDirectory($runtime, $payloadFile, [System.IO.Compression.CompressionLevel]::Optimal, $false)
    [System.IO.File]::Copy($stubFile, $outputTemp, $true)
    $outputStream = [System.IO.File]::Open($outputTemp, [System.IO.FileMode]::Append, [System.IO.FileAccess]::Write, [System.IO.FileShare]::None)
    $payloadStream = [System.IO.File]::OpenRead($payloadFile)
    try {
        $payloadStream.CopyTo($outputStream)
        $footer = [BitConverter]::GetBytes([long]$payloadStream.Length)
        $outputStream.Write($footer, 0, $footer.Length)
    } finally {
        $payloadStream.Dispose()
        $outputStream.Dispose()
    }

    try {
        [System.IO.File]::Copy($outputTemp, $output, $true)
    } catch {
        $output = Join-Path $root "JupiterBrowser-$version-portable.exe"
        [System.IO.File]::Copy($outputTemp, $output, $true)
        Write-Warning "JupiterBrowser.exe is locked; the updated build was saved as $output. Close Jupiter Browser before rebuilding to replace the default filename."
    }
    $previousDistOutput = Join-Path $dist "JupiterBrowser.exe"
    if (Test-Path -LiteralPath $previousDistOutput) { Remove-Item -LiteralPath $previousDistOutput -Force }
    $built = Get-Item -LiteralPath $output
    if ($built.Length -ge 1GB) { throw "The single-file build is $([Math]::Round($built.Length / 1GB, 2)) GB, above the 1 GB release limit." }
    Write-Output "Created $($built.FullName) ($([Math]::Round($built.Length / 1MB)) MB)"
} finally {
    $fullDist = [System.IO.Path]::GetFullPath($dist).TrimEnd('\') + '\'
    $fullWork = [System.IO.Path]::GetFullPath($work)
    if (!$fullWork.StartsWith($fullDist, [System.StringComparison]::OrdinalIgnoreCase)) {
        throw "Refusing to remove a build temp path outside dist: $fullWork"
    }
    if (Test-Path -LiteralPath $fullWork) { Remove-Item -LiteralPath $fullWork -Recurse -Force }
}
