let books = JSON.parse(localStorage.getItem("storyworldBooks") || "[]");
let currentBook = null;

function saveBooks() {
  localStorage.setItem("storyworldBooks", JSON.stringify(books));
}

function createBook() {
  currentBook = {
    title: "My New Story",
    cover: "🌸",
    colour: "#f9d9ed",
    chapters: [],
    illustration: "🦋"
  };
  books.push(currentBook);
  saveBooks();
  openStudio("writer");
}

function goHome() {
  document.getElementById("workspace").hidden = true;
  document.querySelector(".welcome").hidden = false;
  document.querySelector(".section-title").hidden = false;
  document.querySelector(".studio-grid").hidden = false;
}

function openStudio(studio) {
  document.querySelector(".welcome").hidden = true;
  document.querySelector(".section-title").hidden = true;
  document.querySelector(".studio-grid").hidden = true;

  const workspace = document.getElementById("workspace");
  const title = document.getElementById("studio-title");
  const content = document.getElementById("studio-content");

  workspace.hidden = false;

  if (!currentBook && books.length > 0) {
    currentBook = books[books.length - 1];
  }

  if (studio === "cover") {
    title.textContent = "📕 Cover Creator";
    content.innerHTML = `
      <h3>Design your book cover!</h3>
      <label>Book title</label>
      <input id="book-title" placeholder="My Amazing Adventure">
      <label>Choose a cover emoji</label>
      <select id="cover-emoji">
        <option>🌸</option>
        <option>🦋</option>
        <option>🧚</option>
        <option>🐉</option>
        <option>🌈</option>
        <option>🏰</option>
        <option>🐱</option>
        <option>⭐</option>
      </select>
      <label>Cover colour</label>
      <input type="color" id="cover-colour" value="#f9d9ed">
      <div id="cover-preview" style="background:#f9d9ed;padding:35px;text-align:center;border-radius:20px;margin:20px 0;">
        <div style="font-size:55px">🌸</div>
        <h2>My Amazing Adventure</h2>
        <p>A story by me</p>
      </div>
      <button onclick="saveCover()">Save Cover 💗</button>
    `;
    document.getElementById("book-title").value = currentBook?.title || "";
    document.getElementById("cover-emoji").value = currentBook?.cover || "🌸";
    document.getElementById("cover-colour").value = currentBook?.colour || "#f9d9ed";
    updateCoverPreview();
    document.getElementById("book-title").oninput = updateCoverPreview;
    document.getElementById("cover-emoji").onchange = updateCoverPreview;
    document.getElementById("cover-colour").oninput = updateCoverPreview;
  }

  else if (studio === "writer") {
    title.textContent = "✍️ Story Writer";
    content.innerHTML = `
      <h3>Write your wonderful story!</h3>
      <label>Chapter title</label>
      <input id="chapter-title" placeholder="Chapter 1: The Beginning">
      <label>Your story</label>
      <textarea id="chapter-text" placeholder="Once upon a time..."></textarea>
      <button onclick="saveChapter()">Save Chapter 💗</button>
      <h3>Saved chapters</h3>
      <div id="chapter-list"></div>
    `;
    showChapters();
  }

  else if (studio === "illustration") {
    title.textContent = "🎨 Illustration Studio";
    content.innerHTML = `
      <h3>Choose a picture for your story!</h3>
      <p>Pick your favourite illustration:</p>
      <div style="font-size:45px;display:flex;gap:15px;flex-wrap:wrap">
        ${["🌸","🦋","🌈","🏰","🐱","🐉","🌳","⭐","🧚","🌙","🐰","🌻"].map(e => `<button onclick="chooseIllustration('${e}')">${e}</button>`).join("")}
      </div>
      <h2 id="chosen-picture">${currentBook?.illustration || "🌸"}</h2>
      <button onclick="saveIllustration()">Save Illustration 💗</button>
    `;
  }

  else if (studio === "bookshelf") {
    title.textContent = "📚 My Bookshelf";
    showBookshelf();
  }

  else if (studio === "ideas") {
    title.textContent = "🌟 Story Ideas";
    content.innerHTML = `
      <h3>Need inspiration?</h3>
      <p id="story-idea">Click the button for a magical idea!</p>
      <button onclick="newIdea()">Give me an idea ✨</button>
    `;
  }

  else if (studio === "export") {
    title.textContent = "📄 Book Exporter";
    content.innerHTML = `
      <h3>Print your book!</h3>
      <p>Choose a book from your bookshelf, then print or save it as a PDF.</p>
      <div id="export-list"></div>
    `;
    showExportList();
  }
}

function updateCoverPreview() {
  const name = document.getElementById("book-title").value || "My Amazing Adventure";
  const emoji = document.getElementById("cover-emoji").value;
  const colour = document.getElementById("cover-colour").value;
  const preview = document.getElementById("cover-preview");
  preview.style.background = colour;
  preview.innerHTML = `<div style="font-size:55px">${emoji}</div><h2>${escapeHTML(name)}</h2><p>A story by me</p>`;
}

function saveCover() {
  if (!currentBook) createBook();
  currentBook.title = document.getElementById("book-title").value || "My New Story";
  currentBook.cover = document.getElementById("cover-emoji").value;
  currentBook.colour = document.getElementById("cover-colour").value;
  saveBooks();
  alert("Your beautiful cover has been saved! 💗");
}

function saveChapter() {
  if (!currentBook) {
    createBook();
    return;
  }
  const chapterTitle = document.getElementById("chapter-title").value.trim();
  const chapterText = document.getElementById("chapter-text").value.trim();

  if (!chapterTitle || !chapterText) {
    alert("Please add a chapter title and some story text!");
    return;
  }

  currentBook.chapters.push({
    title: chapterTitle,
    text: chapterText
  });
  saveBooks();
  showChapters();
  document.getElementById("chapter-title").value = "";
  document.getElementById("chapter-text").value = "";
  alert("Chapter saved! 📖");
}

function showChapters() {
  const list = document.getElementById("chapter-list");
  if (!list) return;
  list.innerHTML = currentBook.chapters.map(ch =>
    `<div style="background:#fff5fa;padding:15px;margin:10px 0;border-radius:12px">
      <h4>${escapeHTML(ch.title)}</h4>
      <p>${escapeHTML(ch.text).replace(/\n/g, "<br>")}</p>
    </div>`
  ).join("") || "<p>No chapters yet. Start writing!</p>";
}

function chooseIllustration(emoji) {
  document.getElementById("chosen-picture").textContent = emoji;
  currentBook.illustration = emoji;
}

function saveIllustration() {
  if (!currentBook) createBook();
  saveBooks();
  alert("Illustration saved! 🎨");
}

function showBookshelf() {
  const content = document.getElementById("studio-content");
  if (!books.length) {
    content.innerHTML = `<p>Your bookshelf is empty. Create your first book!</p><button onclick="createBook()">Create a Book 📕</button>`;
    return;
  }

  content.innerHTML = books.map((book, index) => `
    <div style="background:${book.colour};padding:20px;margin:12px 0;border-radius:15px;text-align:center">
      <div style="font-size:40px">${book.cover}</div>
      <h3>${escapeHTML(book.title)}</h3>
      <p>${book.chapters.length} chapter(s)</p>
      <button onclick="openBook(${index})">Open Book</button>
    </div>
  `).join("");
}

function openBook(index) {
  currentBook = books[index];
  openStudio("writer");
}

function newIdea() {
  const ideas = [
    "A little dragon discovers a secret garden.",
    "A girl finds a magical library where books talk.",
    "A cat becomes the captain of a spaceship.",
    "A hidden door leads to a world made of candy.",
    "A tiny fairy loses her sparkle and needs help.",
    "A group of friends discover a mysterious island.",
    "A robot wants to learn how to paint.",
    "A magical pencil makes everything it draws come alive."
  ];
  document.getElementById("story-idea").textContent =
    ideas[Math.floor(Math.random() * ideas.length)];
}

function showExportList() {
  const list = document.getElementById("export-list");
  if (!books.length) {
    list.innerHTML = "<p>Create a book first!</p>";
    return;
  }
  list.innerHTML = books.map((book, index) => `
    <div style="padding:15px;background:#fff5fa;margin:10px;border-radius:12px">
      <strong>${escapeHTML(book.title)}</strong>
      <button onclick="printBook(${index})">Print / Save as PDF 📄</button>
    </div>
  `).join("");
}

function printBook(index) {
  const book = books[index];
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("Please allow the print window to open.");
    return;
  }

  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>${escapeHTML(book.title)}</title>
      <style>
        body { font-family: Georgia, serif; padding: 40px; color: #59465c; }
        .cover { background: ${book.colour}; padding: 70px 20px; text-align: center; }
        .picture { font-size: 50px; }
        .chapter { page-break-before: always; white-space: pre-wrap; }
      </style>
    </head>
    <body>
      <div class="cover">
        <div class="picture">${book.cover}</div>
        <h1>${escapeHTML(book.title)}</h1>
        <p>A story by me</p>
      </div>
      ${book.chapters.map(ch => `
        <div class="chapter">
          <h2>${escapeHTML(ch.title)}</h2>
          <p>${escapeHTML(ch.text)}</p>
          <p>${book.illustration}</p>
        </div>
      `).join("")}
    </body>
    </html>
  `);
  printWindow.document.close();
  printWindow.focus();
  printWindow.print();
}

function escapeHTML(text) {
  return String(text).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

goHome();
