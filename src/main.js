(() => {
  "use strict";

  const BRIDGE_TIMEOUT_MS = 3000;
  const SPLASH_FAILSAFE_MS = 6000;
  const BANNER_MS = 5000;
  const NEW_BOOK_SECONDS = 7 * 24 * 60 * 60;
  const FAVORITES_KEY = "aqlplus.favorites";
<<<<<<< HEAD
  const TAXONOMY_KEY = "aqlplus.taxonomy";
  const THEME_KEY = "aqlplus.theme";
  const EXTENSIONS = ["pdf", "doc", "docx", "xls", "xlsx", "ppt", "pptx", "txt", "zip", "rar", "7z", "tar", "gz", "mp4", "m4v", "mov", "webm", "mkv", "avi", "wmv", "flv", "3gp", "mpeg", "mpg", "ts", "mp3", "m4a", "wav", "ogg", "flac", "aac", "opus", "aiff", "mid", "epub", "mobi", "azw3", "rtf", "odt", "ods", "odp", "csv", "json", "md", "html", "xml", "jpg", "jpeg", "png", "webp", "gif", "bmp", "tif", "tiff", "svg", "bz2", "xz", "zst"];
  const ARCHIVES = new Set(["zip", "rar", "7z", "tar", "gz"]);
  const VIDEOS = new Set(["mp4", "m4v", "webm"]);
  const FORMAT_LABEL = {
    pdf: "PDF", doc: "DOC", docx: "DOCX", xls: "XLS", xlsx: "XLSX",
    ppt: "PPT", pptx: "PPTX", txt: "TXT", zip: "ZIP", rar: "RAR", "7z": "7Z", tar: "TAR", gz: "GZ",
    mp4: "MP4 В· Р’РР”Р•Рћ", m4v: "M4V В· Р’РР”Р•Рћ", mov: "MOV В· Р’РР”Р•Рћ", webm: "WEBM В· Р’РР”Р•Рћ", mkv: "MKV В· Р’РР”Р•Рћ", avi: "AVI В· Р’РР”Р•Рћ", wmv: "WMV В· Р’РР”Р•Рћ", flv: "FLV В· Р’РР”Р•Рћ", "3gp": "3GP В· Р’РР”Р•Рћ", mpeg: "MPEG В· Р’РР”Р•Рћ", mpg: "MPG В· Р’РР”Р•Рћ", ts: "TS В· Р’РР”Р•Рћ",
    mp3: "MP3", m4a: "M4A", wav: "WAV", ogg: "OGG", flac: "FLAC", aac: "AAC", opus: "OPUS", aiff: "AIFF", mid: "MIDI", epub: "EPUB", mobi: "MOBI", azw3: "AZW3", rtf: "RTF", odt: "ODT", ods: "ODS", odp: "ODP", csv: "CSV", json: "JSON", md: "MD", html: "HTML", xml: "XML", jpg: "JPG", jpeg: "JPEG", png: "PNG", webp: "WEBP", gif: "GIF", bmp: "BMP", tif: "TIF", tiff: "TIFF", svg: "SVG", bz2: "BZ2", xz: "XZ", zst: "ZST",
  };
  const DEFAULT_SUBJECTS = ["Р‘СѓС…РіР°Р»С‚РµСЂСЃРєРёР№ СѓС‡С‘С‚", "Р­РєРѕРЅРѕРјРёРєР°", "РЎРѕС†РёРѕР»РѕРіРёСЏ", "РџСЂРѕРіСЂР°РјРјРёСЂРѕРІР°РЅРёРµ", "РњР°С‚РµРјР°С‚РёРєР°", "Р›РѕРіРёРєР°"];
  const DEFAULT_CATEGORIES = ["РЈС‡РµР±РЅРёРєРё", "РњРµС‚РѕРґРёС‡РєРё", "РџСЂРµР·РµРЅС‚Р°С†РёРё", "РўР°Р±Р»РёС†С‹", "РђСЂС…РёРІС‹"];
  const FOLD = {
    С‘: "Рµ", Сђ: "Рµ", УЈ: "Рё", УЇ: "Сѓ", Сћ: "Сѓ", У±: "Сѓ", Уі: "Сѓ",
    У‘: "Р°", У“: "Р°", Т·: "С‡", Т›: "Рє", Т“: "Рі", Ті: "С…",
=======
  const PURCHASES_KEY = "aqlplus.purchases";
  const TAXONOMY_KEY = "aqlplus.taxonomy";
  const THEME_KEY = "aqlplus.theme";
  const EXTENSIONS = ["pdf", "doc", "docx", "xls", "xlsx", "ppt", "pptx", "txt", "zip", "rar", "7z", "tar", "gz"];
  const ARCHIVES = new Set(["zip", "rar", "7z", "tar", "gz"]);
  const FORMAT_LABEL = {
    pdf: "PDF", doc: "DOC", docx: "DOCX", xls: "XLS", xlsx: "XLSX",
    ppt: "PPT", pptx: "PPTX", txt: "TXT", zip: "ZIP", rar: "RAR", "7z": "7Z", tar: "TAR", gz: "GZ",
  };
  const DEFAULT_SUBJECTS = ["Бухгалтерский учёт", "Экономика", "Социология", "Программирование", "Математика", "Логика"];
  const DEFAULT_CATEGORIES = ["Учебники", "Методички", "Презентации", "Таблицы", "Архивы"];
  const FOLD = {
    ё: "е", ѐ: "е", ӣ: "и", ӯ: "у", ў: "у", ӱ: "у", ӳ: "у",
    ӑ: "а", ӓ: "а", ҷ: "ч", қ: "к", ғ: "г", ҳ: "х",
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
  };
  const collator = new Intl.Collator("ru", { numeric: true, sensitivity: "base" });

  const state = {
    books: [],
    loaded: false,
    favorites: new Set(),
<<<<<<< HEAD
=======
    purchases: new Map(),
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
    customSubjects: [],
    customCategories: [],
    downloads: new Map(),
    view: "all",
<<<<<<< HEAD
=======
    access: "all",
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
    subject: "",
    category: "",
    extension: "",
    password: null,
    adminBusy: false,
    bridge: null,
    pendingDelete: null,
<<<<<<< HEAD
    pendingArchive: null,
    uploadFilePath: "",
    uploadFileName: "",
=======
    pendingPay: null,
    pendingArchive: null,
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
  };
  const ui = {};
  let bannerTimer = 0;

  const byId = (id) => document.getElementById(id);
  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
<<<<<<< HEAD
  const errorText = (error) => (typeof error === "string" ? error : error?.message || "РќРµРёР·РІРµСЃС‚РЅР°СЏ РѕС€РёР±РєР°");
=======
  const errorText = (error) => (typeof error === "string" ? error : error?.message || "Неизвестная ошибка");
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988

  function createElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  async function waitForBridge() {
    const deadline = Date.now() + BRIDGE_TIMEOUT_MS;
    do {
      const tauri = window.__TAURI__;
      if (tauri?.core?.invoke && tauri?.event?.listen) {
        return { invoke: tauri.core.invoke, listen: tauri.event.listen };
      }
      await delay(50);
    } while (Date.now() < deadline);
    return null;
  }

  function invoke(command, args) {
<<<<<<< HEAD
    if (!state.bridge) return Promise.reject(new Error("РћС‚РєСЂРѕР№С‚Рµ РїСЂРѕРіСЂР°РјРјСѓ AqlPlus, Р° РЅРµ СЃС‚СЂР°РЅРёС†Сѓ РІ Р±СЂР°СѓР·РµСЂРµ"));
=======
    if (!state.bridge) return Promise.reject(new Error("Откройте программу AqlPlus, а не страницу в браузере"));
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
    return state.bridge.invoke(command, args);
  }

  function showBanner(message, isError = false) {
    clearTimeout(bannerTimer);
    ui.bannerText.textContent = message;
    ui.banner.classList.toggle("banner--error", isError);
    ui.banner.hidden = false;
    void ui.banner.offsetWidth;
    ui.banner.classList.add("banner--visible");
    if (!isError) bannerTimer = setTimeout(hideBanner, BANNER_MS);
  }

  function hideBanner() {
    clearTimeout(bannerTimer);
    ui.banner.classList.remove("banner--visible");
    bannerTimer = setTimeout(() => {
      ui.banner.hidden = true;
    }, 350);
  }

  function loadJson(key, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem(key) || "");
      return value ?? fallback;
    } catch {
      return fallback;
    }
  }

  function loadFavorites() {
    const stored = loadJson(FAVORITES_KEY, []);
<<<<<<< HEAD
    state.favorites = new Set(Array.isArray(stored) ? stored.filter((value) => typeof value === "string" && value.length > 0) : []);
=======
    state.favorites = new Set(Array.isArray(stored) ? stored : []);
  }

  function loadPurchases() {
    const stored = loadJson(PURCHASES_KEY, {});
    state.purchases = new Map(stored && typeof stored === "object" ? Object.entries(stored) : []);
  }

  function savePurchases() {
    localStorage.setItem(PURCHASES_KEY, JSON.stringify(Object.fromEntries(state.purchases)));
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
  }

  function loadTaxonomy() {
    const stored = loadJson(TAXONOMY_KEY, {});
<<<<<<< HEAD
    state.customSubjects = Array.isArray(stored.subjects)
      ? stored.subjects.filter((value) => typeof value === "string" && value.trim()).slice(0, 500)
      : [];
    state.customCategories = Array.isArray(stored.categories)
      ? stored.categories.filter((value) => typeof value === "string" && value.trim()).slice(0, 500)
      : [];
  }

  function saveTaxonomy() {
    try {
      localStorage.setItem(TAXONOMY_KEY, JSON.stringify({
        subjects: state.customSubjects,
        categories: state.customCategories,
      }));
    } catch {
      showBanner("РќРµ СѓРґР°Р»РѕСЃСЊ СЃРѕС…СЂР°РЅРёС‚СЊ СЃРїРёСЃРѕРє РїСЂРµРґРјРµС‚РѕРІ Рё РєР°С‚РµРіРѕСЂРёР№", true);
    }
=======
    state.customSubjects = Array.isArray(stored.subjects) ? stored.subjects : [];
    state.customCategories = Array.isArray(stored.categories) ? stored.categories : [];
  }

  function saveTaxonomy() {
    localStorage.setItem(TAXONOMY_KEY, JSON.stringify({
      subjects: state.customSubjects,
      categories: state.customCategories,
    }));
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
  }

  function rememberTerm(kind, value) {
    const name = String(value || "").replace(/\s+/g, " ").trim();
    if (!name) return;
    const list = kind === "subject" ? state.customSubjects : state.customCategories;
    if (!list.some((item) => item.toLowerCase() === name.toLowerCase())) list.push(name);
    saveTaxonomy();
    renderFilters();
<<<<<<< HEAD
    showBanner(kind === "subject" ? `РџСЂРµРґРјРµС‚ В«${name}В» РґРѕР±Р°РІР»РµРЅ` : `РљР°С‚РµРіРѕСЂРёСЏ В«${name}В» РґРѕР±Р°РІР»РµРЅР°`);
=======
    showBanner(kind === "subject" ? `Предмет «${name}» добавлен` : `Категория «${name}» добавлена`);
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
  }

  function toggleFavorite(book) {
    if (!state.favorites.delete(book.id)) state.favorites.add(book.id);
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify([...state.favorites]));
    } catch {
<<<<<<< HEAD
      showBanner("РР·Р±СЂР°РЅРЅРѕРµ РЅРµ СѓРґР°СЃС‚СЃСЏ СЃРѕС…СЂР°РЅРёС‚СЊ РїРѕСЃР»Рµ Р·Р°РєСЂС‹С‚РёСЏ", true);
=======
      showBanner("Избранное не удастся сохранить после закрытия", true);
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
    }
    render();
    document.querySelector(`[data-favorite="${CSS.escape(book.id)}"]`)?.focus({ preventScroll: true });
  }

  function fold(value) {
    const text = String(value ?? "").toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
    let folded = "";
    for (const char of text) folded += FOLD[char] || char;
    return folded.replace(/\s+/g, " ").trim();
  }

<<<<<<< HEAD
  const subjectOf = (book) => book.subject || "Р Р°Р·РЅРѕРµ";
  const categoryOf = (book) => book.category || "РЈС‡РµР±РЅРёРєРё";
=======
  const subjectOf = (book) => book.subject || "Разное";
  const categoryOf = (book) => book.category || "Учебники";
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988

  function extensionOf(book) {
    const name = String(book.path || "").split("/").pop() || "";
    const fromPath = name.includes(".") ? name.split(".").pop().toLowerCase() : "";
    if (EXTENSIONS.includes(fromPath)) return fromPath;
    const stored = String(book.extension || "").toLowerCase();
    return EXTENSIONS.includes(stored) ? stored : "pdf";
  }

<<<<<<< HEAD
=======
  function priceOf(book) {
    const price = Number(book.price);
    return Number.isFinite(price) && price > 0 ? Math.round(price * 100) / 100 : 0;
  }

  const isPurchased = (book) => state.purchases.has(book.id);
  const canAccess = (book) => priceOf(book) === 0 || isPurchased(book);

  function money(amount) {
    return `${amount.toLocaleString("ru-RU", { minimumFractionDigits: 0, maximumFractionDigits: 2 })} TJS`;
  }

>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
  function compareBooks(left, right) {
    return (
      collator.compare(subjectOf(left), subjectOf(right)) ||
      (left.number ?? Infinity) - (right.number ?? Infinity) ||
      collator.compare(left.title, right.title)
    );
  }

  function matches(book, query) {
<<<<<<< HEAD
=======
    if (state.access === "free" && priceOf(book) > 0) return false;
    if (state.access === "paid" && priceOf(book) === 0) return false;
    if (state.access === "purchased" && !isPurchased(book)) return false;
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
    if (state.view === "downloaded" && !book.downloaded) return false;
    if (state.view === "favorites" && !state.favorites.has(book.id)) return false;
    if (state.subject && subjectOf(book) !== state.subject) return false;
    if (state.category && categoryOf(book) !== state.category) return false;
    if (state.extension && extensionOf(book) !== state.extension) return false;
    if (!query) return true;
    return [book.title, book.author, subjectOf(book), categoryOf(book), book.description, extensionOf(book), book.year]
      .some((field) => fold(field).includes(query));
  }

  function uniqueSorted(values) {
    return [...new Set(values.filter(Boolean))].sort(collator.compare);
  }

  function fillSelect(select, current, allLabel, values) {
    const options = [new Option(allLabel, ""), ...values.map((name) => new Option(name, name))];
    select.replaceChildren(...options);
    select.value = values.includes(current) ? current : "";
    return select.value;
  }

  function renderFilters() {
    const subjects = uniqueSorted([
      ...DEFAULT_SUBJECTS,
      ...state.customSubjects,
      ...state.books.map(subjectOf),
    ]);
    const categories = uniqueSorted([
      ...DEFAULT_CATEGORIES,
      ...state.customCategories,
      ...state.books.map(categoryOf),
    ]);
<<<<<<< HEAD
    state.subject = fillSelect(ui.subject, state.subject, "Р’СЃРµ РїСЂРµРґРјРµС‚С‹", subjects);
    state.category = fillSelect(ui.category, state.category, "Р’СЃРµ РєР°С‚РµРіРѕСЂРёРё", categories);
    const formats = ["", ...EXTENSIONS];
    ui.extension.replaceChildren(
      new Option("Р’СЃРµ С„РѕСЂРјР°С‚С‹", ""),
=======
    state.subject = fillSelect(ui.subject, state.subject, "Все предметы", subjects);
    state.category = fillSelect(ui.category, state.category, "Все категории", categories);
    const formats = ["", ...EXTENSIONS];
    ui.extension.replaceChildren(
      new Option("Все форматы", ""),
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
      ...EXTENSIONS.map((ext) => new Option(FORMAT_LABEL[ext], ext)),
    );
    ui.extension.value = formats.includes(state.extension) ? state.extension : "";
    state.extension = ui.extension.value;
    ui.subjectList.replaceChildren(...subjects.map((name) => new Option(name)));
    ui.categoryList.replaceChildren(...categories.map((name) => new Option(name)));
  }

  function setBooks(books) {
<<<<<<< HEAD
    if (!Array.isArray(books)) {
      showBanner("РЎРµСЂРІРµСЂ РІРµСЂРЅСѓР» РЅРµРєРѕСЂСЂРµРєС‚РЅС‹Р№ СЃРїРёСЃРѕРє РјР°С‚РµСЂРёР°Р»РѕРІ", true);
      return;
    }
    books = books.filter((book) => book && typeof book.id === "string" && book.id && typeof book.title === "string" && book.title.trim());
    const known = new Set(state.books.map((book) => book.id));
    const added = books.filter((book) => !known.has(book.id));
    state.books = [...books].sort(compareBooks);
    if (state.loaded && added.length === 1) showBanner(`РќРѕРІС‹Р№ РјР°С‚РµСЂРёР°Р»: ${added[0].title}`);
    else if (state.loaded && added.length > 1) showBanner(`Р”РѕР±Р°РІР»РµРЅРѕ РЅРѕРІС‹С… РјР°С‚РµСЂРёР°Р»РѕРІ: ${added.length}`);
=======
    const known = new Set(state.books.map((book) => book.id));
    const added = books.filter((book) => !book.bundled && !known.has(book.id));
    state.books = [...books].sort(compareBooks);
    if (state.loaded && added.length === 1) showBanner(`Новый материал: ${added[0].title}`);
    else if (state.loaded && added.length > 1) showBanner(`Добавлено новых материалов: ${added.length}`);
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
    state.loaded = true;
    renderFilters();
    render();
  }

  function button(label, className, handler) {
    const element = createElement("button", `button ${className}`.trim(), label);
    element.type = "button";
    element.addEventListener("click", handler);
    return element;
  }

  function sizeLabel(bytes) {
    const value = Number(bytes) || 0;
<<<<<<< HEAD
    if (value < 1024 * 1024) return `${Math.max(1, Math.round(value / 1024))} РљР‘`;
    return `${(value / 1024 / 1024).toLocaleString("ru-RU", { maximumFractionDigits: 1 })} РњР‘`;
=======
    if (value < 1024 * 1024) return `${Math.max(1, Math.round(value / 1024))} КБ`;
    return `${(value / 1024 / 1024).toLocaleString("ru-RU", { maximumFractionDigits: 1 })} МБ`;
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
  }

  function bytesOf(payload) {
    if (payload instanceof ArrayBuffer) return new Uint8Array(payload);
    if (ArrayBuffer.isView(payload)) return new Uint8Array(payload.buffer, payload.byteOffset, payload.byteLength);
    return new Uint8Array(payload);
  }

  function createCard(book) {
    const card = createElement("article", "card");
    const ext = extensionOf(book);
<<<<<<< HEAD
    const cover = createElement("div", "cover");
    cover.dataset.ext = ext;
    if (typeof book.cover === "string" && /^data:image\/(?:jpeg|png|webp);base64,/i.test(book.cover)) {
=======
    const price = priceOf(book);
    const purchased = isPurchased(book);
    const cover = createElement("div", "cover");
    cover.dataset.ext = ext;
    if (typeof book.cover === "string" && book.cover.startsWith("data:image/")) {
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
      const image = document.createElement("img");
      image.alt = "";
      image.src = book.cover;
      cover.append(image);
    } else {
      cover.textContent = FORMAT_LABEL[ext] || ext.toUpperCase();
    }

    const heading = createElement("div", "card__heading");
    const title = createElement("h3", "card__title", book.title);
    title.title = book.title;
    heading.append(title);
    if (book.author) heading.append(createElement("p", "card__author", book.author));
    const head = createElement("div", "card__head");
    head.append(cover, heading);

    const meta = createElement("div", "card__meta");
    meta.append(createElement("span", "badge badge--format", FORMAT_LABEL[ext] || ext.toUpperCase()));
    meta.append(createElement("span", "badge", subjectOf(book)));
    meta.append(createElement("span", "badge", categoryOf(book)));
<<<<<<< HEAD
    if (book.addedAt && Date.now() / 1000 - book.addedAt < NEW_BOOK_SECONDS) {
      meta.append(createElement("span", "badge badge--new", "РќРѕРІРѕРµ"));
    }
    if (book.downloaded) meta.append(createElement("span", "badge badge--saved", "РќР° СѓСЃС‚СЂРѕР№СЃС‚РІРµ"));
=======
    if (purchased) meta.append(createElement("span", "badge badge--owned", "Куплено"));
    else if (price > 0) meta.append(createElement("span", "badge badge--paid", `Платно · ${money(price)}`));
    else meta.append(createElement("span", "badge badge--free", "Бесплатно"));
    if (book.addedAt && Date.now() / 1000 - book.addedAt < NEW_BOOK_SECONDS) {
      meta.append(createElement("span", "badge badge--new", "Новое"));
    }
    if (book.downloaded) meta.append(createElement("span", "badge badge--saved", "На устройстве"));
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
    if (book.year) meta.append(createElement("span", "badge", String(book.year)));
    meta.append(createElement("span", "badge", sizeLabel(book.size)));

    const active = state.favorites.has(book.id);
<<<<<<< HEAD
    const favorite = button(active ? "в…" : "в†", "favorite", () => toggleFavorite(book));
    favorite.dataset.favorite = book.id;
    favorite.setAttribute("aria-pressed", String(active));
    favorite.setAttribute("aria-label", `РР·Р±СЂР°РЅРЅРѕРµ: ${book.title}`);

    const percent = state.downloads.get(book.id);
    let label = "РЎРєР°С‡Р°С‚СЊ";
    if (percent !== undefined) label = `РЎРєР°С‡РёРІР°РµРј ${percent}%`;
    else if (book.downloaded && (ext === "pdf" || ext === "txt")) label = "Р§РёС‚Р°С‚СЊ";
    else if (VIDEOS.has(ext)) label = "РЎРјРѕС‚СЂРµС‚СЊ РІРёРґРµРѕ";
    else if (book.downloaded && ARCHIVES.has(ext)) label = "РђСЂС…РёРІ";
    else if (book.downloaded) label = "Р’ Р·Р°РіСЂСѓР·РєРё";
=======
    const favorite = button(active ? "★" : "☆", "favorite", () => toggleFavorite(book));
    favorite.dataset.favorite = book.id;
    favorite.setAttribute("aria-pressed", String(active));
    favorite.setAttribute("aria-label", `Избранное: ${book.title}`);

    const percent = state.downloads.get(book.id);
    let label = "Скачать";
    if (!canAccess(book)) label = `Купить · ${money(price)}`;
    else if (percent !== undefined) label = `Скачиваем ${percent}%`;
    else if (book.downloaded && (ext === "pdf" || ext === "txt")) label = "Читать";
    else if (book.downloaded && ARCHIVES.has(ext)) label = "Архив";
    else if (book.downloaded) label = "В загрузки";
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
    const main = button(label, "button--primary", () => openMaterial(book));
    main.disabled = percent !== undefined;
    main.dataset.main = book.id;

    const actions = createElement("div", "card__actions");
    actions.append(favorite, main);
    const footer = createElement("div", "card__footer");
    if (percent !== undefined) {
      const bar = createElement("progress");
      bar.max = 100;
      bar.value = percent;
      bar.dataset.progress = book.id;
      footer.append(bar);
    }
    footer.append(actions);
<<<<<<< HEAD
    if (VIDEOS.has(ext)) {
      footer.append(button("РЎРєР°С‡Р°С‚СЊ РІРёРґРµРѕ", "card__extra", async () => {
        try {
          const saved = await downloadBook(book);
          await exportFile(saved);
        } catch { /* downloadBook already shows the error */ }
      }));
    }
    if (book.downloaded) {
      footer.append(button("РЈРґР°Р»РёС‚СЊ СЃ СѓСЃС‚СЂРѕР№СЃС‚РІР°", "card__extra", () => removeDownload(book)));
    }
    if (state.password !== null) {
      const remove = button("РЈРґР°Р»РёС‚СЊ Сѓ РІСЃРµС…", "button--danger card__extra", () => askDelete(book));
=======
    if (book.downloaded && !book.bundled) {
      footer.append(button("Удалить с устройства", "card__extra", () => removeDownload(book)));
    }
    if (state.password !== null && !book.bundled) {
      const remove = button("Удалить у всех", "button--danger card__extra", () => askDelete(book));
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
      remove.disabled = state.adminBusy;
      footer.append(remove);
    }
    card.append(head, meta);
    if (book.description) {
      const description = createElement("p", "card__desc", book.description);
      card.append(description);
    }
    card.append(footer);
    return card;
  }

  function render() {
    const query = fold(ui.search.value);
    const visible = state.books.filter((book) => matches(book, query));
    const shelves = new Map();
    for (const book of visible) {
      const name = subjectOf(book);
      if (!shelves.has(name)) shelves.set(name, []);
      shelves.get(name).push(book);
    }
    ui.library.replaceChildren(...[...shelves].map(([name, books]) => {
      const section = createElement("section", "shelf");
      const grid = createElement("div", "grid");
      grid.append(...books.map(createCard));
      section.append(createElement("h2", "shelf__title", name), grid);
      return section;
    }));
<<<<<<< HEAD
    ui.count.textContent = `РњР°С‚РµСЂРёР°Р»РѕРІ: ${visible.length}`;
    ui.empty.hidden = visible.length > 0;
    ui.emptyText.textContent = state.view === "downloaded"
      ? "Р—РґРµСЃСЊ РїРѕСЏРІСЏС‚СЃСЏ СЃРєР°С‡Р°РЅРЅС‹Рµ РјР°С‚РµСЂРёР°Р»С‹."
      : state.view === "favorites" ? "РћС‚РјРµС‚СЊС‚Рµ РјР°С‚РµСЂРёР°Р» Р·РІС‘Р·РґРѕС‡РєРѕР№, Рё РѕРЅ РїРѕСЏРІРёС‚СЃСЏ Р·РґРµСЃСЊ."
        : "РќРёС‡РµРіРѕ РЅРµ РЅР°Р№РґРµРЅРѕ.";
  }

  function updateUploadProgress(payload = {}) {
    if (!state.adminBusy || !Number.isFinite(payload.percent)) return;
    const percent = Math.max(0, Math.min(100, Math.round(payload.percent)));
    const sent = sizeLabel(payload.received);
    const total = sizeLabel(payload.total);
    formStatus(`Р—Р°РіСЂСѓР·РєР° РІ GitHub: ${percent}% В· ${sent} РёР· ${total}`);
  }

  function updateProgress(payload = {}) {
    const { bookId, received, total } = payload;
    if (typeof bookId !== "string" || !state.downloads.has(bookId) || !Number.isFinite(received) || !Number.isFinite(total) || total <= 0) return;
    const percent = Math.max(0, Math.min(100, Math.floor((received * 100) / total)));
=======
    ui.count.textContent = `Материалов: ${visible.length}`;
    ui.empty.hidden = visible.length > 0;
    ui.emptyText.textContent = state.access === "purchased"
      ? "Купленные материалы появятся здесь."
      : state.view === "downloaded" ? "Здесь появятся скачанные материалы."
        : state.view === "favorites" ? "Отметьте материал звёздочкой, и он появится здесь."
          : "Ничего не найдено.";
  }

  function updateProgress({ bookId, received, total }) {
    if (!state.downloads.has(bookId)) return;
    const percent = Math.min(100, Math.floor((received * 100) / total));
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
    state.downloads.set(bookId, percent);
    const selector = CSS.escape(bookId);
    const bar = document.querySelector(`[data-progress="${selector}"]`);
    const main = document.querySelector(`[data-main="${selector}"]`);
    if (bar) bar.value = percent;
<<<<<<< HEAD
    if (main) main.textContent = `РЎРєР°С‡РёРІР°РµРј ${percent}%`;
  }

  async function downloadBook(book) {
    if (book.downloaded) return book;
=======
    if (main) main.textContent = `Скачиваем ${percent}%`;
  }

  async function downloadBook(book) {
    if (book.downloaded || book.bundled) return book;
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
    state.downloads.set(book.id, 0);
    render();
    try {
      await invoke("download_book", { bookId: book.id });
      state.downloads.delete(book.id);
      setBooks(await invoke("get_library"));
<<<<<<< HEAD
      showBanner(`РЎРєР°С‡Р°РЅРѕ: ${book.title}`);
=======
      showBanner(`Скачано: ${book.title}`);
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
      return state.books.find((item) => item.id === book.id) || book;
    } catch (error) {
      state.downloads.delete(book.id);
      render();
      showBanner(errorText(error), true);
      throw error;
    }
  }

  async function openMaterial(book) {
<<<<<<< HEAD
    if (VIDEOS.has(extensionOf(book))) {
      openVideo(book);
      return;
    }
    let current = book;
    if (!current.downloaded) {
=======
    if (!canAccess(book)) {
      openPay(book);
      return;
    }
    let current = book;
    if (!current.downloaded && !current.bundled) {
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
      try {
        current = await downloadBook(book);
      } catch {
        return;
      }
    }
    const ext = extensionOf(current);
    if (ext === "pdf") {
      window.AqlReader.open(current, () => invoke("read_book", { bookId: current.id }));
    } else if (ext === "txt") {
      await openText(current);
    } else if (ARCHIVES.has(ext)) {
      await openArchive(current);
    } else {
      await exportFile(current);
    }
  }

<<<<<<< HEAD
  function publicRawUrl(path) {
    const encoded = String(path || "").split("/").map(encodeURIComponent).join("/");
    return `https://raw.githubusercontent.com/akobirovdamir0610-collab/aqlplus-v2/main/${encoded}`;
  }

  function openVideo(book) {
    ui.videoTitle.textContent = book.title;
    ui.videoStatus.textContent = "Р—Р°РіСЂСѓР·РєР° РїРѕС‚РѕРєР° РІРёРґРµРѕвЂ¦";
    ui.videoPlayer.onerror = () => { ui.videoStatus.textContent = "РќРµ СѓРґР°Р»РѕСЃСЊ РІРѕСЃРїСЂРѕРёР·РІРµСЃС‚Рё РІРёРґРµРѕ. РџСЂРѕРІРµСЂСЊС‚Рµ РёРЅС‚РµСЂРЅРµС‚ РёР»Рё СЃРєР°С‡Р°Р№С‚Рµ С„Р°Р№Р» РЅР° СѓСЃС‚СЂРѕР№СЃС‚РІРѕ."; };
    ui.videoPlayer.onloadedmetadata = () => { ui.videoStatus.textContent = "Р’РёРґРµРѕСѓСЂРѕРє РіРѕС‚РѕРІ Рє РїСЂРѕСЃРјРѕС‚СЂСѓ"; };
    ui.videoPlayer.pause();
    ui.videoPlayer.removeAttribute("src");
    ui.videoPlayer.src = book.downloadUrl || publicRawUrl(book.path);
    ui.videoPlayer.load();
    ui.videoDialog.showModal();
  }

  async function openText(book) {
    ui.textTitle.textContent = book.title;
    ui.textBody.textContent = "РћС‚РєСЂС‹РІР°РµРј С‚РµРєСЃС‚вЂ¦";
=======
  async function openText(book) {
    ui.textTitle.textContent = book.title;
    ui.textBody.textContent = "Открываем текст…";
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
    ui.textDialog.showModal();
    try {
      const payload = await invoke("read_book", { bookId: book.id });
      ui.textBody.textContent = new TextDecoder("utf-8").decode(bytesOf(payload));
    } catch (error) {
      ui.textBody.textContent = errorText(error);
    }
  }

  async function exportFile(book) {
    try {
      const path = await invoke("export_book", { bookId: book.id });
<<<<<<< HEAD
      showBanner(`Р¤Р°Р№Р» СЃРѕС…СЂР°РЅС‘РЅ: ${path}`);
=======
      showBanner(`Файл сохранён: ${path}`);
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
    } catch (error) {
      showBanner(errorText(error), true);
    }
  }

  async function openArchive(book) {
    state.pendingArchive = book;
    ui.archiveTitle.textContent = fileName(book);
<<<<<<< HEAD
    ui.archiveHint.textContent = "Р§РёС‚Р°РµРј Р°СЂС…РёРІвЂ¦";
=======
    ui.archiveHint.textContent = "Читаем архив…";
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
    ui.archiveList.replaceChildren();
    ui.archiveExtract.hidden = false;
    ui.archiveDialog.showModal();
    try {
      showArchive(await invoke("inspect_archive", { bookId: book.id }), false);
    } catch (error) {
      ui.archiveHint.textContent = errorText(error);
    }
  }

  function fileName(book) {
    return String(book.path || book.title).split("/").pop();
  }

  function showArchive(view, extracted) {
    ui.archiveHint.textContent = view?.hint || "";
    ui.archiveExtract.hidden = !view?.supported;
    const entries = Array.isArray(view?.entries) ? view.entries : [];
    ui.archiveList.replaceChildren(...entries.map((entry) => {
      const item = createElement("li", "archive-list__item");
<<<<<<< HEAD
      item.append(createElement("span", "", `${entry.name} В· ${sizeLabel(entry.size)}`));
      if (extracted && view.supported) {
        item.append(button("РЎРєР°С‡Р°С‚СЊ", "", () => exportEntry(entry.name)));
=======
      item.append(createElement("span", "", `${entry.name} · ${sizeLabel(entry.size)}`));
      if (extracted && view.supported) {
        item.append(button("Скачать", "", () => exportEntry(entry.name)));
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
      }
      return item;
    }));
  }

  async function extractPending() {
    const book = state.pendingArchive;
    if (!book) return;
    ui.archiveExtract.disabled = true;
<<<<<<< HEAD
    ui.archiveHint.textContent = "Р Р°СЃРїР°РєРѕРІС‹РІР°РµРјвЂ¦";
=======
    ui.archiveHint.textContent = "Распаковываем…";
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
    try {
      showArchive(await invoke("extract_archive", { bookId: book.id }), true);
    } catch (error) {
      ui.archiveHint.textContent = errorText(error);
    } finally {
      ui.archiveExtract.disabled = false;
    }
  }

  async function exportEntry(name) {
    const book = state.pendingArchive;
    if (!book) return;
    try {
      const path = await invoke("export_archive_entry", { bookId: book.id, entryName: name });
<<<<<<< HEAD
      showBanner(`Р¤Р°Р№Р» СЃРѕС…СЂР°РЅС‘РЅ: ${path}`);
=======
      showBanner(`Файл сохранён: ${path}`);
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
    } catch (error) {
      showBanner(errorText(error), true);
    }
  }

  async function removeDownload(book) {
    try {
      await invoke("remove_download", { bookId: book.id });
      setBooks(await invoke("get_library"));
<<<<<<< HEAD
      showBanner("РњР°С‚РµСЂРёР°Р» СѓРґР°Р»С‘РЅ СЃ СѓСЃС‚СЂРѕР№СЃС‚РІР°. Р•РіРѕ РјРѕР¶РЅРѕ СЃРєР°С‡Р°С‚СЊ СЃРЅРѕРІР°");
=======
      showBanner("Материал удалён с устройства. Его можно скачать снова");
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
    } catch (error) {
      showBanner(errorText(error), true);
    }
  }

<<<<<<< HEAD
=======
  function renderPayMethods() {
    const methods = window.AqlPayment?.methods || [];
    ui.payMethods.replaceChildren(...methods.map((method, index) => {
      const label = createElement("label", "pay-option");
      const input = document.createElement("input");
      input.type = "radio";
      input.name = "pay-method";
      input.value = method.id;
      input.checked = index === 0;
      const text = createElement("span", "pay-option__text");
      text.append(createElement("strong", "", method.title));
      text.append(createElement("small", "", method.subtitle));
      label.append(input, text);
      return label;
    }));
  }

  function payStatus(text, isError = false) {
    ui.payStatus.textContent = text;
    ui.payStatus.classList.toggle("form__error", isError);
    ui.payStatus.hidden = false;
  }

  function openPay(book) {
    state.pendingPay = book;
    ui.paySummary.textContent = `${book.title} · ${money(priceOf(book))}`;
    ui.payStatus.hidden = true;
    const first = ui.payMethods.querySelector("input");
    if (first) first.checked = true;
    ui.payDialog.showModal();
  }

  async function submitPay(event) {
    event.preventDefault();
    const book = state.pendingPay;
    const methodId = new FormData(ui.payForm).get("pay-method");
    if (!book || !methodId || !window.AqlPayment) return;
    ui.paySubmit.disabled = true;
    ui.payCancel.disabled = true;
    try {
      payStatus("Создаём платёж…");
      const created = await window.AqlPayment.createPayment({
        methodId: String(methodId),
        bookId: book.id,
        title: book.title,
        amount: priceOf(book),
        currency: window.AqlPayment.currency || "TJS",
      });
      payStatus("Проверяем статус оплаты…");
      let status = created;
      for (let attempt = 0; attempt < 8 && status.status === "pending"; attempt += 1) {
        await delay(400);
        status = await window.AqlPayment.checkPaymentStatus(created.paymentId);
      }
      if (status.status !== "succeeded") throw new Error("Оплата не подтверждена");
      state.purchases.set(book.id, {
        paymentId: status.paymentId,
        methodId: String(methodId),
        amount: priceOf(book),
        currency: "TJS",
        paidAt: new Date().toISOString(),
      });
      savePurchases();
      ui.payDialog.close();
      render();
      showBanner(`Куплено: ${book.title}`);
    } catch (error) {
      payStatus(errorText(error), true);
    } finally {
      ui.paySubmit.disabled = false;
      ui.payCancel.disabled = false;
    }
  }

>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
  async function sync(force) {
    if (force) {
      ui.refresh.disabled = true;
      ui.refresh.classList.add("is-busy");
    }
    const before = state.books;
    try {
      await invoke("sync_library", { force });
<<<<<<< HEAD
      if (force && state.books === before) showBanner("РќРѕРІС‹С… РјР°С‚РµСЂРёР°Р»РѕРІ РїРѕРєР° РЅРµС‚");
=======
      if (force && state.books === before) showBanner("Новых материалов пока нет");
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
    } catch (error) {
      if (force) showBanner(errorText(error), true);
    } finally {
      if (force) {
        ui.refresh.disabled = false;
        ui.refresh.classList.remove("is-busy");
      }
    }
  }

<<<<<<< HEAD
  function showSyncStatus(payload = {}) {
    const ok = payload?.ok === true;
    const message = typeof payload?.message === "string" ? payload.message : "";
    const time = new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
    ui.syncStatus.textContent = ok ? `РћР±РЅРѕРІР»РµРЅРѕ РІ ${time}` : "РџРѕРєР°Р·Р°РЅС‹ СЃРѕС…СЂР°РЅС‘РЅРЅС‹Рµ РјР°С‚РµСЂРёР°Р»С‹";
=======
  function showSyncStatus({ ok, message }) {
    const time = new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
    ui.syncStatus.textContent = ok ? `Обновлено в ${time}` : "Показаны сохранённые материалы";
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
    ui.syncStatus.title = message;
  }

  function setAdmin(password) {
    state.password = password;
    ui.adminPanel.hidden = password === null;
    ui.adminButton.hidden = password !== null;
    ui.bookForm.reset();
<<<<<<< HEAD
    state.uploadFilePath = "";
    state.uploadFileName = "";
    ui.uploadFileName.textContent = "Р¤Р°Р№Р» РЅРµ РІС‹Р±СЂР°РЅ";
=======
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
    ui.formStatus.hidden = true;
    render();
  }

  async function submitLogin(event) {
    event.preventDefault();
    const password = ui.loginPassword.value;
    ui.loginSubmit.disabled = true;
    ui.loginError.hidden = true;
    try {
      await invoke("verify_admin_access", { password });
      if (!ui.loginDialog.open) return;
      ui.loginDialog.close();
      ui.loginForm.reset();
      setAdmin(password);
      ui.adminPanel.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (error) {
      ui.loginError.textContent = errorText(error);
      ui.loginError.hidden = false;
    } finally {
      ui.loginSubmit.disabled = false;
    }
  }

<<<<<<< HEAD
=======
  function readBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result).split(",")[1] || "");
      reader.onerror = () => reject(new Error("Не удалось прочитать файл"));
      reader.readAsDataURL(file);
    });
  }
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988

  function readDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ""));
<<<<<<< HEAD
      reader.onerror = () => reject(new Error("РќРµ СѓРґР°Р»РѕСЃСЊ РїСЂРѕС‡РёС‚Р°С‚СЊ РѕР±Р»РѕР¶РєСѓ"));
=======
      reader.onerror = () => reject(new Error("Не удалось прочитать обложку"));
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
      reader.readAsDataURL(file);
    });
  }

  function formStatus(text, isError = false) {
    ui.formStatus.textContent = text;
    ui.formStatus.classList.toggle("form__error", isError);
    ui.formStatus.hidden = false;
  }

  function setAdminBusy(busy) {
    state.adminBusy = busy;
    ui.publishButton.disabled = busy;
    ui.adminExit.disabled = busy;
    render();
  }

<<<<<<< HEAD
  function fileExtension(fileName) {
    const name = String(fileName || "").toLowerCase();
=======
  function fileExtension(file) {
    const name = file.name.toLowerCase();
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
    const ext = name.includes(".") ? name.split(".").pop() : "";
    return EXTENSIONS.includes(ext) ? ext : "";
  }

<<<<<<< HEAD
  async function chooseUploadFile() {
    const dialog = window.__TAURI__?.dialog;
    if (!dialog?.open) {
      formStatus("РЎРёСЃС‚РµРјРЅС‹Р№ РІС‹Р±РѕСЂ С„Р°Р№Р»Р° РЅРµРґРѕСЃС‚СѓРїРµРЅ. РџРµСЂРµР·Р°РїСѓСЃС‚РёС‚Рµ РїСЂРёР»РѕР¶РµРЅРёРµ AqlPlus", true);
      return;
    }
    const extensions = EXTENSIONS;
    let selected;
    try {
      selected = await dialog.open({
        multiple: false,
        directory: false,
        title: "Р’С‹Р±РµСЂРёС‚Рµ СѓС‡РµР±РЅС‹Р№ РјР°С‚РµСЂРёР°Р»",
        filters: [{ name: "РЈС‡РµР±РЅС‹Рµ РјР°С‚РµСЂРёР°Р»С‹", extensions }],
      });
    } catch (error) {
      formStatus(`РќРµ СѓРґР°Р»РѕСЃСЊ РѕС‚РєСЂС‹С‚СЊ РІС‹Р±РѕСЂ С„Р°Р№Р»Р°: ${errorText(error)}`, true);
      return;
    }
    if (typeof selected !== "string" || !selected) return;
    state.uploadFilePath = selected;
    state.uploadFileName = selected.split(/[\\/]/).pop() || selected;
    ui.uploadFileName.textContent = state.uploadFileName;
    const ext = fileExtension(state.uploadFileName);
    if (!ext) formStatus("Р¤РѕСЂРјР°С‚ С„Р°Р№Р»Р° РЅРµ РїРѕРґРґРµСЂР¶РёРІР°РµС‚СЃСЏ", true);
    else formStatus(`Р’С‹Р±СЂР°РЅ С„Р°Р№Р»: ${state.uploadFileName}`);
  }

=======
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
  async function publishBook(event) {
    event.preventDefault();
    if (state.adminBusy) return;
    const fields = ui.bookForm.elements;
<<<<<<< HEAD
    const extension = fileExtension(state.uploadFileName);
    if (!state.uploadFilePath || !extension) {
      formStatus("РЎРЅР°С‡Р°Р»Р° РІС‹Р±РµСЂРёС‚Рµ С„Р°Р№Р» РїРѕРґРґРµСЂР¶РёРІР°РµРјРѕРіРѕ С„РѕСЂРјР°С‚Р°", true);
=======
    const file = fields.namedItem("file").files[0];
    const extension = file ? fileExtension(file) : "";
    if (!file || !extension || file.size > 25 * 1024 * 1024) {
      formStatus("Выберите файл поддерживаемого формата размером до 25 МБ", true);
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
      return;
    }
    const text = (name) => fields.namedItem(name).value.trim();
    const numberOrNull = (name) => (text(name) === "" ? null : Number(text(name)));
<<<<<<< HEAD
    const coverFile = fields.namedItem("cover").files[0];
    if (coverFile && coverFile.size > 180 * 1024) {
      formStatus("РћР±Р»РѕР¶РєР° Р±РѕР»СЊС€Рµ 180 РљР‘", true);
=======
    const price = text("price") === "" ? 0 : Number(text("price"));
    if (!Number.isFinite(price) || price < 0) {
      formStatus("Укажите цену в TJS. Ноль — бесплатный материал", true);
      return;
    }
    const coverFile = fields.namedItem("cover").files[0];
    if (coverFile && coverFile.size > 180 * 1024) {
      formStatus("Обложка больше 180 КБ", true);
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
      return;
    }
    const token = text("token");
    setAdminBusy(true);
<<<<<<< HEAD
    formStatus("РџСЂРѕРІРµСЂСЏРµРј С„Р°Р№Р» Рё РѕС‚РїСЂР°РІР»СЏРµРј РµРіРѕ РІ GitHub. Р‘РѕР»СЊС€РёРµ С„Р°Р№Р»С‹ РїРµСЂРµРґР°СЋС‚СЃСЏ РїРѕС‚РѕРєРѕРј Р±РµР· Base64вЂ¦");
    try {
      const draft = {
        title: text("title"), author: text("author"), subject: text("subject"),
        category: text("category"), description: text("description"), extension,
        number: numberOrNull("number"), year: numberOrNull("year"),
        cover: coverFile ? await readDataUrl(coverFile) : "",
        filePath: state.uploadFilePath,
=======
    formStatus("Загружаем файл и обновляем catalog.json…");
    try {
      const draft = {
        title: text("title"),
        author: text("author"),
        subject: text("subject"),
        category: text("category"),
        description: text("description"),
        price,
        extension,
        number: numberOrNull("number"),
        year: numberOrNull("year"),
        cover: coverFile ? await readDataUrl(coverFile) : "",
        content: await readBase64(file),
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
      };
      await invoke("publish_book", { password: state.password, token, draft });
      if (draft.subject) rememberTerm("subject", draft.subject);
      if (draft.category) rememberTerm("category", draft.category);
      ui.bookForm.reset();
<<<<<<< HEAD
      state.uploadFilePath = "";
      state.uploadFileName = "";
      ui.uploadFileName.textContent = "Р¤Р°Р№Р» РЅРµ РІС‹Р±СЂР°РЅ";
      fields.namedItem("token").value = token;
      setBooks(await invoke("get_library"));
      formStatus("РњР°С‚РµСЂРёР°Р» РѕРїСѓР±Р»РёРєРѕРІР°РЅ. РћРЅ РїРѕСЏРІРёС‚СЃСЏ РІ Р±РёР±Р»РёРѕС‚РµРєРµ РїРѕСЃР»Рµ РѕР±РЅРѕРІР»РµРЅРёСЏ РєР°С‚Р°Р»РѕРіР°.");
=======
      fields.namedItem("token").value = token;
      setBooks(await invoke("get_library"));
      formStatus("Материал опубликован. У студентов он появится через несколько минут.");
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
    } catch (error) {
      formStatus(errorText(error), true);
    } finally {
      setAdminBusy(false);
    }
  }

  function askDelete(book) {
    if (!ui.bookForm.elements.namedItem("token").value.trim()) {
<<<<<<< HEAD
      showBanner("РЎРЅР°С‡Р°Р»Р° РІРІРµРґРёС‚Рµ С‚РѕРєРµРЅ GitHub РІ РїР°РЅРµР»Рё Р°РґРјРёРЅРёСЃС‚СЂР°С‚РѕСЂР°", true);
=======
      showBanner("Сначала введите токен GitHub в панели администратора", true);
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
      ui.bookForm.elements.namedItem("token").focus();
      return;
    }
    state.pendingDelete = book;
<<<<<<< HEAD
    ui.confirmText.textContent = `В«${book.title}В» Р±СѓРґРµС‚ СѓРґР°Р»С‘РЅ РёР· СЂРµРїРѕР·РёС‚РѕСЂРёСЏ Рё РёСЃС‡РµР·РЅРµС‚ Сѓ РІСЃРµС… СЃС‚СѓРґРµРЅС‚РѕРІ.`;
=======
    ui.confirmText.textContent = `«${book.title}» будет удалён из репозитория и исчезнет у всех студентов.`;
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
    ui.confirmDialog.showModal();
    ui.confirmCancel.focus();
  }

  async function confirmDelete() {
    const book = state.pendingDelete;
    if (!book || state.password === null || state.adminBusy) return;
    const token = ui.bookForm.elements.namedItem("token").value.trim();
    ui.confirmDialog.close();
    setAdminBusy(true);
<<<<<<< HEAD
    formStatus(`РЈРґР°Р»СЏРµРј В«${book.title}В»вЂ¦`);
    try {
      await invoke("delete_book", { password: state.password, token, bookId: book.id });
      setBooks(await invoke("get_library"));
      formStatus("РњР°С‚РµСЂРёР°Р» СѓРґР°Р»С‘РЅ, catalog.json РѕР±РЅРѕРІР»С‘РЅ.");
      showBanner("РњР°С‚РµСЂРёР°Р» СѓРґР°Р»С‘РЅ Сѓ РІСЃРµС… СЃС‚СѓРґРµРЅС‚РѕРІ");
=======
    formStatus(`Удаляем «${book.title}»…`);
    try {
      await invoke("delete_book", { password: state.password, token, bookId: book.id });
      setBooks(await invoke("get_library"));
      formStatus("Материал удалён, catalog.json обновлён.");
      showBanner("Материал удалён у всех студентов");
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
    } catch (error) {
      formStatus(errorText(error), true);
      showBanner(errorText(error), true);
    } finally {
      setAdminBusy(false);
    }
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
<<<<<<< HEAD
    try { localStorage.setItem(THEME_KEY, theme); } catch { /* РўРµРјР° РѕСЃС‚Р°РЅРµС‚СЃСЏ РґРѕ Р·Р°РєСЂС‹С‚РёСЏ РїСЂРёР»РѕР¶РµРЅРёСЏ. */ }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === "dark" ? "#0f172a" : "#dff1ff";
    ui.theme.textContent = theme === "dark" ? "РЎРІРµС‚Р»Р°СЏ" : "РўС‘РјРЅР°СЏ";
=======
    localStorage.setItem(THEME_KEY, theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === "dark" ? "#0f172a" : "#dff1ff";
    ui.theme.textContent = theme === "dark" ? "Светлая" : "Тёмная";
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
  }

  function collectElements() {
    const ids = {
      splash: "splash", splashStatus: "splash-status", syncStatus: "sync-status",
      refresh: "refresh-button", adminButton: "admin-button", theme: "theme-button",
      search: "search-input", subject: "subject-select", category: "category-select",
      extension: "extension-select", subjectList: "subject-list", categoryList: "category-list",
      subjectAdd: "subject-add", categoryAdd: "category-add",
      subjectAddButton: "subject-add-button", categoryAddButton: "category-add-button",
      adminPanel: "admin-panel", adminExit: "admin-exit", bookForm: "book-form",
      formStatus: "form-status", publishButton: "publish-button",
<<<<<<< HEAD
      chooseUploadFile: "choose-upload-file", uploadFileName: "upload-file-name",
      videoDialog: "video-dialog", videoTitle: "video-title", videoPlayer: "video-player", videoStatus: "video-status", videoClose: "video-close",
=======
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
      formAddSubject: "form-add-subject", formAddCategory: "form-add-category",
      count: "result-count", library: "library", empty: "empty-state", emptyText: "empty-text",
      resetFilters: "reset-filters", banner: "banner", bannerText: "banner-text",
      bannerClose: "banner-close", loginDialog: "login-dialog", loginForm: "login-form",
      loginPassword: "login-password", loginError: "login-error", loginCancel: "login-cancel",
      loginSubmit: "login-submit", confirmDialog: "confirm-dialog", confirmText: "confirm-text",
      confirmCancel: "confirm-cancel", confirmAccept: "confirm-accept",
<<<<<<< HEAD
      archiveDialog: "archive-dialog", archiveTitle: "archive-title",
=======
      payDialog: "pay-dialog", payForm: "pay-form", paySummary: "pay-summary",
      payMethods: "pay-methods", payStatus: "pay-status", payCancel: "pay-cancel",
      paySubmit: "pay-submit", archiveDialog: "archive-dialog", archiveTitle: "archive-title",
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
      archiveHint: "archive-hint", archiveList: "archive-list", archiveClose: "archive-close",
      archiveSave: "archive-save", archiveExtract: "archive-extract",
      textDialog: "text-dialog", textTitle: "text-title", textBody: "text-body", textClose: "text-close",
    };
    for (const [name, id] of Object.entries(ids)) ui[name] = byId(id);
    ui.viewChips = [...document.querySelectorAll("[data-view]")];
<<<<<<< HEAD
=======
    ui.accessChips = [...document.querySelectorAll("[data-access]")];
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
  }

  function selectView(view) {
    state.view = view;
    for (const chip of ui.viewChips) chip.setAttribute("aria-pressed", String(chip.dataset.view === view));
    render();
  }

<<<<<<< HEAD
=======
  function selectAccess(access) {
    state.access = access;
    for (const chip of ui.accessChips) chip.setAttribute("aria-pressed", String(chip.dataset.access === access));
    render();
  }

>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
  function bindEvents() {
    ui.search.addEventListener("input", render);
    ui.subject.addEventListener("change", () => {
      state.subject = ui.subject.value;
      render();
    });
    ui.category.addEventListener("change", () => {
      state.category = ui.category.value;
      render();
    });
    ui.extension.addEventListener("change", () => {
      state.extension = ui.extension.value;
      render();
    });
    for (const chip of ui.viewChips) chip.addEventListener("click", () => selectView(chip.dataset.view));
<<<<<<< HEAD
=======
    for (const chip of ui.accessChips) chip.addEventListener("click", () => selectAccess(chip.dataset.access));
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
    ui.resetFilters.addEventListener("click", () => {
      ui.search.value = "";
      state.subject = "";
      state.category = "";
      state.extension = "";
      renderFilters();
<<<<<<< HEAD
=======
      selectAccess("all");
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
      selectView("all");
    });
    ui.subjectAddButton.addEventListener("click", () => {
      rememberTerm("subject", ui.subjectAdd.value);
      ui.subjectAdd.value = "";
    });
    ui.categoryAddButton.addEventListener("click", () => {
      rememberTerm("category", ui.categoryAdd.value);
      ui.categoryAdd.value = "";
    });
    ui.refresh.addEventListener("click", () => sync(true));
    ui.theme.addEventListener("click", () => {
      applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
    });
    ui.bannerClose.addEventListener("click", hideBanner);
    ui.adminButton.addEventListener("click", () => {
      ui.loginForm.reset();
      ui.loginError.hidden = true;
      ui.loginDialog.showModal();
      ui.loginPassword.focus();
    });
    ui.loginForm.addEventListener("submit", submitLogin);
    ui.loginCancel.addEventListener("click", () => ui.loginDialog.close());
    ui.adminExit.addEventListener("click", () => setAdmin(null));
    ui.bookForm.addEventListener("submit", publishBook);
<<<<<<< HEAD
    ui.chooseUploadFile.addEventListener("click", chooseUploadFile);
    ui.videoClose.addEventListener("click", () => { ui.videoPlayer.pause(); ui.videoPlayer.removeAttribute("src"); ui.videoPlayer.load(); ui.videoDialog.close(); });
    ui.videoDialog.addEventListener("close", () => { ui.videoPlayer.pause(); ui.videoPlayer.removeAttribute("src"); ui.videoPlayer.load(); });
=======
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
    ui.formAddSubject.addEventListener("click", () => {
      rememberTerm("subject", ui.bookForm.elements.namedItem("subject").value);
    });
    ui.formAddCategory.addEventListener("click", () => {
      rememberTerm("category", ui.bookForm.elements.namedItem("category").value);
    });
    ui.confirmCancel.addEventListener("click", () => ui.confirmDialog.close());
    ui.confirmAccept.addEventListener("click", confirmDelete);
<<<<<<< HEAD
=======
    ui.payForm.addEventListener("submit", submitPay);
    ui.payCancel.addEventListener("click", () => ui.payDialog.close());
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
    ui.archiveClose.addEventListener("click", () => ui.archiveDialog.close());
    ui.archiveExtract.addEventListener("click", extractPending);
    ui.archiveSave.addEventListener("click", () => {
      if (state.pendingArchive) exportFile(state.pendingArchive);
    });
    ui.textClose.addEventListener("click", () => ui.textDialog.close());
    window.addEventListener("online", () => sync(false));
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") sync(false);
    });
  }

  function hideSplash() {
    ui.splash.classList.add("splash--done");
  }

  async function init() {
    collectElements();
    const failsafe = setTimeout(hideSplash, SPLASH_FAILSAFE_MS);
    try {
      loadFavorites();
<<<<<<< HEAD
      loadTaxonomy();
      applyTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
=======
      loadPurchases();
      loadTaxonomy();
      applyTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
      renderPayMethods();
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
      renderFilters();
      window.AqlReader.init();
      bindEvents();
      state.bridge = await waitForBridge();
<<<<<<< HEAD
      if (!state.bridge) throw new Error("РћС‚РєСЂРѕР№С‚Рµ РїСЂРѕРіСЂР°РјРјСѓ AqlPlus, Р° РЅРµ СЃС‚СЂР°РЅРёС†Сѓ РІ Р±СЂР°СѓР·РµСЂРµ");
      await state.bridge.listen("aqlplus://library", ({ payload }) => setBooks(payload));
      await state.bridge.listen("aqlplus://progress", ({ payload }) => updateProgress(payload));
      await state.bridge.listen("aqlplus://upload-progress", ({ payload }) => updateUploadProgress(payload));
=======
      if (!state.bridge) throw new Error("Откройте программу AqlPlus, а не страницу в браузере");
      await state.bridge.listen("aqlplus://library", ({ payload }) => setBooks(payload));
      await state.bridge.listen("aqlplus://progress", ({ payload }) => updateProgress(payload));
>>>>>>> 74121e805ba7fa0c85c54c9b40aa5a59effd0988
      await state.bridge.listen("aqlplus://sync", ({ payload }) => showSyncStatus(payload));
      setBooks(await invoke("get_library"));
      sync(false);
      await delay(500);
    } catch (error) {
      render();
      showBanner(errorText(error), true);
    } finally {
      clearTimeout(failsafe);
      hideSplash();
    }
  }

  document.addEventListener("DOMContentLoaded", init, { once: true });
})();
