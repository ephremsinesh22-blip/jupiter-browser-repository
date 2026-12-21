!ifdef UNINSTALLER_OUT_FILE
  !undef UNINSTALLER_OUT_FILE
!endif
!define UNINSTALLER_OUT_FILE "${PROJECT_DIR}\assets\jupiter-icon.ico"

!include "${PROJECT_DIR}\installer-template.nsi"
!ifndef BUILD_UNINSTALLER
  !define BUILD_UNINSTALLER
  !include "${PROJECT_DIR}\node_modules\app-builder-lib\templates\nsis\uninstaller.nsh"
  !undef BUILD_UNINSTALLER
!endif
