(() => {
  "use strict";

  const PAGE_KEY = "aqlplus.page.";
  const ZOOM_STEPS = [0.75, 1, 1.25, 1.5, 2, 2.5];
  const asset = (path) => new URL(`vendor/pdfjs/${path}`, document.baseURI).href;

  const byId = (id) => document.getElementById(id);
  const session = { document: null, task: null, observer: null, zoom: 1, page: 1, bookId: "", ticket: 0 };
  let library = null;
  let ui = null;
  let scrollFrame = 0;

  async function loadLibrary() {
    if (!library) {
      library = await import(asset("pdf.min.js"));
      library.GlobalWorkerOptions.workerSrc = asset("pdf.worker.min.js");
    }
    return library;
  }

  function readPage(bookId) {
    try {
      return Number(localStorage.getItem(PAGE_KEY + bookId)) || 1;
    } catch {
      return 1;
    }
  }

  function savePage() {
    try {
      localStorage.setItem(PAGE_KEY + session.bookId, String(session.page));
    } catch {
      ui.page.title = "Страница не будет запомнена";
    }
  }

  function showPageNumber() {
    ui.page.textContent = session.document ? `${session.page} / ${session.document.numPages}` : "";
  }

  function release(holder) {
    holder.renderTask?.cancel();
    holder.renderTask = null;
    holder.replaceChildren();
  }

  async function render(holder) {
    if (holder.renderTask || holder.firstChild) return;
    const pdf = session.document;
    const ticket = session.ticket;
    const marker = { cancel() {} };
    holder.renderTask = marker;
    try {
      const page = await pdf.getPage(Number(holder.dataset.page));
      if (ticket !== session.ticket || holder.renderTask !== marker) return;
      const base = page.getViewport({ scale: 1 });
      const width = holder.clientWidth;
      holder.style.height = `${(width * base.height) / base.width}px`;
      // Ограничиваем плотность пикселей, чтобы не переполнить память телефона.
      const density = Math.min(window.devicePixelRatio || 1, 2);
      const viewport = page.getViewport({ scale: (width / base.width) * density });
      const canvas = document.createElement("canvas");
      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      holder.append(canvas);
      holder.renderTask = page.render({ canvas, viewport });
      await holder.renderTask.promise;
    } catch (error) {
      if (error?.name !== "RenderingCancelledException" && ticket === session.ticket) {
        holder.textContent = "Эту страницу не удалось показать";
      }
    }
  }

  async function layout() {
    const ticket = ++session.ticket;
    session.observer?.disconnect();
    for (const holder of ui.pages.children) holder.renderTask?.cancel?.();
    const first = await session.document.getPage(1);
    if (ticket !== session.ticket) return;
    const base = first.getViewport({ scale: 1 });
    const fit = Math.min(ui.pages.clientWidth - 32, 900);
    const width = Math.floor(fit * session.zoom);
    const holders = [];
    for (let number = 1; number <= session.document.numPages; number += 1) {
      const holder = document.createElement("div");
      holder.className = "page";
      holder.dataset.page = String(number);
      holder.style.width = `${width}px`;
      holder.style.height = `${(width * base.height) / base.width}px`;
      holders.push(holder);
    }
    ui.pages.replaceChildren(...holders);
    session.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) render(entry.target);
          else release(entry.target);
        }
      },
      { root: ui.pages, rootMargin: "800px 0px" },
    );
    const target = holders[Math.min(session.page, holders.length) - 1];
    ui.pages.scrollTop = target.offsetTop - ui.pages.offsetTop - 16;
    for (const holder of holders) session.observer.observe(holder);
    showPageNumber();
  }

  function trackPage() {
    scrollFrame = 0;
    if (!session.document) return;
    const middle = ui.pages.getBoundingClientRect().top + ui.pages.clientHeight / 2;
    for (const holder of ui.pages.children) {
      if (holder.getBoundingClientRect().bottom >= middle) {
        const number = Number(holder.dataset.page);
        if (number && number !== session.page) {
          session.page = number;
          savePage();
          showPageNumber();
        }
        return;
      }
    }
  }

  function changeZoom(direction) {
    const index = ZOOM_STEPS.indexOf(session.zoom) + direction;
    if (!session.document || index < 0 || index >= ZOOM_STEPS.length) return;
    session.zoom = ZOOM_STEPS[index];
    layout();
  }

  function cleanUp() {
    session.ticket += 1;
    session.observer?.disconnect();
    for (const holder of ui.pages.children) holder.renderTask?.cancel?.();
    session.task?.destroy();
    session.task = null;
    session.document = null;
    ui.pages.replaceChildren();
    showPageNumber();
  }

  function message(text) {
    const note = document.createElement("p");
    note.className = "reader__message";
    note.textContent = text;
    ui.pages.replaceChildren(note);
  }

  function close() {
    if (!ui.dialog.open) return;
    ui.dialog.close();
  }

  function init() {
    ui = {
      dialog: byId("reader"), title: byId("reader-title"), pages: byId("reader-pages"),
      page: byId("reader-page"), close: byId("reader-close"),
      zoomIn: byId("reader-zoom-in"), zoomOut: byId("reader-zoom-out"),
    };
    ui.close.addEventListener("click", close);
    ui.zoomIn.addEventListener("click", () => changeZoom(1));
    ui.zoomOut.addEventListener("click", () => changeZoom(-1));
    ui.dialog.addEventListener("close", () => {
      cleanUp();
      if (history.state?.reader) history.back();
    });
    // Системная кнопка «Назад» на Android закрывает книгу.
    window.addEventListener("popstate", close);
    ui.pages.addEventListener("scroll", () => {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(trackPage);
    });
    let resizeTimer = 0;
    let lastWidth = window.innerWidth;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (session.document && window.innerWidth !== lastWidth) layout();
        lastWidth = window.innerWidth;
      }, 250);
    });
  }

  async function open(book, loadBytes) {
    cleanUp();
    session.bookId = book.id;
    session.page = readPage(book.id);
    session.zoom = 1;
    ui.title.textContent = book.title;
    ui.dialog.showModal();
    history.pushState({ reader: true }, "");
    message("Открываем книгу…");
    const ticket = session.ticket;
    try {
      const [pdfjs, bytes] = await Promise.all([loadLibrary(), loadBytes()]);
      if (ticket !== session.ticket) return;
      session.task = pdfjs.getDocument({
        data: new Uint8Array(bytes),
        cMapUrl: asset("cmaps/"),
        cMapPacked: true,
        standardFontDataUrl: asset("standard_fonts/"),
        wasmUrl: asset("wasm/"),
        isEvalSupported: false,
      });
      const pdf = await session.task.promise;
      if (ticket !== session.ticket) return;
      session.document = pdf;
      await layout();
    } catch (error) {
      if (ticket !== session.ticket) return;
      message(typeof error === "string" ? error : "Не удалось открыть книгу. Возможно, файл повреждён.");
    }
  }

  window.AqlReader = { init, open };
})();
