function getBookRows() {
    return Array.from(document.querySelectorAll("tr.book"));
}

function getRowByBookId(id) {
    return document.querySelector(`tr.book[data-id="${id}"]`);
}

function getAvailableTitles() {
    return getBookRows()
        .filter(row => row.dataset.available === "true")
        .map(row => row.querySelector(".title").textContent.trim());
}

function findByAuthor(text) {
    const q = text.trim().toLowerCase();
    return getBookRows()
        .filter(row => row.querySelector(".author").textContent.toLowerCase().includes(q))
        .map(row => row.querySelector(".title").textContent.trim());
}

function getRowFromButton(btn) {
    return btn.closest("tr");
}

function readBooks() {
    return getBookRows().map(row => ({
        id: Number(row.dataset.id),
        title: row.querySelector(".title").textContent.trim(),
        author: row.querySelector(".author").textContent.trim(),
        year: Number(row.querySelector(".year").textContent.trim()),
        genre: row.querySelector(".genre").textContent.trim(),
        available: row.dataset.available === "true",
        rating: Number(row.querySelector(".rating").textContent.trim())
    }));
}
