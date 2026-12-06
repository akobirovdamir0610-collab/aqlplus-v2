use std::{
    fs,
    io::{Cursor, Read, Write},
    path::{Path, PathBuf},
};

use flate2::read::GzDecoder;
use serde::Serialize;
use zip::ZipArchive;

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct ArchiveEntry {
    pub name: String,
    pub size: u64,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct ArchiveView {
    pub supported: bool,
    pub hint: String,
    pub entries: Vec<ArchiveEntry>,
}

const MAX_BYTES: u64 = 200 * 1024 * 1024;
const MAX_ENTRIES: usize = 400;

pub fn inspect(
    path: &Path,
    extension: &str,
    archive_name: &str,
    archive_size: u64,
) -> Result<ArchiveView, String> {
    match extension {
        "zip" => list_zip(path),
        "tar" => named_tar(&read_file(path)?),
        "gz" => inspect_gz(path, archive_name),
        "rar" | "7z" => Ok(opaque(archive_name, archive_size, extension)),
        _ => Err("Это не архив".to_string()),
    }
}

pub fn extract(
    path: &Path,
    extension: &str,
    dest: &Path,
    archive_name: &str,
) -> Result<ArchiveView, String> {
    match extension {
        "zip" => extract_zip(path, dest),
        "tar" => extract_tar_bytes(&read_file(path)?, dest),
        "gz" => extract_gz(path, dest, archive_name),
        "rar" | "7z" => Err(
            "RAR и 7z можно скачать целиком. Встроенная распаковка читает ZIP, TAR и GZ."
                .to_string(),
        ),
        _ => Err("Это не архив".to_string()),
    }
}

pub fn entry_file(dest: &Path, name: &str) -> Result<PathBuf, String> {
    let relative = safe_name(name).ok_or_else(|| "Некорректное имя файла в архиве".to_string())?;
    Ok(relative
        .split('/')
        .fold(dest.to_path_buf(), |path, part| path.join(part)))
}

fn opaque(archive_name: &str, archive_size: u64, extension: &str) -> ArchiveView {
    let label = extension.to_uppercase();
    ArchiveView {
        supported: false,
        hint: format!(
            "Архив {label}: «{archive_name}». Список файлов внутри RAR и 7z здесь не читается — скачайте архив целиком."
        ),
        entries: vec![ArchiveEntry {
            name: archive_name.to_string(),
            size: archive_size,
        }],
    }
}

fn named_tar(bytes: &[u8]) -> Result<ArchiveView, String> {
    let entries = list_tar(bytes)?;
    Ok(view(entries, "Содержимое архива TAR"))
}

fn inspect_gz(path: &Path, archive_name: &str) -> Result<ArchiveView, String> {
    let plain = gunzip(&read_file(path)?)?;
    if looks_like_tar(&plain) {
        return Ok(view(list_tar(&plain)?, "Архив GZ содержит TAR"));
    }
    let name = archive_name
        .strip_suffix(".gz")
        .unwrap_or(archive_name)
        .to_string();
    Ok(ArchiveView {
        supported: true,
        hint: "Сжатый файл GZ".to_string(),
        entries: vec![ArchiveEntry {
            size: plain.len() as u64,
            name,
        }],
    })
}

fn list_zip(path: &Path) -> Result<ArchiveView, String> {
    let file = fs::File::open(path).map_err(io_err)?;
    let mut archive = ZipArchive::new(file).map_err(zip_err)?;
    let mut entries = Vec::new();
    for index in 0..archive.len() {
        let item = archive.by_index(index).map_err(zip_err)?;
        if item.is_dir() {
            continue;
        }
        let Some(name) = safe_name(item.name()) else {
            continue;
        };
        entries.push(ArchiveEntry {
            name,
            size: item.size(),
        });
        if entries.len() > MAX_ENTRIES {
            return Err("В архиве слишком много файлов".to_string());
        }
    }
    Ok(view(entries, "Содержимое ZIP"))
}

fn extract_zip(path: &Path, dest: &Path) -> Result<ArchiveView, String> {
    reset_dir(dest)?;
    let file = fs::File::open(path).map_err(io_err)?;
    let mut archive = ZipArchive::new(file).map_err(zip_err)?;
    let mut entries = Vec::new();
    let mut total = 0_u64;
    for index in 0..archive.len() {
        let mut item = archive.by_index(index).map_err(zip_err)?;
        if item.is_dir() {
            continue;
        }
        let Some(name) = safe_name(item.name()) else {
            continue;
        };
        let bytes = read_limited(&mut item, &mut total)?;
        write_entry(dest, &name, &bytes)?;
        entries.push(ArchiveEntry {
            name,
            size: bytes.len() as u64,
        });
        if entries.len() > MAX_ENTRIES {
            return Err("В архиве слишком много файлов".to_string());
        }
    }
    Ok(view(entries, "Архив ZIP распакован"))
}

fn extract_tar_bytes(bytes: &[u8], dest: &Path) -> Result<ArchiveView, String> {
    reset_dir(dest)?;
    let files = read_tar(bytes)?;
    let entries = write_files(dest, files)?;
    Ok(view(entries, "Архив TAR распакован"))
}

fn extract_gz(path: &Path, dest: &Path, archive_name: &str) -> Result<ArchiveView, String> {
    let plain = gunzip(&read_file(path)?)?;
    if looks_like_tar(&plain) {
        return extract_tar_bytes(&plain, dest);
    }
    reset_dir(dest)?;
    let name = safe_name(
        archive_name
            .strip_suffix(".gz")
            .unwrap_or(archive_name),
    )
    .unwrap_or_else(|| "file".to_string());
    write_entry(dest, &name, &plain)?;
    Ok(ArchiveView {
        supported: true,
        hint: "Файл GZ распакован".to_string(),
        entries: vec![ArchiveEntry {
            size: plain.len() as u64,
            name,
        }],
    })
}

fn view(entries: Vec<ArchiveEntry>, hint: &str) -> ArchiveView {
    let hint = if entries.is_empty() {
        "Архив пуст".to_string()
    } else {
        hint.to_string()
    };
    ArchiveView {
        supported: true,
        hint,
        entries,
    }
}

fn read_file(path: &Path) -> Result<Vec<u8>, String> {
<<<<<<< HEAD
    let metadata = fs::metadata(path).map_err(io_err)?;
    if metadata.len() > MAX_BYTES {
        return Err("Архив слишком большой".to_string());
    }
    fs::read(path).map_err(io_err)
=======
    let bytes = fs::read(path).map_err(io_err)?;
    if bytes.len() as u64 > MAX_BYTES {
        return Err("Архив слишком большой".to_string());
    }
    Ok(bytes)
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
}

fn gunzip(bytes: &[u8]) -> Result<Vec<u8>, String> {
    let mut decoder = GzDecoder::new(bytes);
    let mut plain = Vec::new();
    let mut chunk = [0_u8; 8192];
    let mut total = 0_u64;
    loop {
        let read = decoder.read(&mut chunk).map_err(io_err)?;
        if read == 0 {
            break;
        }
        total += read as u64;
        if total > MAX_BYTES {
            return Err("Распакованный файл слишком большой".to_string());
        }
        plain.extend_from_slice(&chunk[..read]);
    }
    Ok(plain)
}

fn looks_like_tar(bytes: &[u8]) -> bool {
    bytes.len() > 262 && &bytes[257..262] == b"ustar"
}

fn list_tar(bytes: &[u8]) -> Result<Vec<ArchiveEntry>, String> {
    Ok(read_tar(bytes)?
        .into_iter()
        .map(|(name, data)| ArchiveEntry {
            size: data.len() as u64,
            name,
        })
        .collect())
}

fn read_tar(bytes: &[u8]) -> Result<Vec<(String, Vec<u8>)>, String> {
    let mut archive = tar::Archive::new(Cursor::new(bytes));
    let mut files = Vec::new();
    let mut total = 0_u64;
    for item in archive.entries().map_err(io_err)? {
        let mut item = item.map_err(io_err)?;
        if !item.header().entry_type().is_file() {
            continue;
        }
        let raw = item.path().map_err(io_err)?.to_string_lossy().into_owned();
        let Some(name) = safe_name(&raw) else {
            continue;
        };
        let data = read_limited(&mut item, &mut total)?;
        files.push((name, data));
        if files.len() > MAX_ENTRIES {
            return Err("В архиве слишком много файлов".to_string());
        }
    }
    Ok(files)
}

fn read_limited(reader: &mut impl Read, total: &mut u64) -> Result<Vec<u8>, String> {
    let mut limited = reader.take(MAX_BYTES + 1);
    let mut bytes = Vec::new();
    limited.read_to_end(&mut bytes).map_err(io_err)?;
    if bytes.len() as u64 > MAX_BYTES || *total + bytes.len() as u64 > MAX_BYTES {
        return Err("Распакованный архив слишком большой".to_string());
    }
    *total += bytes.len() as u64;
    Ok(bytes)
}

fn write_files(dest: &Path, files: Vec<(String, Vec<u8>)>) -> Result<Vec<ArchiveEntry>, String> {
    let mut entries = Vec::new();
    for (name, bytes) in files {
        write_entry(dest, &name, &bytes)?;
        entries.push(ArchiveEntry {
            size: bytes.len() as u64,
            name,
        });
    }
    Ok(entries)
}

fn write_entry(dest: &Path, name: &str, bytes: &[u8]) -> Result<(), String> {
    let target = entry_file(dest, name)?;
    if let Some(parent) = target.parent() {
        fs::create_dir_all(parent).map_err(io_err)?;
    }
    let mut file = fs::File::create(target).map_err(io_err)?;
    file.write_all(bytes).map_err(io_err)?;
    Ok(())
}

fn reset_dir(dest: &Path) -> Result<(), String> {
    if dest.exists() {
        fs::remove_dir_all(dest).map_err(io_err)?;
    }
    fs::create_dir_all(dest).map_err(io_err)
}

fn safe_name(name: &str) -> Option<String> {
    let name = name.replace('\\', "/");
    let mut parts = Vec::new();
    for part in name.split('/') {
        if part.is_empty() || part == "." || part == ".." {
            return None;
        }
        if part.contains(':') || part.chars().any(|symbol| symbol.is_control()) {
            return None;
        }
        parts.push(part);
    }
    if parts.is_empty() {
        None
    } else {
        Some(parts.join("/"))
    }
}

fn io_err(error: impl std::fmt::Display) -> String {
    format!("Не удалось прочитать архив: {error}")
}

fn zip_err(error: zip::result::ZipError) -> String {
    format!("Не удалось открыть ZIP: {error}")
}
