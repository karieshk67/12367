// 3.1
const tbody = document.querySelector("#books tbody");
tbody.prepend(tbody.lastElementChild);

const sortedRows = [...tbody.rows].sort((a, b) => {
  const titleA = a.querySelector(".title").textContent.trim();
  const titleB = b.querySelector(".title").textContent.trim();
  return titleA.localeCompare(titleB, "ru");
});
sortedRows.forEach(row => tbody.append(row));

const tpl = document.createElement("template");
tpl.innerHTML = '<li><span class="book-title"></span> <span class="due"></span></li>';

const myList = document.getElementById("my-list");
const newItems = [
  { title: "Дюна", due: "вернуть до 15.12" },
  { title: "1984", due: "вернуть до 20.12" }
];

newItems.forEach(item => {
  const clone = tpl.content.cloneNode(true);
  clone.querySelector(".book-title").textContent = item.title;
  clone.querySelector(".due").textContent = item.due;
  myList.append(clone);
});


// 3.2
const loginBtn = document.getElementById("login-btn");
const loginSection = document.getElementById("login");

loginBtn.addEventListener("click", () => {
  const isHidden = loginSection.classList.toggle("hidden");
  loginBtn.textContent = isHidden ? "Войти" : "Закрыть";
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !loginSection.classList.contains("hidden")) {
    loginSection.classList.add("hidden");
    loginBtn.textContent = "Войти";
  }
});

const h1 = document.querySelector("h1");
function handleFirstClick() {
  console.log("Первый обработчик");
}
function handleSecondClick() {
  console.log("Второй обработчик");
}

h1.addEventListener("click", handleFirstClick);
h1.addEventListener("click", handleSecondClick);
h1.removeEventListener("click", handleFirstClick);

document.addEventListener("click", (event) => {
  console.log(event.type, event.target.tagName, event.clientX, event.clientY);
});
