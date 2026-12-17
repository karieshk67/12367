// 4.1. Всплытие и перехват (выполняется в консоли браузера на странице с app.js из работы 3, когда пользователь не вошёл)

// Пункты 1–3:
document.body.addEventListener("click", () => console.log("BODY"));
document.querySelector("table#books").addEventListener("click", () => console.log("books"));
document.querySelector("#books tbody").addEventListener("click", () => console.log("TBODY"));

const catalog = document.getElementById("catalog");
catalog.addEventListener("click", () => console.log("catalog"));
catalog.addEventListener("click", () => console.log("catalog capture"), true);
// После нажатия «Взять» у «Мастера и Маргариты» порядок в консоли:
// catalog capture -> alert("Войдите, чтобы взять книгу") -> TBODY -> books -> catalog -> BODY


// Пункт 4 (после обновления страницы):
document.body.addEventListener("click", () => console.log("BODY"));
document.querySelector("#books tbody").addEventListener("click", (event) => {
  event.stopPropagation();
  console.log("TBODY (stopPropagation)");
});
// После нажатия «Взять» срабатывает только TBODY, до BODY событие не доходит
