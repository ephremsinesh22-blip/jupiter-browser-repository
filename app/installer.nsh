!include "FileFunc.nsh"

!macro customHeader
  BrandingText "Jupiter Browser"
!macroend

!macro customInit
  # Always recreate shortcuts from the executable installed by this build.
  # Older Jupiter shortcuts can survive updates while pointing at a moved EXE.
  WriteRegStr SHELL_CONTEXT "${INSTALL_REGISTRY_KEY}" "KeepShortcuts" "false"

  Push $R0
  Push $R1
  Push $R2
  Push "$EXEDIR"
  Call JupiterProcessOlderDownloadsIn

  GetFullPathName $R1 "$PROFILE\Downloads"
  GetFullPathName $R2 "$EXEDIR"
  StrCmp $R1 $R2 jupiterOlderDownloadsChecked
  Push "$PROFILE\Downloads"
  Call JupiterProcessOlderDownloadsIn
jupiterOlderDownloadsChecked:
  Pop $R2
  Pop $R1
  Pop $R0
!macroend

!macro customInstall
  WriteUninstaller "$INSTDIR\${UNINSTALL_FILENAME}"
!macroend

!ifndef BUILD_UNINSTALLER
Function JupiterProcessOlderDownloadsIn
  Exch $0
  Push $1
  Push $2
  Push $3
  Push $4
  Push $5
  Push $6
  Push $7
  Push $8
  Push $9

  StrCpy $1 $0
  IfFileExists "$1\." 0 jupiterOlderDownloadsDone
  GetFullPathName $1 "$1"
  StrCpy $6 ""
  StrCpy $7 0
  # Only consider the versioned NSIS installers. An unversioned
  # JupiterBrowser.exe may be the standalone browser, not an installer.
  FindFirst $2 $3 "$1\JupiterBrowser-*-x64.exe"
jupiterOlderDownloadsScan:
  StrCmp $3 "" jupiterOlderDownloadsScanDone
  GetFullPathName $4 "$1\$3"
  GetFullPathName $5 "$EXEPATH"
  StrCmp $4 $5 jupiterOlderDownloadsNext
  Call JupiterIsOlderDownload
  StrCmp $R9 "1" 0 jupiterOlderDownloadsNext
  IntOp $7 $7 + 1
  StrLen $R0 $6
  IntCmp $R0 400 jupiterOlderDownloadsNext jupiterOlderDownloadsAppend jupiterOlderDownloadsNext
jupiterOlderDownloadsAppend:
  StrCpy $6 "$6$3$\r$\n"
jupiterOlderDownloadsNext:
  FindNext $2 $3
  Goto jupiterOlderDownloadsScan
jupiterOlderDownloadsScanDone:
  FindClose $2
  IntCmp $7 0 jupiterOlderDownloadsDone jupiterOlderDownloadsDone jupiterOlderDownloadsAsk

jupiterOlderDownloadsAsk:
  MessageBox MB_YESNO|MB_ICONQUESTION "Found $7 older Jupiter Browser download(s) in:$\r$\n$1$\r$\n$\r$\n$6$\r$\nDelete these older files? The new installer will continue either way." IDYES jupiterOlderDownloadsDelete
  Goto jupiterOlderDownloadsDone

jupiterOlderDownloadsDelete:
  StrCpy $8 0
  FindFirst $2 $3 "$1\JupiterBrowser-*-x64.exe"
jupiterOlderDownloadsDeleteScan:
  StrCmp $3 "" jupiterOlderDownloadsDeleteDone
  GetFullPathName $4 "$1\$3"
  GetFullPathName $5 "$EXEPATH"
  StrCmp $4 $5 jupiterOlderDownloadsDeleteNext
  Call JupiterIsOlderDownload
  StrCmp $R9 "1" 0 jupiterOlderDownloadsDeleteNext
  ClearErrors
  Delete "$1\$3"
  IfErrors 0 jupiterOlderDownloadsDeleteNext
  StrCpy $8 1
jupiterOlderDownloadsDeleteNext:
  FindNext $2 $3
  Goto jupiterOlderDownloadsDeleteScan
jupiterOlderDownloadsDeleteDone:
  FindClose $2
  StrCmp $8 "1" 0 jupiterOlderDownloadsDone
  MessageBox MB_OK|MB_ICONINFORMATION "Windows could not remove one or more older files because they are in use. Close Jupiter Browser and remove those files later."

jupiterOlderDownloadsDone:
  Pop $9
  Pop $8
  Pop $7
  Pop $6
  Pop $5
  Pop $4
  Pop $3
  Pop $2
  Pop $1
  Pop $0
FunctionEnd

Function JupiterIsOlderDownload
  Push $R0
  Push $R1
  Push $R2
  Push $R3
  Push $R4
  Push $R5
  Push $R6
  Push $R7
  Push $R8

  StrCpy $R9 0
  StrCpy $R0 $3 15
  StrCmp $R0 "JupiterBrowser-" 0 jupiterIsOlderDownloadDone
  StrCpy $R0 $3 1 15
  StrCmp $R0 "0" jupiterIsOlderDownloadParse
  StrCmp $R0 "1" jupiterIsOlderDownloadParse
  StrCmp $R0 "2" jupiterIsOlderDownloadParse
  StrCmp $R0 "3" jupiterIsOlderDownloadParse
  StrCmp $R0 "4" jupiterIsOlderDownloadParse
  StrCmp $R0 "5" jupiterIsOlderDownloadParse
  StrCmp $R0 "6" jupiterIsOlderDownloadParse
  StrCmp $R0 "7" jupiterIsOlderDownloadParse
  StrCmp $R0 "8" jupiterIsOlderDownloadParse
  StrCmp $R0 "9" jupiterIsOlderDownloadParse
  Goto jupiterIsOlderDownloadDone

jupiterIsOlderDownloadParse:
  StrCpy $R0 $3 "" 15
  Push $R0
  Call JupiterPackVersion
  StrCpy $R1 $R9
  Push "${VERSION}"
  Call JupiterPackVersion
  IntCmp $R1 $R9 jupiterIsOlderDownloadDone jupiterIsOlderDownloadYes jupiterIsOlderDownloadDone

jupiterIsOlderDownloadYes:
  StrCpy $R9 1
jupiterIsOlderDownloadDone:
  Pop $R8
  Pop $R7
  Pop $R6
  Pop $R5
  Pop $R4
  Pop $R3
  Pop $R2
  Pop $R1
  Pop $R0
FunctionEnd

Function JupiterPackVersion
  Exch $R0
  Push $R1
  Push $R2
  Push $R3
  Push $R4
  Push $R5
  Push $R6
  Push $R7
  Push $R8

  StrCpy $R1 0
  StrCpy $R2 0
  StrCpy $R3 0
  StrCpy $R4 0
  StrCpy $R5 0
jupiterPackVersionLoop:
  StrCpy $R6 $R0 1 $R5
  StrCmp $R6 "" jupiterPackVersionResult
  StrCmp $R6 "-" jupiterPackVersionResult
  StrCmp $R6 "." jupiterPackVersionDot
  StrCmp $R6 "0" jupiterPackVersionDigit
  StrCmp $R6 "1" jupiterPackVersionDigit
  StrCmp $R6 "2" jupiterPackVersionDigit
  StrCmp $R6 "3" jupiterPackVersionDigit
  StrCmp $R6 "4" jupiterPackVersionDigit
  StrCmp $R6 "5" jupiterPackVersionDigit
  StrCmp $R6 "6" jupiterPackVersionDigit
  StrCmp $R6 "7" jupiterPackVersionDigit
  StrCmp $R6 "8" jupiterPackVersionDigit
  StrCmp $R6 "9" jupiterPackVersionDigit
  Goto jupiterPackVersionResult
jupiterPackVersionDigit:
  StrCmp $R4 0 jupiterPackVersionMajor
  StrCmp $R4 1 jupiterPackVersionMinor
  IntOp $R3 $R3 * 10
  IntOp $R3 $R3 + $R6
  Goto jupiterPackVersionNext
jupiterPackVersionMajor:
  IntOp $R1 $R1 * 10
  IntOp $R1 $R1 + $R6
  Goto jupiterPackVersionNext
jupiterPackVersionMinor:
  IntOp $R2 $R2 * 10
  IntOp $R2 $R2 + $R6
  Goto jupiterPackVersionNext
jupiterPackVersionDot:
  IntOp $R4 $R4 + 1
  IntCmp $R4 3 jupiterPackVersionResult jupiterPackVersionNext jupiterPackVersionResult
jupiterPackVersionNext:
  IntOp $R5 $R5 + 1
  Goto jupiterPackVersionLoop
jupiterPackVersionResult:
  IntOp $R9 $R1 * 100000000
  IntOp $R7 $R2 * 10000
  IntOp $R9 $R9 + $R7
  IntOp $R9 $R9 + $R3

  Pop $R8
  Pop $R7
  Pop $R6
  Pop $R5
  Pop $R4
  Pop $R3
  Pop $R2
  Pop $R1
  Pop $R0
FunctionEnd
!endif
