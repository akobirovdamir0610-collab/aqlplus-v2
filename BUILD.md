# AqlPlus 1.2 — запуск и настройка

## Репозиторий и каталог

Основной репозиторий: `akobirovdamir0610-collab/aqlplus-v2`, ветка `main`.
Каталог материалов находится в корне в файле `catalog.json`. При публикации и удалении PULT обновляет его автоматически.

## Поддерживаемые форматы

PDF, DOC, DOCX, XLS, XLSX, PPT, PPTX, TXT, RTF, ODT, ODS, ODP, EPUB, MOBI, AZW3, CSV, JSON, MD, HTML, XML, MP4, M4V, MOV, WEBM, MKV, AVI, WMV, FLV, 3GP, MPEG, MPG, TS, MP3, M4A, WAV, OGG, FLAC, AAC, OPUS, AIFF, MIDI, JPG, JPEG, PNG, WEBP, GIF, BMP, TIF, TIFF, SVG, ZIP, RAR, 7Z, TAR, GZ, BZ2, XZ и ZST.

Ограничение одного файла — до 2 ГиБ. Файлы до 8 МиБ (кроме видео) отправляются через GitHub Contents API. Видео и более крупные файлы передаются потоком в GitHub Release Assets. Для Release Assets приложение использует релиз `aqlplus-library-assets` и записывает ссылку на файл в `catalog.json`.

Встроенный просмотр PDF остаётся доступен. Онлайн-воспроизведение видео зависит от формата и поддержки браузером; остальные типы можно скачать и открыть подходящей программой. RAR и 7Z можно хранить и скачивать; встроенная распаковка поддерживает ZIP, TAR и GZ.

## Настройка токена GitHub

Создайте Fine-grained personal access token:
1. Repository access: **Only select repositories**.
2. Выберите `aqlplus-v2`.
3. Repository permissions: **Contents — Read and write**, **Metadata — Read-only**.

В PULT войдите паролем администратора, вставьте токен в поле GitHub и выберите файл. Токен не нужно публиковать в репозитории, отправлять в чат или добавлять в исходники.

Пароль администратора в этой версии: `aqlplus2027`.

## Сборка Windows

Нужны Rust stable, Microsoft C++ Build Tools и WebView2. Установите Tauri CLI 2:

```powershell
rustup update stable
cargo install tauri-cli --version "^2" --locked
```

Из корня проекта:

```powershell
cargo tauri dev
cargo tauri build
```

Установщик появится в `src-tauri/target/release/bundle/`.

## GitHub Pages — веб-библиотека для студентов

Статический сайт находится в `web/`. Он только читает публичный `catalog.json` и предоставляет поиск, фильтры и ссылки на скачивание. Студентам не нужен токен GitHub и доступ на запись.

После слияния настроек в `main`:
1. Откройте **Settings → Pages** в репозитории.
2. В разделе **Build and deployment** выберите **Source: GitHub Actions**.
3. Откройте **Actions** и дождитесь успешного запуска **Deploy AqlPlus Web Library to GitHub Pages**.

Адрес сайта будет: `https://akobirovdamir0610-collab.github.io/aqlplus-v2/`.

## Проверка

GitHub Actions проверяет синтаксис JavaScript, JSON-конфигурации и выполняет `cargo check` на Windows. Перед выпуском установщика дополнительно проверьте публикацию небольшого PDF, DOCX, PPTX и MP4, появление записи в `catalog.json`, скачивание на другом устройстве и воспроизведение видео.
