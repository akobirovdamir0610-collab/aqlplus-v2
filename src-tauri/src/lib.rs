use std::{
    collections::HashSet,
    fs,
<<<<<<< HEAD
    io::{Read, Write},
=======
    io::Write,
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
    path::{Path, PathBuf},
    time::{Duration, Instant, SystemTime, UNIX_EPOCH},
};

use base64::{engine::general_purpose::STANDARD, Engine};
<<<<<<< HEAD
use reqwest::{header, Body, StatusCode, Url};
use futures_util::StreamExt;
=======
use reqwest::{header, StatusCode, Url};
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
use serde::{Deserialize, Serialize};
use serde_json::{json, Value};
use sha1::{Digest, Sha1};
use tauri::{ipc::Response, AppHandle, Emitter, Manager, State};
<<<<<<< HEAD
use tokio_util::io::ReaderStream;
=======
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
use tokio::sync::Mutex;

mod archive;

/// Репозиторий библиотеки в формате `владелец/название`.
<<<<<<< HEAD
const REPOSITORY: &str = "akobirovdamir0610-collab/aqlplus-v2";
=======
const REPOSITORY: &str = "damirakobirov12-commits/aqlplus-catalog";
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
const BRANCH: &str = "main";
const USER_AGENT: &str = "AqlPlus-Student-Library/1.0";
const CACHE_FILE: &str = "skylib_catalog.json";
const CATALOG_PATH: &str = "catalog.json";
const CATALOG_ATTEMPTS: u32 = 5;
const ACCEPT_JSON: &str = "application/vnd.github+json";
/// Позволяет получить `sha` файлов больше 1 МБ через Contents API.
const ACCEPT_OBJECT: &str = "application/vnd.github.object+json";
/// Столько raw.githubusercontent.com может отдавать старую копию каталога.
const RAW_CACHE_HOLD: Duration = Duration::from_secs(6 * 60);
const EVENT_LIBRARY: &str = "aqlplus://library";
const EVENT_PROGRESS: &str = "aqlplus://progress";
<<<<<<< HEAD
const EVENT_UPLOAD_PROGRESS: &str = "aqlplus://upload-progress";
const EVENT_SYNC: &str = "aqlplus://sync";
const SYNC_INTERVAL: Duration = Duration::from_secs(2 * 60);
const MIN_SYNC_GAP: Duration = Duration::from_secs(20);
const MAX_BOOK_BYTES: u64 = 2 * 1024 * 1024 * 1024;
const MAX_CONTENTS_UPLOAD_BYTES: u64 = 8 * 1024 * 1024;
const RELEASE_TAG: &str = "aqlplus-library-assets";
=======
const EVENT_SYNC: &str = "aqlplus://sync";
const SYNC_INTERVAL: Duration = Duration::from_secs(2 * 60);
const MIN_SYNC_GAP: Duration = Duration::from_secs(20);
const MAX_BOOK_BYTES: u64 = 100 * 1024 * 1024;
const MAX_UPLOAD_BYTES: usize = 25 * 1024 * 1024;
const DEFAULT_ADMIN_PASSWORD: &str = "aqlplus2026";
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
const MAX_ADMIN_FAILURES: u32 = 5;
const ADMIN_COOLDOWN: Duration = Duration::from_secs(30);

// ---------------------------------------------------------------------------
// Модель данных
// ---------------------------------------------------------------------------

#[derive(Debug, Clone, Default, Serialize, Deserialize, PartialEq)]
#[serde(rename_all = "camelCase")]
#[serde(default)]
struct Book {
    id: String,
    title: String,
    author: String,
    subject: String,
    category: String,
    description: String,
<<<<<<< HEAD
=======
    /// Цена в TJS. Ноль означает бесплатный материал.
    price: f64,
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
    extension: String,
    /// Обложка data URL. Пустая строка — обложки нет.
    cover: String,
    year: Option<u16>,
    /// Порядковый номер внутри предмета.
    number: Option<u32>,
    /// Путь файла в репозитории, например `books/Экономика/01. Микроэкономика.pdf`.
    path: String,
    /// Git-хеш файла: меняется вместе с содержимым.
    sha: String,
    size: u64,
    /// Время добавления в репозиторий, секунды Unix.
    added_at: u64,
<<<<<<< HEAD
    /// Прямая ссылка на GitHub Release Asset для больших файлов.
    #[serde(default)]
    download_url: Option<String>,
    /// ID Release Asset для корректного удаления через API.
    #[serde(default)]
    asset_id: Option<u64>,
=======
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
}

#[derive(Debug, Clone, Default, Serialize, Deserialize, PartialEq)]
#[serde(default)]
struct Catalog {
    books: Vec<Book>,
    etag: Option<String>,
}

#[derive(Debug, Deserialize)]
struct RemoteCatalog {
    books: Vec<Value>,
}

/// Ответ GitHub Contents API и Git Blobs API.
#[derive(Debug, Deserialize)]
struct RemoteFile {
    sha: String,
    #[serde(default)]
    content: String,
    #[serde(default)]
    encoding: String,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
struct BookView {
    #[serde(flatten)]
    book: Book,
<<<<<<< HEAD
=======
    bundled: bool,
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
    downloaded: bool,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
struct Progress {
    book_id: String,
    received: u64,
    total: u64,
}

#[derive(Debug, Clone, Serialize)]
struct SyncStatus {
    ok: bool,
    message: String,
}

<<<<<<< HEAD
#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
struct UploadProgress {
    received: u64,
    total: u64,
    percent: u8,
}

=======
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
#[derive(Debug, Default, Deserialize)]
#[serde(rename_all = "camelCase", default)]
struct BookDraft {
    title: String,
    author: String,
    subject: String,
    category: String,
    description: String,
<<<<<<< HEAD
=======
    price: f64,
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
    extension: String,
    /// Обложка data URL либо пустая строка.
    cover: String,
    year: Option<u16>,
    number: Option<u32>,
<<<<<<< HEAD
    /// Абсолютный путь, полученный из системного диалога выбора файла.
    file_path: String,
=======
    /// Содержимое файла в Base64.
    content: String,
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
}

#[derive(Debug, Default)]
struct AdminGuard {
    failures: u32,
    locked_until: Option<Instant>,
}

struct AppState {
    catalog: Mutex<Catalog>,
    admin: Mutex<AdminGuard>,
    /// Не допускает параллельных синхронизаций и хранит итог последней.
    sync_gate: Mutex<Option<(Instant, SyncStatus)>>,
    /// GitHub требует выполнять изменения репозитория по очереди.
    publish_gate: Mutex<()>,
    /// После записи в репозиторий старый кеш GitHub не должен затирать новые данные.
    hold_until: Mutex<Option<Instant>>,
    downloading: Mutex<HashSet<String>>,
    client: reqwest::Client,
    data_dir: PathBuf,
}

// ---------------------------------------------------------------------------
<<<<<<< HEAD
=======
// Встроенные книги
// ---------------------------------------------------------------------------

struct Bundled {
    id: &'static str,
    title: &'static str,
    subject: &'static str,
    year: u16,
    bytes: &'static [u8],
}

/// PDF вшиты в программу и читаются без интернета на всех платформах.
const BUNDLED: [Bundled; 3] = [
    Bundled {
        id: "bundled-higher-math",
        title: "Введение в высшую математику и дискретные структуры",
        subject: "Математика",
        year: 2025,
        bytes: include_bytes!("../resources/higher_math_intro.pdf"),
    },
    Bundled {
        id: "bundled-microeconomics",
        title: "Основы микроэкономики и финансов",
        subject: "Экономика",
        year: 2025,
        bytes: include_bytes!("../resources/microeconomics_basics.pdf"),
    },
    Bundled {
        id: "bundled-logic",
        title: "Формальная логика и методология исследования",
        subject: "Логика",
        year: 2024,
        bytes: include_bytes!("../resources/logic_methodology.pdf"),
    },
];

fn bundled_view(item: &Bundled) -> BookView {
    BookView {
        book: Book {
            id: item.id.to_string(),
            title: item.title.to_string(),
            author: "Учебная редакция AqlPlus".to_string(),
            subject: item.subject.to_string(),
            category: "Учебники".to_string(),
            description: "Встроенный учебный материал, доступен без интернета.".to_string(),
            extension: "pdf".to_string(),
            year: Some(item.year),
            size: item.bytes.len() as u64,
            ..Book::default()
        },
        bundled: true,
        downloaded: true,
    }
}

// ---------------------------------------------------------------------------
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
// Проверки и разбор каталога
// ---------------------------------------------------------------------------

const ALLOWED_EXTENSIONS: &[&str] = &[
    "pdf", "doc", "docx", "xls", "xlsx", "ppt", "pptx", "txt", "zip", "rar", "7z", "tar", "gz",
<<<<<<< HEAD
    "mp4", "m4v", "mov", "webm", "mkv", "avi", "wmv", "flv", "3gp", "mpeg", "mpg", "ts",
    "mp3", "m4a", "wav", "ogg", "flac", "aac", "opus", "aiff", "mid",
    "epub", "mobi", "azw3", "rtf", "odt", "ods", "odp", "csv", "json", "md", "html", "xml",
    "jpg", "jpeg", "png", "webp", "gif", "bmp", "tif", "tiff", "svg",
    "bz2", "xz", "zst",
=======
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
];

fn allowed_extension(extension: &str) -> bool {
    ALLOWED_EXTENSIONS.contains(&extension)
}

fn raw_extension(path: &str) -> Option<&str> {
    let name = path.rsplit('/').next().unwrap_or(path);
    let extension = name.rsplit('.').next()?;
    if extension.is_empty() || extension.len() == name.len() {
        None
    } else {
        Some(extension)
    }
}

fn book_extension(book: &Book) -> String {
    let from_path = raw_extension(&book.path).unwrap_or("").to_lowercase();
    if allowed_extension(&from_path) {
        return from_path;
    }
    let stored = book.extension.to_lowercase();
    if allowed_extension(&stored) {
        stored
    } else {
        "pdf".to_string()
    }
}

fn is_book_path(path: &str) -> bool {
    let extension = raw_extension(path).unwrap_or("").to_lowercase();
    path.starts_with("books/")
        && allowed_extension(&extension)
        && !path.contains('\\')
        && path
            .split('/')
            .all(|part| !part.is_empty() && part != "." && part != "..")
}

fn is_valid_book(book: &Book) -> bool {
    !book.title.trim().is_empty()
        && book.id == book.path
        && is_book_path(&book.path)
        && book.sha.len() == 40
        && book.sha.bytes().all(|byte| byte.is_ascii_hexdigit())
        && book.size > 0
        && book.size <= MAX_BOOK_BYTES
<<<<<<< HEAD
        && book.download_url.as_deref().map_or(true, |url| url.starts_with("https://github.com/") || url.starts_with("https://objects.githubusercontent.com/") || url.starts_with("https://release-assets.githubusercontent.com/"))
=======
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
}

/// Записи другого формата пропускаются: остальные книги остаются доступными.
fn books_from_values(values: Vec<Value>) -> Vec<Book> {
    let mut seen = HashSet::new();
    values
        .into_iter()
        .filter_map(|value| serde_json::from_value::<Book>(value).ok())
        .filter(|book| is_valid_book(book) && seen.insert(book.id.clone()))
        .collect()
}

fn parse_remote(text: &str) -> Result<Vec<Book>, String> {
    let remote: RemoteCatalog = serde_json::from_str(text.trim_start_matches('\u{feff}'))
        .map_err(|error| format!("catalog.json на GitHub повреждён: {error}"))?;
    Ok(books_from_values(remote.books))
}

/// Убирает из названия символы, недопустимые в именах файлов.
fn clean_name(value: &str, limit: usize) -> String {
    let replaced: String = value
        .chars()
        .map(|symbol| {
            if symbol.is_control() || "/\\:*?\"<>|#%".contains(symbol) {
                ' '
            } else {
                symbol
            }
        })
        .collect();
    let single = replaced
        .replace("--", "—")
        .split_whitespace()
        .collect::<Vec<_>>()
        .join(" ");
    let short: String = single.chars().take(limit).collect();
    short
        .trim_matches(|symbol| symbol == '.' || symbol == ' ')
        .to_string()
}

fn draft_extension(draft: &BookDraft) -> Result<String, String> {
    let extension = draft.extension.trim().trim_start_matches('.').to_lowercase();
    if allowed_extension(&extension) {
        Ok(extension)
    } else {
<<<<<<< HEAD
        Err("Поддерживаются документы, архивы, видео, аудио, изображения и электронные книги популярных форматов".to_string())
    }
}

=======
        Err("Поддерживаются PDF, DOC, DOCX, XLS, XLSX, PPT, PPTX, TXT, ZIP, RAR, 7Z, TAR и GZ".to_string())
    }
}

fn draft_price(price: f64) -> Result<f64, String> {
    if !price.is_finite() || !(0.0..=1_000_000.0).contains(&price) {
        return Err("Укажите цену в TJS от 0 до 1 000 000. Ноль — бесплатный материал".to_string());
    }
    Ok((price * 100.0).round() / 100.0)
}

>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
fn draft_cover(cover: &str) -> Result<String, String> {
    let cover = cover.trim();
    if cover.is_empty() {
        return Ok(String::new());
    }
    let header = cover.get(..32).unwrap_or(cover);
    if !(header.starts_with("data:image/jpeg")
        || header.starts_with("data:image/jpg")
        || header.starts_with("data:image/png")
        || header.starts_with("data:image/webp"))
    {
        return Err("Обложка должна быть JPG, PNG или WebP".to_string());
    }
    if cover.len() > 250_000 {
        return Err("Обложка больше 180 КБ".to_string());
    }
    Ok(cover.to_string())
}

/// Имя файла: `01. Название -- Автор (2026).docx`.
fn draft_path(draft: &BookDraft) -> Result<String, String> {
    let title = clean_name(&draft.title, 70);
    if title.is_empty() {
        return Err("Укажите название".to_string());
    }
    if draft
        .year
        .is_some_and(|year| !(1000..=2100).contains(&year))
    {
        return Err("Год должен быть от 1000 до 2100".to_string());
    }
    if draft.number.is_some_and(|number| number > 999) {
        return Err("Номер должен быть не больше 999".to_string());
    }
    let extension = draft_extension(draft)?;
    let subject = Some(clean_name(&draft.subject, 40))
        .filter(|value| !value.is_empty())
        .unwrap_or_else(|| "Разное".to_string());
    let mut name = String::new();
    if let Some(number) = draft.number {
        name.push_str(&format!("{number:02}. "));
    }
    name.push_str(&title);
    let author = clean_name(&draft.author, 35);
    if !author.is_empty() {
        name.push_str(" -- ");
        name.push_str(&author);
    }
    if let Some(year) = draft.year {
        name.push_str(&format!(" ({year})"));
    }
    Ok(format!("books/{subject}/{name}.{extension}"))
}

fn repo_url(base: &str, prefix: &[&str], path: &str) -> Result<Url, String> {
    let mut url = Url::parse(base).map_err(|error| error.to_string())?;
    url.path_segments_mut()
        .map_err(|()| "Некорректный адрес".to_string())?
        .extend(prefix.iter().flat_map(|part| part.split('/')))
        .extend(path.split('/'));
    Ok(url)
}

fn raw_url(path: &str) -> Result<Url, String> {
    repo_url(
        "https://raw.githubusercontent.com",
        &[REPOSITORY, BRANCH],
        path,
    )
}

/// Адрес REST API репозитория; пустой `path` означает сам репозиторий.
fn api_url(section: &str, path: &str) -> Result<Url, String> {
    let mut url = repo_url("https://api.github.com", &["repos", REPOSITORY], "")?;
    let parts = section.split('/').chain(path.split('/'));
    url.path_segments_mut()
        .map_err(|()| "Некорректный адрес".to_string())?
        .pop_if_empty()
        .extend(parts.filter(|part| !part.is_empty()));
    Ok(url)
}

fn contents_url(path: &str) -> Result<Url, String> {
    api_url("contents", path)
}

/// Хеш, которым Git обозначает содержимое файла.
fn git_blob_sha(bytes: &[u8]) -> String {
    let mut hasher = Sha1::new();
    hasher.update(format!("blob {}\0", bytes.len()).as_bytes());
    hasher.update(bytes);
    hasher
        .finalize()
        .iter()
        .map(|byte| format!("{byte:02x}"))
        .collect()
}

/// GitHub переносит длинные строки Base64, поэтому пробельные символы удаляются.
fn decode_base64(content: &str) -> Result<Vec<u8>, String> {
    let compact: String = content.split_whitespace().collect();
    STANDARD
        .decode(compact)
        .map_err(|error| format!("Некорректные данные Base64: {error}"))
}

/// Добавляет, заменяет или удаляет одну книгу, не трогая остальные поля каталога.
fn edit_catalog(
    current: Option<&[u8]>,
    book_id: &str,
    book: Option<&Book>,
    updated_at: &str,
) -> Result<(Vec<u8>, Vec<Book>), String> {
    let text = match current {
        Some(bytes) => std::str::from_utf8(bytes)
            .map_err(|_| "catalog.json должен быть в кодировке UTF-8".to_string())?
            .trim_start_matches('\u{feff}')
            .trim(),
        None => "",
    };
    let mut root: Value = if text.is_empty() {
        json!({ "books": [] })
    } else {
        serde_json::from_str(text).map_err(|error| {
            format!("catalog.json на GitHub повреждён, исправьте его вручную: {error}")
        })?
    };
    let object = root
        .as_object_mut()
        .ok_or_else(|| "catalog.json должен быть объектом с полем books".to_string())?;
    let list = object
        .entry("books")
        .or_insert_with(|| json!([]))
        .as_array_mut()
        .ok_or_else(|| "Поле books в catalog.json должно быть списком".to_string())?;
    list.retain(|entry| entry.get("id").and_then(Value::as_str) != Some(book_id));
    if let Some(book) = book {
        list.push(serde_json::to_value(book).map_err(|error| error.to_string())?);
    }
    let books = books_from_values(list.clone());
    if object.contains_key("updated_at") {
        object.insert("updated_at".to_string(), json!(updated_at));
    }
    let mut bytes = serde_json::to_vec_pretty(&root).map_err(|error| error.to_string())?;
    bytes.push(b'\n');
    Ok((bytes, books))
}

/// Переводит секунды Unix в дату формата `2026-12-01T08:17:00Z`.
fn iso_time(seconds: u64) -> String {
    let days = seconds / 86_400 + 719_468;
    let era = days / 146_097;
    let day_of_era = days % 146_097;
    let year_of_era =
        (day_of_era - day_of_era / 1460 + day_of_era / 36_524 - day_of_era / 146_096) / 365;
    let day_of_year = day_of_era - (365 * year_of_era + year_of_era / 4 - year_of_era / 100);
    let shifted_month = (5 * day_of_year + 2) / 153;
    let day = day_of_year - (153 * shifted_month + 2) / 5 + 1;
    let month = if shifted_month < 10 {
        shifted_month + 3
    } else {
        shifted_month - 9
    };
    let year = year_of_era + era * 400 + u64::from(month <= 2);
    format!(
        "{year:04}-{month:02}-{day:02}T{:02}:{:02}:{:02}Z",
        seconds / 3600 % 24,
        seconds / 60 % 60,
        seconds % 60
    )
}

fn now_seconds() -> u64 {
    SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map_or(0, |elapsed| elapsed.as_secs())
}

// ---------------------------------------------------------------------------
// Диск
// ---------------------------------------------------------------------------

fn temp_path(path: &Path) -> PathBuf {
    let mut name = path.as_os_str().to_owned();
    name.push(".tmp");
    PathBuf::from(name)
}

fn disk_error(error: std::io::Error) -> String {
    format!("Не удалось сохранить файл: {error}")
}

/// Атомарная запись: временный файл, `sync_all`, затем `rename`.
fn save_catalog(data_dir: &Path, catalog: &Catalog) -> Result<(), String> {
    let bytes = serde_json::to_vec_pretty(catalog).map_err(|error| error.to_string())?;
    fs::create_dir_all(data_dir).map_err(disk_error)?;
    let target = data_dir.join(CACHE_FILE);
    let temp = temp_path(&target);
<<<<<<< HEAD
    let write_result = (|| {
        let mut file = fs::File::create(&temp).map_err(disk_error)?;
        file.write_all(&bytes).map_err(disk_error)?;
        file.sync_all().map_err(disk_error)?;
        drop(file);
        replace_file(&temp, &target)
    })();
    if write_result.is_err() && temp.is_file() {
        let _ = fs::remove_file(&temp);
    }
    write_result
}

/// Заменяет существующий файл также на Windows, где rename не перезаписывает цель.
fn replace_file(temp: &Path, target: &Path) -> Result<(), String> {
    if !target.exists() {
        return fs::rename(temp, target).map_err(disk_error);
    }
    let backup = target.with_extension("json.bak");
    if backup.exists() {
        fs::remove_file(&backup).map_err(disk_error)?;
    }
    fs::rename(target, &backup).map_err(disk_error)?;
    match fs::rename(temp, target) {
        Ok(()) => {
            let _ = fs::remove_file(backup);
            Ok(())
        }
        Err(error) => {
            let _ = fs::rename(&backup, target);
            Err(disk_error(error))
        }
    }
=======
    let mut file = fs::File::create(&temp).map_err(disk_error)?;
    file.write_all(&bytes).map_err(disk_error)?;
    file.sync_all().map_err(disk_error)?;
    drop(file);
    fs::rename(&temp, &target).map_err(disk_error)
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
}

/// Отсутствующий или повреждённый кеш заменяется пустым каталогом.
fn load_catalog(data_dir: &Path) -> Catalog {
    let cached = fs::read_to_string(data_dir.join(CACHE_FILE))
        .ok()
        .and_then(|text| serde_json::from_str::<Catalog>(&text).ok())
        .filter(|catalog| catalog.books.iter().all(is_valid_book));
    cached.unwrap_or_else(|| {
        let empty = Catalog::default();
        if let Err(error) = save_catalog(data_dir, &empty) {
            eprintln!("AqlPlus: {error}");
        }
        empty
    })
}

/// Имя локальной копии строится только из проверенного хеша.
fn book_file(data_dir: &Path, book: &Book) -> PathBuf {
    data_dir
        .join("books")
        .join(format!("{}.{}", book.sha, book_extension(book)))
}

fn library_view(data_dir: &Path, catalog: &Catalog) -> Vec<BookView> {
<<<<<<< HEAD
    catalog.books.iter().map(|book| BookView {
        book: book.clone(),
        downloaded: book_file(data_dir, book).is_file(),
    }).collect()
=======
    BUNDLED
        .iter()
        .map(bundled_view)
        .chain(catalog.books.iter().map(|book| BookView {
            book: book.clone(),
            bundled: false,
            downloaded: book_file(data_dir, book).is_file(),
        }))
        .collect()
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
}

fn publish_library(app: &AppHandle, data_dir: &Path, catalog: &Catalog) -> Result<(), String> {
    app.emit(EVENT_LIBRARY, library_view(data_dir, catalog))
        .map_err(|error| error.to_string())
}

async fn find_book(state: &AppState, book_id: &str) -> Result<Book, String> {
    let catalog = state.catalog.lock().await;
    catalog
        .books
        .iter()
        .find(|book| book.id == book_id)
        .cloned()
        .ok_or_else(|| "Книга не найдена. Обновите библиотеку".to_string())
}

// ---------------------------------------------------------------------------
// Синхронизация
// ---------------------------------------------------------------------------

fn network_error(error: reqwest::Error) -> String {
    if error.is_timeout() {
        "Сервер долго не отвечает. Повторите позже".to_string()
    } else if error.is_connect() {
        "Нет подключения к интернету".to_string()
    } else {
        "Ошибка связи с GitHub. Повторите позже".to_string()
    }
}

/// `None` означает, что каталог на сервере не менялся.
async fn fetch_catalog(
    client: &reqwest::Client,
    etag: Option<&str>,
) -> Result<Option<Catalog>, String> {
    let mut request = client
        .get(raw_url("catalog.json")?)
        .timeout(Duration::from_secs(18));
    if let Some(value) = etag {
        request = request.header(header::IF_NONE_MATCH, value);
    }
    let response = request.send().await.map_err(network_error)?;
    match response.status() {
        StatusCode::NOT_MODIFIED => return Ok(None),
        StatusCode::NOT_FOUND => {
            return Err("Каталог на GitHub пока не создан".to_string());
        }
        StatusCode::TOO_MANY_REQUESTS => {
            return Err("GitHub временно ограничил запросы. Повторим позже".to_string());
        }
        status if !status.is_success() => {
            return Err(format!("GitHub ответил кодом {status}"));
        }
        _ => {}
    }
    let etag = response
        .headers()
        .get(header::ETAG)
        .and_then(|value| value.to_str().ok())
        .map(str::to_string);
    let text = response.text().await.map_err(network_error)?;
    let books = parse_remote(&text)?;
    Ok(Some(Catalog { books, etag }))
}

async fn is_held(state: &AppState) -> bool {
    state
        .hold_until
        .lock()
        .await
        .is_some_and(|until| Instant::now() < until)
}

async fn update_catalog(app: &AppHandle, state: &AppState) -> Result<(), String> {
    if is_held(state).await {
        return Ok(());
    }
    let etag = state.catalog.lock().await.etag.clone();
    let Some(next) = fetch_catalog(&state.client, etag.as_deref()).await? else {
        return Ok(());
    };
    let mut catalog = state.catalog.lock().await;
    // Публикация могла завершиться, пока загружалась старая копия.
    if is_held(state).await || *catalog == next {
        return Ok(());
    }
    let books_changed = catalog.books != next.books;
    save_catalog(&state.data_dir, &next)?;
    *catalog = next;
    if books_changed {
        publish_library(app, &state.data_dir, &catalog)?;
    }
    Ok(())
}

fn emit_status(app: &AppHandle, status: SyncStatus) {
    if let Err(error) = app.emit(EVENT_SYNC, status) {
        eprintln!("AqlPlus: {error}");
    }
}

async fn perform_sync(app: &AppHandle, state: &AppState, force: bool) -> Result<(), String> {
    let mut last = state.sync_gate.lock().await;
    if let Some((time, status)) = last.as_ref() {
        // Свежий успешный результат не запрашиваем повторно, а сообщаем интерфейсу.
        if !force && status.ok && time.elapsed() < MIN_SYNC_GAP {
            emit_status(app, status.clone());
            return Ok(());
        }
    }
    let outcome = update_catalog(app, state).await;
    let status = SyncStatus {
        ok: outcome.is_ok(),
        message: outcome.clone().err().unwrap_or_default(),
    };
    *last = Some((Instant::now(), status.clone()));
    emit_status(app, status);
    outcome
}

// ---------------------------------------------------------------------------
// Скачивание
// ---------------------------------------------------------------------------

async fn download_to(
    app: &AppHandle,
    client: &reqwest::Client,
    book: &Book,
    temp: &Path,
) -> Result<(), String> {
<<<<<<< HEAD
    let source_url = match book.download_url.as_deref() {
        Some(url) => Url::parse(url).map_err(|error| format!("Некорректная ссылка на файл: {error}"))?,
        None => raw_url(&book.path)?,
    };
    let mut response = client
        .get(source_url)
=======
    let mut response = client
        .get(raw_url(&book.path)?)
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
        .send()
        .await
        .and_then(reqwest::Response::error_for_status)
        .map_err(network_error)?;
    let mut file = fs::File::create(temp).map_err(disk_error)?;
    let mut received: u64 = 0;
    let mut reported: u64 = 0;
<<<<<<< HEAD
    let mut hasher = Sha1::new();
    let mut prefix = Vec::with_capacity(5);
    hasher.update(format!("blob {}\0", book.size).as_bytes());
    while let Some(chunk) = response.chunk().await.map_err(network_error)? {
        if prefix.len() < 5 {
            let missing = 5 - prefix.len();
            prefix.extend_from_slice(&chunk[..chunk.len().min(missing)]);
=======
    while let Some(chunk) = response.chunk().await.map_err(network_error)? {
        if book_extension(book) == "pdf" && received == 0 && !chunk.starts_with(b"%PDF") {
            return Err("Файл на сервере не является PDF".to_string());
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
        }
        received += chunk.len() as u64;
        if received > book.size {
            break;
        }
        file.write_all(&chunk).map_err(disk_error)?;
<<<<<<< HEAD
        hasher.update(&chunk);
=======
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
        let percent = received * 100 / book.size;
        if percent > reported {
            reported = percent;
            let progress = Progress {
                book_id: book.id.clone(),
                received,
                total: book.size,
            };
            app.emit(EVENT_PROGRESS, progress)
                .map_err(|error| error.to_string())?;
        }
    }
    if received != book.size {
        return Err(
            "Книга ещё обновляется на сервере. Повторите через несколько минут".to_string(),
        );
    }
<<<<<<< HEAD
    if book_extension(book) == "pdf" && !prefix.starts_with(b"%PDF") {
        return Err("Файл на сервере не является PDF".to_string());
    }
    let actual_sha = format!("{:x}", hasher.finalize());
    if actual_sha != book.sha {
        return Err("Скачанный файл повреждён или не совпадает с каталогом GitHub".to_string());
    }
=======
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
    file.sync_all().map_err(disk_error)
}

async fn download(app: &AppHandle, state: &AppState, book: &Book) -> Result<(), String> {
    let target = book_file(&state.data_dir, book);
    if target.is_file() {
        return Ok(());
    }
    fs::create_dir_all(state.data_dir.join("books")).map_err(disk_error)?;
    let temp = temp_path(&target);
    let result = download_to(app, &state.client, book, &temp)
        .await
        .and_then(|()| fs::rename(&temp, &target).map_err(disk_error));
    if result.is_err() && temp.is_file() {
        if let Err(error) = fs::remove_file(&temp) {
            eprintln!("AqlPlus: {error}");
        }
    }
    result
}

// ---------------------------------------------------------------------------
// Администратор
// ---------------------------------------------------------------------------

<<<<<<< HEAD
/// Сохраняем существующий пароль администратора без изменения.
/// Не зависит от переменных окружения и параметров сборки.
const ADMIN_PASSWORD: &str = "aqlplus2027";

fn admin_password() -> Result<String, String> {
    Ok(ADMIN_PASSWORD.to_string())
=======
/// Приоритет: переменная окружения при запуске, переменная при сборке, значение по умолчанию.
fn admin_password() -> String {
    std::env::var("AQLPLUS_ADMIN_PASSWORD")
        .ok()
        .filter(|value| !value.is_empty())
        .or_else(|| {
            option_env!("AQLPLUS_ADMIN_PASSWORD")
                .filter(|value| !value.is_empty())
                .map(str::to_string)
        })
        .unwrap_or_else(|| DEFAULT_ADMIN_PASSWORD.to_string())
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
}

async fn authorize(state: &AppState, password: &str) -> Result<(), String> {
    let mut guard = state.admin.lock().await;
    if let Some(until) = guard.locked_until {
        let now = Instant::now();
        if now < until {
            let seconds = (until - now).as_secs() + 1;
            return Err(format!(
                "Слишком много попыток. Повторите через {seconds} с"
            ));
        }
        *guard = AdminGuard::default();
    }
<<<<<<< HEAD
    if password == admin_password()? {
=======
    if password == admin_password() {
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
        guard.failures = 0;
        return Ok(());
    }
    guard.failures += 1;
    if guard.failures >= MAX_ADMIN_FAILURES {
        guard.locked_until = Some(Instant::now() + ADMIN_COOLDOWN);
        return Err(format!(
            "Слишком много попыток. Вход заблокирован на {} с",
            ADMIN_COOLDOWN.as_secs()
        ));
    }
    Err("Неверный пароль".to_string())
}

// ---------------------------------------------------------------------------
// GitHub REST API
// ---------------------------------------------------------------------------

fn clean_token(token: &str) -> Result<&str, String> {
    let token = token.trim();
    if token.is_empty() || !token.bytes().all(|byte| byte.is_ascii_graphic()) {
        Err("Вставьте токен GitHub целиком, без пробелов и кавычек".to_string())
    } else {
        Ok(token)
    }
}

/// Объясняет отказ GitHub и сохраняет его исходный ответ.
fn explain_failure(status: u16, action: &str, body: &str, details: &str) -> String {
    let hint = match status {
        401 => "Токен неверен, отозван или истёк. Создайте новый".to_string(),
        403 => format!(
            "Нет права записи или достигнут лимит. В настройках токена выберите \
             Only select repositories → {REPOSITORY} и Contents: Read and write"
        ),
        404 => format!(
            "Не найдено или нет доступа. Проверьте, что репозиторий {REPOSITORY} выбран \
             в токене, а ветка {BRANCH} и файл существуют"
        ),
<<<<<<< HEAD
        400 => "GitHub не принял формат запроса. Проверьте имя файла и данные материала; если это загрузка файла, приложение попробует резервный способ".to_string(),
        409 => "Репозиторий изменился во время записи. Повторите ещё раз".to_string(),
        413 => "Запрос слишком большой. Используйте загрузку через Release Assets".to_string(),
=======
        409 => "Репозиторий изменился во время записи. Повторите ещё раз".to_string(),
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
        422 => format!("GitHub отклонил данные. Проверьте ветку {BRANCH} и имя файла"),
        429 => "Слишком много запросов. Подождите несколько минут".to_string(),
        _ => "Повторите позже".to_string(),
    };
    let reply: String = body
        .split_whitespace()
        .collect::<Vec<_>>()
        .join(" ")
        .chars()
        .take(400)
        .collect();
    format!("GitHub {status} ({action}). {hint}.{details}\nОтвет GitHub: {reply}")
}

/// Отправляет запрос и возвращает код ответа и тело без интерпретации.
async fn github_send(
    request: reqwest::RequestBuilder,
    token: &str,
    accept: &str,
) -> Result<(StatusCode, String, String), String> {
    let response = request
        .bearer_auth(token)
        .header(header::ACCEPT, accept)
        .header("X-GitHub-Api-Version", "2022-11-28")
        .timeout(Duration::from_secs(300))
        .send()
        .await
        .map_err(network_error)?;
    let status = response.status();
    let mut details = String::new();
    for (name, label) in [
        ("x-accepted-github-permissions", "Нужные права"),
        ("x-ratelimit-remaining", "Осталось запросов"),
    ] {
        if let Some(value) = response.headers().get(name).and_then(|v| v.to_str().ok()) {
            details.push_str(&format!(" {label}: {value}."));
        }
    }
    let body = response.text().await.map_err(network_error)?;
    Ok((status, body, details))
}

/// Любой неуспешный ответ становится понятной ошибкой.
async fn github_call(
    request: reqwest::RequestBuilder,
    token: &str,
    action: &str,
) -> Result<String, String> {
    let (status, body, details) = github_send(request, token, ACCEPT_JSON).await?;
    if status.is_success() {
        Ok(body)
    } else {
        Err(explain_failure(status.as_u16(), action, &body, &details))
    }
}

/// Заранее отличает проблемы с токеном и веткой от отсутствующего файла.
async fn check_access(client: &reqwest::Client, token: &str) -> Result<(), String> {
    let repository = client.get(api_url("", "")?);
    github_call(repository, token, "доступ к репозиторию").await?;
    let branch = client.get(api_url("branches", BRANCH)?);
    github_call(branch, token, "проверка ветки main").await?;
    Ok(())
}

/// `None` означает, что файла в ветке нет.
async fn get_file(
    client: &reqwest::Client,
    token: &str,
    path: &str,
) -> Result<Option<RemoteFile>, String> {
    let mut url = contents_url(path)?;
    url.query_pairs_mut().append_pair("ref", BRANCH);
    // Запрет кеширования нужен, чтобы получить актуальный sha перед записью.
    let request = client.get(url).header(header::CACHE_CONTROL, "no-cache");
    let (status, body, details) = github_send(request, token, ACCEPT_OBJECT).await?;
    if status == StatusCode::NOT_FOUND {
        return Ok(None);
    }
    if !status.is_success() {
        let action = format!("чтение {path}");
        return Err(explain_failure(status.as_u16(), &action, &body, &details));
    }
    serde_json::from_str(&body)
        .map(Some)
        .map_err(|error| format!("Неожиданный ответ GitHub для {path}: {error}"))
}

/// Contents API не присылает содержимое файлов больше 1 МБ, тогда читается blob.
async fn file_bytes(
    client: &reqwest::Client,
    token: &str,
    file: &RemoteFile,
) -> Result<Vec<u8>, String> {
    if file.encoding == "base64" {
        return decode_base64(&file.content);
    }
    let request = client.get(api_url("git/blobs", &file.sha)?);
    let body = github_call(request, token, "чтение большого файла").await?;
    let blob: RemoteFile = serde_json::from_str(&body)
        .map_err(|error| format!("Неожиданный ответ GitHub: {error}"))?;
    decode_base64(&blob.content)
}

/// Читает свежий каталог, меняет его и записывает. При конфликте повторяет всё заново.
async fn write_catalog(
    client: &reqwest::Client,
    token: &str,
    book_id: &str,
    book: Option<&Book>,
    message: &str,
) -> Result<Vec<Book>, String> {
    let mut attempt = 1;
    loop {
        let current = get_file(client, token, CATALOG_PATH).await?;
        let bytes = match &current {
            Some(file) => Some(file_bytes(client, token, file).await?),
            None => None,
        };
        let (next, books) =
            edit_catalog(bytes.as_deref(), book_id, book, &iso_time(now_seconds()))?;
        let mut body = json!({
            "message": message,
            "content": STANDARD.encode(next),
            "branch": BRANCH,
        });
        if let Some(file) = &current {
            body["sha"] = json!(file.sha);
        }
        let request = client.put(contents_url(CATALOG_PATH)?).json(&body);
        let (status, reply, details) = github_send(request, token, ACCEPT_JSON).await?;
        if status.is_success() {
            return Ok(books);
        }
        let conflict = status == StatusCode::CONFLICT || status == StatusCode::UNPROCESSABLE_ENTITY;
        if !conflict || attempt >= CATALOG_ATTEMPTS {
            let action = "запись catalog.json";
            return Err(explain_failure(status.as_u16(), action, &reply, &details));
        }
        tokio::time::sleep(Duration::from_secs(u64::from(attempt))).await;
        attempt += 1;
    }
}

/// Сразу показывает администратору результат, не дожидаясь обновления кеша GitHub.
async fn apply_published(
    app: &AppHandle,
    state: &AppState,
    books: Vec<Book>,
) -> Result<(), String> {
    let mut catalog = state.catalog.lock().await;
    *state.hold_until.lock().await = Some(Instant::now() + RAW_CACHE_HOLD);
    *catalog = Catalog { books, etag: None };
    save_catalog(&state.data_dir, &catalog)?;
    publish_library(app, &state.data_dir, &catalog)
}

// ---------------------------------------------------------------------------
// Команды
// ---------------------------------------------------------------------------

#[tauri::command]
async fn get_library(state: State<'_, AppState>) -> Result<Vec<BookView>, String> {
    let catalog = state.catalog.lock().await;
    Ok(library_view(&state.data_dir, &catalog))
}

#[tauri::command]
async fn sync_library(
    app: AppHandle,
    state: State<'_, AppState>,
    force: bool,
) -> Result<(), String> {
    perform_sync(&app, &state, force).await
}

#[tauri::command]
async fn download_book(
    app: AppHandle,
    state: State<'_, AppState>,
    book_id: String,
) -> Result<(), String> {
    let book = find_book(&state, &book_id).await?;
    if !state.downloading.lock().await.insert(book.sha.clone()) {
        return Err("Эта книга уже скачивается".to_string());
    }
    let result = download(&app, &state, &book).await;
    state.downloading.lock().await.remove(&book.sha);
    result?;
    let catalog = state.catalog.lock().await;
    publish_library(&app, &state.data_dir, &catalog)
}

/// Возвращает байты PDF для встроенной читалки.
#[tauri::command]
async fn read_book(state: State<'_, AppState>, book_id: String) -> Result<Response, String> {
<<<<<<< HEAD
=======
    if let Some(item) = BUNDLED.iter().find(|item| item.id == book_id) {
        return Ok(Response::new(item.bytes.to_vec()));
    }
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
    let book = find_book(&state, &book_id).await?;
    let bytes = fs::read(book_file(&state.data_dir, &book))
        .map_err(|_| "Сначала скачайте книгу".to_string())?;
    Ok(Response::new(bytes))
}

#[tauri::command]
async fn remove_download(
    app: AppHandle,
    state: State<'_, AppState>,
    book_id: String,
) -> Result<(), String> {
    let book = find_book(&state, &book_id).await?;
    fs::remove_file(book_file(&state.data_dir, &book))
        .map_err(|error| format!("Не удалось удалить файл: {error}"))?;
    let catalog = state.catalog.lock().await;
    publish_library(&app, &state.data_dir, &catalog)
}

#[tauri::command]
async fn verify_admin_access(state: State<'_, AppState>, password: String) -> Result<(), String> {
    authorize(&state, &password).await
}

<<<<<<< HEAD
#[derive(Debug, Deserialize)]
struct ReleaseAsset {
    id: u64,
    name: String,
    browser_download_url: String,
    size: u64,
}

#[derive(Debug, Deserialize)]
struct ReleaseInfo {
    upload_url: String,
    #[serde(default)]
    assets: Vec<ReleaseAsset>,
}

async fn get_or_create_release(client: &reqwest::Client, token: &str) -> Result<ReleaseInfo, String> {
    let request = client.get(api_url("releases/tags", RELEASE_TAG)?);
    let (status, body, details) = github_send(request, token, ACCEPT_JSON).await?;
    if status.is_success() {
        return serde_json::from_str(&body).map_err(|error| format!("Некорректный ответ GitHub Release: {error}"));
    }
    if status != StatusCode::NOT_FOUND {
        return Err(explain_failure(status.as_u16(), "поиск хранилища больших файлов", &body, &details));
    }
    let create = json!({
        "tag_name": RELEASE_TAG,
        "name": "AqlPlus — учебные материалы",
        "body": "Файлы библиотеки AqlPlus. Не удаляйте этот релиз вручную.",
        "draft": false,
        "prerelease": false
    });
    let request = client.post(api_url("releases", "")?).json(&create);
    let body = github_call(request, token, "создание хранилища больших файлов").await?;
    serde_json::from_str(&body).map_err(|error| format!("Некорректный ответ GitHub Release: {error}"))
}

fn git_blob_sha_file(path: &Path, size: u64) -> Result<String, String> {
    let mut file = fs::File::open(path).map_err(disk_error)?;
    let mut hasher = Sha1::new();
    hasher.update(format!("blob {}\0", size).as_bytes());
    let mut buffer = [0u8; 1024 * 1024];
    loop {
        let read = file.read(&mut buffer).map_err(disk_error)?;
        if read == 0 { break; }
        hasher.update(&buffer[..read]);
    }
    Ok(format!("{:x}", hasher.finalize()))
}

async fn upload_release_asset(
    app: &AppHandle,
    client: &reqwest::Client,
    token: &str,
    release: &ReleaseInfo,
    file_path: &Path,
    asset_name: &str,
    size: u64,
    mime: &str,
) -> Result<(u64, String), String> {
    if let Some(existing) = release.assets.iter().find(|asset| asset.name == asset_name && asset.size == size) {
        return Ok((existing.id, existing.browser_download_url.clone()));
    }
    let base = release.upload_url.split('{').next().unwrap_or(&release.upload_url);
    let mut upload_url = Url::parse(base).map_err(|error| format!("Некорректный адрес загрузки GitHub: {error}"))?;
    upload_url.query_pairs_mut().append_pair("name", asset_name);
    let file = tokio::fs::File::open(file_path).await.map_err(disk_error)?;
    let mut sent = 0u64;
    let mut last_percent = 0u8;
    let progress_app = app.clone();
    let stream = ReaderStream::with_capacity(file, 1024 * 1024).map(move |chunk| {
        if let Ok(bytes) = &chunk {
            sent = sent.saturating_add(bytes.len() as u64);
            let percent = ((sent.saturating_mul(100) / size).min(100)) as u8;
            if percent > last_percent {
                last_percent = percent;
                let _ = progress_app.emit(EVENT_UPLOAD_PROGRESS, UploadProgress {
                    received: sent.min(size), total: size, percent,
                });
            }
        }
        chunk
    });
    let request = client.post(upload_url)
        .bearer_auth(token)
        .header(header::ACCEPT, ACCEPT_JSON)
        .header(header::USER_AGENT, USER_AGENT)
        .header(header::CONTENT_TYPE, mime)
        .header(header::CONTENT_LENGTH, size.to_string())
        .body(Body::wrap_stream(stream));
    let response = request.timeout(Duration::from_secs(2 * 60 * 60)).send().await.map_err(network_error)?;
    let status = response.status();
    let body = response.text().await.map_err(network_error)?;
    if !status.is_success() {
        return Err(explain_failure(status.as_u16(), "загрузка большого файла в GitHub Release", &body, ""));
    }
    let asset: ReleaseAsset = serde_json::from_str(&body)
        .map_err(|error| format!("GitHub принял файл, но вернул неожиданный ответ: {error}"))?;
    if asset.size != size || asset.name != asset_name {
        return Err("GitHub вернул файл с неожиданным размером или именем. Проверьте Release Assets перед повторной загрузкой".to_string());
    }
    Ok((asset.id, asset.browser_download_url))
}

fn mime_for_extension(extension: &str) -> &'static str {
    match extension {
        "mp4" | "m4v" => "video/mp4", "webm" => "video/webm", "mov" => "video/quicktime",
        "mkv" => "video/x-matroska", "avi" => "video/x-msvideo", "mp3" => "audio/mpeg",
        "m4a" => "audio/mp4", "wav" => "audio/wav", "ogg" => "audio/ogg", "flac" => "audio/flac",
        "pdf" => "application/pdf", "zip" => "application/zip", "json" => "application/json",
        "png" => "image/png", "jpg" | "jpeg" => "image/jpeg", "webp" => "image/webp",
        _ => "application/octet-stream",
    }
}

=======
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
#[tauri::command]
async fn publish_book(
    app: AppHandle,
    state: State<'_, AppState>,
    password: String,
    token: String,
    draft: BookDraft,
) -> Result<(), String> {
    authorize(&state, &password).await?;
    let token = clean_token(&token)?;
    let extension = draft_extension(&draft)?;
    let path = draft_path(&draft)?;
<<<<<<< HEAD
    let file_path = PathBuf::from(&draft.file_path);
    let actual_extension = file_path.extension().and_then(|value| value.to_str()).unwrap_or("").to_ascii_lowercase();
    if actual_extension != extension {
        return Err("Расширение выбранного файла не совпадает с форматом материала".to_string());
    }
    if !file_path.is_file() {
        return Err("Выбранный файл не найден. Выберите его ещё раз".to_string());
    }
    let metadata = fs::metadata(&file_path).map_err(disk_error)?;
    let size = metadata.len();
    if size == 0 { return Err("Файл пустой".to_string()); }
    if size > MAX_BOOK_BYTES {
        return Err("Максимальный размер одного файла — 2 ГиБ (ограничение GitHub Release Assets)".to_string());
    }
    if extension == "pdf" {
        let mut header = [0u8; 5];
        let mut file = fs::File::open(&file_path).map_err(disk_error)?;
        let count = file.read(&mut header).map_err(disk_error)?;
        if count < 5 || &header != b"%PDF-" { return Err("Выберите корректный файл PDF".to_string()); }
    }
    let sha = git_blob_sha_file(&file_path, size)?;
    let category = Some(clean_name(&draft.category, 40))
        .filter(|value| !value.is_empty())
        .unwrap_or_else(|| "Учебники".to_string());
    let mut book = Book {
        id: path.clone(), title: draft.title.trim().to_string(), author: draft.author.trim().to_string(),
        subject: path.split('/').nth(1).unwrap_or_default().to_string(), category,
        description: draft.description.trim().chars().take(600).collect(), extension: extension.clone(),
        cover: draft_cover(&draft.cover)?, year: draft.year, number: draft.number, path: path.clone(),
        sha, size, added_at: now_seconds(), download_url: None, asset_id: None,
=======
    let bytes = decode_base64(&draft.content)?;
    if bytes.is_empty() {
        return Err("Файл пустой".to_string());
    }
    if extension == "pdf" && !bytes.starts_with(b"%PDF") {
        return Err("Выберите корректный файл PDF".to_string());
    }
    if bytes.len() > MAX_UPLOAD_BYTES {
        return Err("Из программы можно загрузить файл до 25 МБ".to_string());
    }
    let category = Some(clean_name(&draft.category, 40))
        .filter(|value| !value.is_empty())
        .unwrap_or_else(|| "Учебники".to_string());
    let book = Book {
        id: path.clone(),
        title: draft.title.trim().to_string(),
        author: draft.author.trim().to_string(),
        subject: path.split('/').nth(1).unwrap_or_default().to_string(),
        category,
        description: draft.description.trim().chars().take(600).collect(),
        price: draft_price(draft.price)?,
        extension,
        cover: draft_cover(&draft.cover)?,
        year: draft.year,
        number: draft.number,
        path: path.clone(),
        sha: git_blob_sha(&bytes),
        size: bytes.len() as u64,
        added_at: now_seconds(),
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
    };

    let _gate = state.publish_gate.lock().await;
    check_access(&state.client, token).await?;
<<<<<<< HEAD
    let existing_book = { state.catalog.lock().await.books.iter().find(|item| item.id == book.id).cloned() };
    if let Some(existing) = existing_book.as_ref() {
        if existing.sha != book.sha {
            return Err(format!("Материал «{}» уже существует. Измените название/номер или сначала удалите старую запись", existing.title));
        }
        if existing.asset_id.is_some() {
            book.asset_id = existing.asset_id;
            book.download_url = existing.download_url.clone();
        }
    }
    let is_video = matches!(extension.as_str(), "mp4" | "m4v" | "mov" | "webm" | "mkv" | "avi" | "wmv" | "flv" | "3gp" | "mpeg" | "mpg" | "ts");
    if size <= MAX_CONTENTS_UPLOAD_BYTES && !is_video && book.asset_id.is_none() {
        let bytes = fs::read(&file_path).map_err(disk_error)?;
        if git_blob_sha(&bytes) != book.sha {
            return Err("Файл изменился во время подготовки к публикации. Выберите его заново".to_string());
        }
        match get_file(&state.client, token, &path).await? {
            Some(existing) if existing.sha == book.sha => {},
            Some(_) => return Err(format!("Файл {path} уже существует с другим содержимым. Измените номер или название либо сначала удалите старый материал")),
            None => {
                let body = json!({"message": format!("Добавлен материал: {}", book.title), "content": STANDARD.encode(&bytes), "branch": BRANCH});
                let request = state.client.put(contents_url(&path)?).json(&body);
                let (status, reply, details) = github_send(request, token, ACCEPT_JSON).await?;
                if !status.is_success() {
                    // GitHub иногда отклоняет Contents API с 400 для крупных JSON/Base64
                    // запросов. Повторяем публикацию безопасным потоком через Release Assets.
                    if status != StatusCode::BAD_REQUEST && status != StatusCode::PAYLOAD_TOO_LARGE {
                        return Err(explain_failure(status.as_u16(), "загрузка файла", &reply, &details));
                    }
                    let release = get_or_create_release(&state.client, token).await?;
                    let original_name = file_name_of(&path);
                    let asset_name = format!("{}-{}", book.sha, clean_name(&original_name, 100));
                    let (asset_id, download_url) = upload_release_asset(
                        &app, &state.client, token, &release, &file_path, &asset_name, size,
                        mime_for_extension(&extension)
                    ).await?;
                    let current_size = fs::metadata(&file_path).map_err(disk_error)?.len();
                    let current_sha = git_blob_sha_file(&file_path, current_size)?;
                    if current_size != size || current_sha != book.sha {
                        let request = state.client.delete(api_url("releases/assets", &asset_id.to_string())?);
                        let _ = github_send(request, token, ACCEPT_JSON).await;
                        return Err("Файл изменился во время загрузки. Загруженная копия удалена; выберите файл заново".to_string());
                    }
                    book.asset_id = Some(asset_id);
                    book.download_url = Some(download_url);
                }
            }
        }
    } else {
        let release = get_or_create_release(&state.client, token).await?;
        let original_name = file_name_of(&path);
        let asset_name = format!("{}-{}", book.sha, clean_name(&original_name, 100));
        let (asset_id, download_url) = upload_release_asset(
            &app, &state.client, token, &release, &file_path, &asset_name, size, mime_for_extension(&extension)
        ).await?;
        let current_size = fs::metadata(&file_path).map_err(disk_error)?.len();
        let current_sha = git_blob_sha_file(&file_path, current_size)?;
        if current_size != size || current_sha != book.sha {
            let request = state.client.delete(api_url("releases/assets", &asset_id.to_string())?);
            let _ = github_send(request, token, ACCEPT_JSON).await;
            return Err("Файл изменился во время загрузки. Загруженная копия удалена; выберите файл заново".to_string());
        }
        book.asset_id = Some(asset_id);
        book.download_url = Some(download_url);
    }
    let message = format!("Каталог: добавлен материал {}", book.title);
    let books = write_catalog(&state.client, token, &book.id, Some(&book), &message)
        .await
        .map_err(|error| format!("Файл загружен, но catalog.json не обновлён. Повторите публикацию — уже загруженный файл будет переиспользован.\n{error}"))?;
=======
    match get_file(&state.client, token, &path).await? {
        // Тот же файл уже загружен: прошлая попытка прервалась до записи каталога.
        Some(existing) if existing.sha == book.sha => {}
        Some(_) => {
            return Err(format!(
                "Файл {path} уже существует с другим содержимым. Измените номер или название \
                 либо сначала удалите старую книгу"
            ));
        }
        None => {
            let body = json!({
                "message": format!("Добавлена книга: {}", book.title),
                "content": STANDARD.encode(&bytes),
                "branch": BRANCH,
            });
            let request = state.client.put(contents_url(&path)?).json(&body);
            github_call(request, token, "загрузка файла").await?;
        }
    }
    let message = format!("Каталог: добавлен материал {}", book.title);
    let books = write_catalog(&state.client, token, &book.id, Some(&book), &message)
        .await
        .map_err(|error| {
            format!("Файл загружен, но catalog.json не обновлён. Нажмите «Опубликовать» ещё раз.\n{error}")
        })?;
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
    apply_published(&app, &state, books).await
}

#[tauri::command]
async fn delete_book(
    app: AppHandle,
    state: State<'_, AppState>,
    password: String,
    token: String,
    book_id: String,
) -> Result<(), String> {
    authorize(&state, &password).await?;
    let token = clean_token(&token)?;
    if !is_book_path(&book_id) {
<<<<<<< HEAD
        return Err("Удалять можно только материалы из каталога books".to_string());
=======
        return Err("Удалять можно только файлы из папки books".to_string());
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
    }

    let _gate = state.publish_gate.lock().await;
    check_access(&state.client, token).await?;
<<<<<<< HEAD
    let current_book = { state.catalog.lock().await.books.iter().find(|item| item.id == book_id).cloned() };
    if let Some(asset_id) = current_book.as_ref().and_then(|book| book.asset_id) {
        let request = state.client.delete(api_url("releases/assets", &asset_id.to_string())?);
        let (status, body, details) = github_send(request, token, ACCEPT_JSON).await?;
        if !status.is_success() && status != StatusCode::NOT_FOUND {
            return Err(explain_failure(status.as_u16(), "удаление большого файла из GitHub Release", &body, &details));
        }
    } else if let Some(file) = get_file(&state.client, token, &book_id).await? {
=======
    // Отсутствующий файл не ошибка: остаётся убрать запись из каталога.
    if let Some(file) = get_file(&state.client, token, &book_id).await? {
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
        let body = json!({
            "message": format!("Удалён файл: {book_id}"),
            "sha": file.sha,
            "branch": BRANCH,
        });
        let request = state.client.delete(contents_url(&book_id)?).json(&body);
        github_call(request, token, "удаление файла").await?;
    }
    let message = format!("Каталог: удалён материал {book_id}");
    let books = write_catalog(&state.client, token, &book_id, None, &message)
        .await
        .map_err(|error| {
            format!("Файл удалён, но catalog.json не обновлён. Повторите удаление.\n{error}")
        })?;
    apply_published(&app, &state, books).await
}

fn file_name_of(path: &str) -> String {
    path.rsplit('/')
        .next()
        .filter(|name| !name.is_empty())
        .unwrap_or("material")
        .to_string()
}

fn unique_download(dir: &Path, file_name: &str) -> PathBuf {
    let cleaned = clean_name(file_name, 90);
    let name = if cleaned.is_empty() {
        "material".to_string()
    } else {
        cleaned
    };
    let direct = dir.join(&name);
    if !direct.exists() {
        return direct;
    }
    let path = Path::new(&name);
    let stem = path
        .file_stem()
        .and_then(|value| value.to_str())
        .unwrap_or("material");
    let extension = path.extension().and_then(|value| value.to_str()).unwrap_or("");
    for index in 2..1000 {
        let next = if extension.is_empty() {
            dir.join(format!("{stem} ({index})"))
        } else {
            dir.join(format!("{stem} ({index}).{extension}"))
        };
        if !next.exists() {
            return next;
        }
    }
    dir.join(format!("{name}-{}", now_seconds()))
}

fn copy_to_downloads(app: &AppHandle, source: &Path, file_name: &str) -> Result<String, String> {
    let dir = app
        .path()
        .download_dir()
        .map_err(|error| format!("Папка «Загрузки» недоступна: {error}"))?;
    fs::create_dir_all(&dir).map_err(disk_error)?;
    let target = unique_download(&dir, file_name);
    fs::copy(source, &target).map_err(disk_error)?;
    Ok(target.display().to_string())
}

fn local_book<'a>(state_dir: &Path, book: &'a Book) -> Result<PathBuf, String> {
    let path = book_file(state_dir, book);
    if path.is_file() {
        Ok(path)
    } else {
        Err("Сначала скачайте материал".to_string())
    }
}

#[tauri::command]
async fn inspect_archive(
    state: State<'_, AppState>,
    book_id: String,
) -> Result<archive::ArchiveView, String> {
    let book = find_book(&state, &book_id).await?;
    let path = local_book(&state.data_dir, &book)?;
    archive::inspect(
        &path,
        &book_extension(&book),
        &file_name_of(&book.path),
        book.size,
    )
}

#[tauri::command]
async fn extract_archive(
    state: State<'_, AppState>,
    book_id: String,
) -> Result<archive::ArchiveView, String> {
    let book = find_book(&state, &book_id).await?;
    let path = local_book(&state.data_dir, &book)?;
    let dest = state.data_dir.join("extracted").join(&book.sha);
    archive::extract(
        &path,
        &book_extension(&book),
        &dest,
        &file_name_of(&book.path),
    )
}

#[tauri::command]
async fn export_book(app: AppHandle, state: State<'_, AppState>, book_id: String) -> Result<String, String> {
    let book = find_book(&state, &book_id).await?;
    let path = local_book(&state.data_dir, &book)?;
    copy_to_downloads(&app, &path, &file_name_of(&book.path))
}

#[tauri::command]
async fn export_archive_entry(
    app: AppHandle,
    state: State<'_, AppState>,
    book_id: String,
    entry_name: String,
) -> Result<String, String> {
    let book = find_book(&state, &book_id).await?;
    let dest = state.data_dir.join("extracted").join(&book.sha);
    let source = archive::entry_file(&dest, &entry_name)?;
    if !source.is_file() {
        return Err("Сначала распакуйте архив".to_string());
    }
    let root = dest
        .canonicalize()
        .map_err(|_| "Сначала распакуйте архив".to_string())?;
    let full = source
        .canonicalize()
        .map_err(|_| "Файл из архива не найден".to_string())?;
    if !full.starts_with(&root) {
        return Err("Некорректное имя файла в архиве".to_string());
    }
    let name = entry_name.rsplit('/').next().unwrap_or("file");
    copy_to_downloads(&app, &full, name)
}

// ---------------------------------------------------------------------------
// Запуск
// ---------------------------------------------------------------------------

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
<<<<<<< HEAD
        .plugin(tauri_plugin_dialog::init())
=======
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
        .setup(|app| {
            let data_dir = app.path().app_data_dir()?;
            let catalog = load_catalog(&data_dir);
            let client = reqwest::Client::builder()
                .connect_timeout(Duration::from_secs(6))
                .read_timeout(Duration::from_secs(30))
                .user_agent(USER_AGENT)
                .build()?;
            app.manage(AppState {
                catalog: Mutex::new(catalog),
                admin: Mutex::new(AdminGuard::default()),
                sync_gate: Mutex::new(None),
                publish_gate: Mutex::new(()),
                hold_until: Mutex::new(None),
                downloading: Mutex::new(HashSet::new()),
                client,
                data_dir,
            });

            let handle = app.handle().clone();
            tauri::async_runtime::spawn(async move {
                loop {
                    let state = handle.state::<AppState>();
                    if let Err(error) = perform_sync(&handle, &state, false).await {
                        eprintln!("AqlPlus: {error}");
                    }
                    tokio::time::sleep(SYNC_INTERVAL).await;
                }
            });
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            get_library,
            sync_library,
            download_book,
            read_book,
            remove_download,
            verify_admin_access,
            publish_book,
            delete_book,
            inspect_archive,
            extract_archive,
            export_book,
            export_archive_entry
        ])
        .run(tauri::generate_context!())
        .expect("не удалось запустить приложение AqlPlus");
}
