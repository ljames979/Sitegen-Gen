@echo off
rem Copies the /sitegen and frontend-design Claude skills into .claude\skills so Claude Code finds them.
cd /d "%~dp0"
xcopy /E /I /Y "skills-install\sitegen" ".claude\skills\sitegen" >nul
xcopy /E /I /Y "skills-install\frontend-design" ".claude\skills\frontend-design" >nul
echo Skills installed: /sitegen and frontend-design. Restart Claude Code to use them.
pause
