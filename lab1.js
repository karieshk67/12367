// 1.1
console.log("Адрес:", location.href);
console.log("Файл:", location.pathname.split("/").pop());
console.log("Язык:", navigator.language);
console.log("Размеры окна:", window.innerWidth, window.innerHeight);
console.log("Онлайн:", navigator.onLine);

const userName = prompt("Введите ваше имя:");
console.log(userName === null ? "Аноним" : userName);

setTimeout(() => {
    location.hash = "#my";
    setTimeout(() => {
        location.hash = "#catalog";
    }, 3000);
}, 3000);


// 1.2
const nav = document.querySelector("nav");
console.log("nav -> childNodes:", nav.childNodes.length, "children:", nav.children.length);

const myList = document.getElementById("my-list");
const mySection = document.getElementById("my");
const main = document.querySelector("main");

console.log("#my-list -> childNodes:", myList.childNodes.length, "children:", myList.children.length);
console.log("#my -> childNodes:", mySection.childNodes.length, "children:", mySection.children.length);
console.log("main -> childNodes:", main.childNodes.length, "children:", main.children.length);
// Разница: childNodes возвращает все дочерние узлы, включая текстовые узлы, коими являются пробелы, отступы и тп.
// а children возвращает только дочерние HTML-элементы, или же тэги

console.log("firstChild nodeType:", myList.firstChild.nodeType);
console.log("lastChild nodeType:", myList.lastChild.nodeType);


// 1.3
const table = document.getElementById("books");

const columns = Array.from(table.tHead.rows[0].cells).map(th => th.textContent.trim());
console.log("1. Колонки:", columns);

const rows = table.tBodies[0].rows;
console.log("2. Автор третьей книги:", rows[2].cells[1].textContent.trim());

for (const row of rows) {
    const title = row.cells[0].textContent.trim();
    const year = row.cells[2].textContent.trim();
    console.log(`${title} — ${year}`);
}

const lastRow = table.tBodies[0].lastElementChild;
console.log("4. Последняя книга:", lastRow.firstElementChild.textContent.trim());

let curr = table.tBodies[0].firstElementChild;
while (curr) {
    console.log("5. data-id:", curr.dataset.id);
    curr = curr.nextElementSibling;
}


// 1.4
const allTitles = [...document.querySelectorAll("#books tbody .title")].map(td => td.textContent.trim());
console.log("1. Все названия:", allTitles);

const availableCount = document.querySelectorAll('#books tbody tr[data-available="true"]').length;
console.log("2. Доступных книг:", availableCount);

const issuedTitles = [...document.querySelectorAll('#books tbody tr[data-available="false"] .title')]
    .map(td => td.textContent.trim());
console.log("3. Выданные книги:", issuedTitles);

const sciFiBooks = document.querySelectorAll('#books tbody tr[data-genre="Фантастика"]');
console.log("4. Фантастика:", sciFiBooks);

const bulgakovBooks = [...document.querySelectorAll("#books tbody tr")]
    .filter(tr => tr.querySelector(".author").textContent.includes("Булгаков"));
console.log("5. Книги Булгакова:", bulgakovBooks);

const lastTableRow = document.querySelector("#books tbody tr:last-child");
console.log("6. Последняя строка:", lastTableRow);

const evenRows = document.querySelectorAll("#books tbody tr:nth-child(even)");
console.log("7. Чётные строки:", evenRows);

const sortableHeaders = document.querySelectorAll("#books th[data-sort]");
console.log("8. Заголовки сортировки:", sortableHeaders);

const anchorLinks = document.querySelectorAll('a[href^="#"]');
console.log("9. Ссылки на якорь:", anchorLinks);

const requiredFields = document.querySelectorAll("#add-form [required]");
console.log("10. Обязательные поля:", requiredFields);


// 1.5
// Способ 1:
// document.querySelector("#books tbody").innerHTML = "";
// console.log("Осталось книг (способ 1):", document.getElementsByClassName("book").length);

// Способ 2:
// document.querySelector("#books tbody").replaceChildren();
// console.log("Осталось книг (способ 2):", document.getElementsByClassName("book").length);
