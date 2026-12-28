[app]
title = Enigma
project_dir = .
input_file = packaging/windows/desktop_entry.py
exec_directory = build/windows
project_file =
icon = build/windows/enigma-m4.ico

[python]
python_path =
packages = Nuitka==2.7.11
android_packages =

[qt]
qml_files =
excluded_qml_plugins =
modules = Core,Gui,SvgWidgets,Widgets
plugins = iconengines,platforms,styles

[android]
wheel_pyside =
wheel_shiboken =
plugins =

[nuitka]
macos.permissions =
mode = standalone
extra_args = --quiet --msvc=latest --assume-yes-for-downloads --noinclude-qt-translations --noinclude-qt-plugins=imageformats --noinclude-qt-plugins=tls --nofollow-import-to=PySide6.QtNetwork --nofollow-import-to=PySide6.QtPdf --nofollow-import-to=PySide6.QtWebEngineCore --nofollow-import-to=PySide6.QtWebEngineWidgets --windows-console-mode=disable --output-filename=Enigma.exe --include-data-dir=src\\enigma\\desktop\\assets=enigma\\desktop\\assets --include-data-dir=src\\enigma\\desktop\\translations=enigma\\desktop\\translations --windows-file-version=@VERSION@.0 --windows-product-version=@VERSION@.0

[buildozer]
mode = debug
recipe_dir =
jars_dir =
ndk_path =
sdk_path =
local_libs =
arch =
