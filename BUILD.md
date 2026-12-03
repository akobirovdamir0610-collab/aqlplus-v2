# Запуск AqlPlus 1.2

## 1. Репозиторий

Программа настроена на `damirakobirov12-commits/aqlplus-catalog`, ветка `main`.
`catalog.json` она обновляет сама при публикации и удалении; GitHub Action для этого не нужен.

## 2. Добавление книг

Админ → пароль → токен GitHub → PDF и название → «Опубликовать книгу» (до 25 МБ).
Токен: только репозиторий `aqlplus-catalog`, право **Contents: Read and write**.
Файлы, загруженные вручную через сайт GitHub, в каталог сами не попадают.

## 3. Подготовка компьютера

Нужны Rust (свежий stable) и Tauri CLI 2:

```bash
rustup update stable
cargo install tauri-cli --version "^2" --locked
```

Windows: Microsoft C++ Build Tools и WebView2. macOS: Xcode Command Line Tools. Debian/Ubuntu:

```bash
sudo apt update
sudo apt install libwebkit2gtk-4.1-dev build-essential curl wget file libxdo-dev libssl-dev libayatana-appindicator3-dev librsvg2-dev
```

PDF и иконки уже есть в архиве. Три встроенные книги пока содержат по одной строке на английском:
замените файлы в `src-tauri/resources/` настоящими с теми же именами. Заново создать заглушки:
`bash scripts/make-pdfs.sh` или в PowerShell `./scripts/make-pdfs.ps1`.

Для чтения внутри программы в `src/vendor/pdfjs/` лежит PDF.js (лицензия Apache 2.0). Эта папка обязательна.

## 4. Сборка: ПК

```bash
cargo tauri dev
cargo tauri build
```

Установщики появятся в `src-tauri/target/release/bundle/`. Каждую платформу собирают на ней самой.

### Android

Нужны Android Studio, SDK, Platform-Tools, Build-Tools, Command-line Tools, NDK и переменные `JAVA_HOME`, `ANDROID_HOME`, `NDK_HOME`.

```bash
rustup target add aarch64-linux-android armv7-linux-androideabi i686-linux-android x86_64-linux-android
cargo tauri android init
cargo tauri icon app-icon.png
cargo tauri android dev
cargo tauri android build --apk
```

Релизный APK перед установкой нужно подписать своим ключом. Для проверки подойдёт `cargo tauri android build --apk --debug`.

## 5. Пароль администратора

Порядок выбора: `AQLPLUS_ADMIN_PASSWORD` при запуске, затем при сборке, затем `aqlplus2026`.

```bash
AQLPLUS_ADMIN_PASSWORD='свой-пароль' cargo tauri build
```

```powershell
$env:AQLPLUS_ADMIN_PASSWORD = 'свой-пароль'
cargo tauri build
```

Пароль только скрывает панель. Изменить общую библиотеку без токена GitHub нельзя.

## Чек-лист

1. `cd src-tauri && cargo clippy --all-targets -- -D warnings` проходит без замечаний.
2. После публикации в репозитории появились PDF в `books/` и запись в `catalog.json`.
3. `cargo tauri dev`: книги стоят по предметам и номерам.
4. «Скачать», затем «Читать» работает; после отключения интернета книга открывается.
5. Опубликованная книга сама появляется на другом устройстве.
6. Всё то же проверено на телефоне Android.
