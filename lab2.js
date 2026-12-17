// 2.1
document.querySelector("h1").textContent = "Библиотека колледжа";

document.getElementById("year").textContent = new Date().getFullYear();

const auth = document.getElementById("auth");
auth.textContent = "Здравствуйте, Анна!";
auth.insertAdjacentHTML("beforeend", ' <a href="#">Выйти</a>');

auth.textContent = "Здравствуйте, <b>Анна</b>!";
auth.insertAdjacentHTML("beforeend", ' <a href="#">Выйти</a>');
// textContent вставляет всё как обычный текст, поэтому теги <b> отобразились буквами

auth.innerHTML = "Здравствуйте, <b>Анна</b>!";
auth.insertAdjacentHTML("beforeend", ' <a href="#">Выйти</a>');
// innerHTML разбирает HTML-теги, поэтому слово Анна стало жирным


// 2.2
document.querySelectorAll("th[data-sort]").forEach(th => {
    console.log(th.dataset.sort);
});

document.querySelectorAll("button.take").forEach(btn => {
    btn.setAttribute("title", btn.disabled ? "Книга выдана" : "Взять книгу");
});

const row6 = document.querySelector('tr.book[data-id="6"]');
if (row6) {
    row6.dataset.available = "true";
    const btn6 = row6.querySelector("button.take");
    btn6.disabled = false;
    btn6.textContent = "Взять";
}


// 2.3
document.querySelectorAll("#books tbody tr").forEach(row => {
    const rating = Number(row.querySelector(".rating").textContent.trim());
    if (rating >= 4.5) {
        row.classList.add("highlight");
    }
});

const loginSection = document.getElementById("login");
loginSection.classList.remove("hidden");
loginSection.classList.add("hidden");

const firstRow = document.querySelector("#books tbody tr");
console.log(firstRow.classList.contains("highlight"));
console.log(firstRow.className);

document.querySelectorAll('#books tbody tr[data-available="false"]').forEach(row => {
    row.style.opacity = "0.5";
    row.style.removeProperty("opacity");
});


// 2.4
const myList = document.getElementById("my-list");

const li1 = document.createElement("li");
li1.textContent = "Гиперион";
myList.append(li1);

const li2 = document.createElement("li");
li2.textContent = "Война и мир";
myList.prepend(li2);

const li3 = document.createElement("li");
li3.textContent = "Собачье сердце";
myList.firstElementChild.after(li3);

myList.lastElementChild.remove();

const li5 = document.createElement("li");
li5.textContent = "Солярис";
myList.children[1].replaceWith(li5);

const tbody = document.querySelector("#books tbody");
const copyRow = tbody.firstElementChild.cloneNode(true);
copyRow.dataset.id = "7";
copyRow.querySelector(".title").textContent = "Копия";
tbody.append(copyRow);


// 2.5
function createRow(book) {
    const tr = document.createElement("tr");
    tr.className = "book";
    tr.dataset.id = book.id;
    tr.dataset.genre = book.genre;
    tr.dataset.available = String(book.available);

    const tdTitle = document.createElement("td");
    tdTitle.className = "title";
    tdTitle.textContent = book.title;

    const tdAuthor = document.createElement("td");
    tdAuthor.className = "author";
    tdAuthor.textContent = book.author;

    const tdYear = document.createElement("td");
    tdYear.className = "year";
    tdYear.textContent = book.year;

    const tdGenre = document.createElement("td");
    tdGenre.className = "genre";
    tdGenre.textContent = book.genre;

    const tdRating = document.createElement("td");
    tdRating.className = "rating";
    tdRating.textContent = book.rating;

    const tdAction = document.createElement("td");
    const btn = document.createElement("button");
    btn.className = "take";
    btn.type = "button";
    btn.disabled = !book.available;
    btn.textContent = book.available ? "Взять" : "Выдана";
    tdAction.append(btn);

    tr.append(tdTitle, tdAuthor, tdYear, tdGenre, tdRating, tdAction);
    return tr;
}

function renderCatalog(list) {
    const tbody = document.querySelector("#books tbody");
    tbody.replaceChildren(...list.map(createRow));
}

renderCatalog(books);
renderCatalog(books.filter(b => b.available));
renderCatalog(books.filter(b => b.genre === "Роман"));
renderCatalog([...books].sort((a, b) => b.year - a.year));
renderCatalog([]);
renderCatalog([{ id: 99, title: "<i>Тест</i>", author: "Тестовый автор", year: 2026, genre: "Роман", available: true, rating: 5.0 }]);


// 2.6
function renderMyBooks(userId) {
    const listEl = document.getElementById("my-list");
    const activeLoans = loans.filter(loan => loan.userId === userId && loan.returnedAt === null);

    const items = activeLoans.map(loan => {
        const book = books.find(b => b.id === loan.bookId);
        const li = document.createElement("li");
        li.textContent = `${book ? book.title : "Неизвестная книга"} — взята ${loan.takenAt}`;
        return li;
    });

    listEl.replaceChildren(...items);
}

renderMyBooks(1);
renderMyBooks(2);
renderMyBooks(99);
