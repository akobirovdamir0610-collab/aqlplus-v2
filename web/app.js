(() => {
  "use strict";
  const OWNER = "akobirovdamir0610-collab";
  const REPO = "aqlplus-v2";
  const BRANCH = "main";
  const CATALOG_URL = `https://raw.githubusercontent.com/${OWNER}/${REPO}/${BRANCH}/catalog.json`;
  const RAW_BASE = `https://raw.githubusercontent.com/${OWNER}/${REPO}/${BRANCH}/`;
  const VIDEO = new Set(["mp4","m4v","webm","mov","mkv","avi"]);
  const $ = (id) => document.getElementById(id);
  let books = [];
  const safe = (value) => String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const extension = (book) => String(book.extension || book.path?.split(".").pop() || "file").replace(/^\./,"").toLowerCase();
  function urlFor(book) {
    const external = String(book.downloadUrl || book.download_url || "");
    if (/^https:\/\/(github\.com|objects\.githubusercontent\.com|release-assets\.githubusercontent\.com)\//i.test(external)) return external;
    const path = String(book.path || "").replace(/^\/+/, "");
    if (!path.startsWith("books/") || path.split("/").some(p => !p || p === "." || p === ".." || p.includes("\\"))) return "";
    return RAW_BASE + path.split("/").map(encodeURIComponent).join("/");
  }
  function render() {
    const q = $("search").value.trim().toLocaleLowerCase("ru");
    const subject = $("subject").value;
    const format = $("format").value;
    const visible = books.filter(book => {
      const hay = [book.title,book.author,book.subject,book.category,book.description].join(" ").toLocaleLowerCase("ru");
      return (!q || hay.includes(q)) && (!subject || book.subject === subject) && (!format || extension(book) === format);
    });
    $("library").innerHTML = visible.map(book => {
      const ext = extension(book), url = urlFor(book);
      const title = safe(book.title || "Без названия");
      const meta = [book.author,book.subject,book.year].filter(Boolean).map(safe).join(" · ");
      const action = url ? `<a href="${safe(url)}" target="_blank" rel="noopener" download>Скачать</a>` : "";
      const open = url && ext === "pdf" ? `<a class="secondary" href="${safe(url)}" target="_blank" rel="noopener">Открыть PDF</a>` : "";
      const video = url && VIDEO.has(ext) ? `<video controls preload="none" src="${safe(url)}"></video>` : "";
      return `<article class="book"><span class="format">${safe(ext.toUpperCase())}</span><h2>${title}</h2><div class="meta">${meta || "Учебный материал"}</div>${video}<div class="actions">${open}${action}</div></article>`;
    }).join("");
    $("empty").hidden = visible.length !== 0;
    $("status").textContent = `Материалов: ${visible.length} из ${books.length}`;
  }
  function fillSelect(id, values, label) {
    const select = $(id), current = select.value;
    select.innerHTML = `<option value="">${label}</option>` + values.map(v => `<option value="${safe(v)}">${safe(v)}</option>`).join("");
    if (values.includes(current)) select.value = current;
  }
  async function init() {
    try {
      const response = await fetch(CATALOG_URL, {cache:"no-store"});
      if (!response.ok) throw new Error(`GitHub вернул HTTP ${response.status}`);
      const catalog = await response.json();
      books = Array.isArray(catalog.books) ? catalog.books : [];
      fillSelect("subject",[...new Set(books.map(b=>b.subject).filter(Boolean))].sort((a,b)=>a.localeCompare(b,"ru")),"Все предметы");
      fillSelect("format",[...new Set(books.map(extension))].sort(),"Все форматы");
      render();
    } catch(error) {
      $("status").textContent = "Не удалось загрузить каталог: " + error.message;
    }
  }
  $("search").addEventListener("input",render);
  $("subject").addEventListener("change",render);
  $("format").addEventListener("change",render);
  init();
})();
