@echo off
setlocal enabledelayedexpansion

:: 获取用户输入的原字段和新字段
set /p oldStr=type string need to replace:
set /p newStr=type string replace with:

:: 遍历当前目录下的所有文件
for %%f in (*) do (
    set fileName=%%~nf
    set fileExt=%%~xf
    :: 替换文件名中的指定字段
    set newFileName=!fileName:%oldStr%=%newStr%!
    :: 重命名文件
    if "!fileName!" neq "!newFileName!" (
        ren "%%f" "!newFileName!!fileExt!"
    )
)

echo compeleted
pause