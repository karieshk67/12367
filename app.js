const state = { query: "", genre: "", sortKey: "", sortDir: 1 };
const originalTitle = document.title;

$(window).on("resize", () => {
  console.log($(window).width());
});

$(document).on("visibilitychange", () => {
  document.title = document.hidden ? "Вернись" : originalTitle;
});

const showMessage = (text = "") => {
  $("#message").text(text);
};

const act = (fn) => {
  try {
    showMessage("");
    fn();
    refresh();
  } catch (err) {
    showMessage(err.message);
  }
};

const renderAuth = () => {
  const p = $("#auth");
  if (library.currentUser) {
    p.text(`Вы вошли как ${library.currentUser.name}. `)
      .append($("<button>", { id: "logout-btn", type: "button", text: "Выйти" }));
  } else {
    p.text("Гость. ")
      .append($("<button>", { id: "login-btn", type: "button", text: "Войти" }));
  }
};

const createRow = (book) => {
  const tr = $("<tr>", { class: "book" })
    .attr("data-id", book.id)
    .toggleClass("unavailable", !book.available);

  tr.append(
    $("<td>", { class: "title", text: book.title }),
    $("<td>", { class: "author", text: book.author }),
    $("<td>", { class: "year", text: book.year }),
    $("<td>", { class: "genre", text: book.genre }),
    $("<td>", { class: "rating", text: book.rating }),
    $("<td>").append(
      $("<button>", {
        class: "take",
        type: "button",
        text: book.available ? "Взять" : "Выдана"
      }).prop("disabled", !book.available)
    )
  );

  return tr;
};

const renderMyBooks = (userId) => {
  const ul = $("#my-list").empty();
  if (!userId) return;

  const items = library.getActiveLoans(userId).map(loan => {
    const book = library.books.find(b => b.id === loan.bookId);
    return $("<li>")
      .attr("data-loan-id", loan.id)
      .text(`${book.title} — взята ${loan.takenAt} `)
      .append($("<button>", { class: "return", type: "button", text: "Вернуть" }));
  });

  ul.append(items);
};

const renderHistory = (userId) => {
  const ul = $("#history-list").empty();
  if (!userId) return;

  const ratings = Array.from({ length: 5 }, (_, i) => i + 1);
  const items = library.getHistory(userId).map(loan => {
    const book = library.books.find(b => b.id === loan.bookId);
    const li = $("<li>")
      .attr("data-loan-id", loan.id)
      .text(`${book.title} — возвращена ${loan.returnedAt} `);

    if (loan.rating) {
      li.append($("<span>", { class: "star", text: "★".repeat(loan.rating) }), " ");
    }

    const select = $("<select>", { class: "rate" }).append(
      $("<option>", { value: "", text: "Оценить" }),
      ...ratings.map(n =>
        $("<option>", { value: n, text: `${n} ★` }).prop("selected", loan.rating === n)
      )
    );

    li.append(select);
    return li;
  });

  ul.append(items);
};

const refresh = () => {
  $("#books tbody").empty().append(library.find(state).map(createRow));
  renderAuth();
  renderMyBooks(library.currentUser?.id);
  renderHistory(library.currentUser?.id);
};

$("#auth").on("click", "#login-btn", () => {
  $("#login").toggleClass("hidden");
});

$("#auth").on("click", "#logout-btn", () => {
  act(() => library.logout());
});

$("#login-form").on("submit", function (e) {
  e.preventDefault();
  const form = $(this);
  try {
    const login = form.find('[name="login"]').val();
    const password = form.find('[name="password"]').val();
    library.login(login, password);
    $("#login-error").empty();
    this.reset();
    $("#login").addClass("hidden");
    showMessage("");
    refresh();
  } catch (err) {
    $("#login-error").text(err.message);
  }
});

$("#search-form").on("submit", e => e.preventDefault());

$('#search-form input[name="q"]').on("input", function () {
  state.query = $(this).val();
  refresh();
});

$('#search-form select[name="genre"]').on("change", function () {
  state.genre = $(this).val();
  refresh();
});

$("#books thead").on("click", "th[data-sort]", function () {
  const key = $(this).data("sort");
  state.sortDir = state.sortKey === key ? -state.sortDir : 1;
  state.sortKey = key;
  refresh();
});

$("#books tbody").on("click", "button.take", function () {
  if ($(this).prop("disabled")) return;
  act(() => library.takeBook(Number($(this).closest("tr").data("id"))));
});

$("#add-form").on("submit", function (e) {
  e.preventDefault();
  const form = $(this);
  try {
    const data = Object.fromEntries(new FormData(this));
    data.available = form.find('[name="available"]').prop("checked");
    library.addBook(data);
    $("#add-error").empty();
    this.reset();
    refresh();
  } catch (err) {
    $("#add-error").html(err.message);
  }
});

$("#my-list").on("click", "button.return", function () {
  act(() => library.returnBook(Number($(this).closest("li").data("loan-id"))));
});

$("#history-list").on("change", "select.rate", function () {
  const val = $(this).val();
  if (!val) return;
  act(() => library.rateLoan(Number($(this).closest("li").data("loan-id")), val));
});

async function init() {
  try {
    await library.load();
    refresh();
  } catch (err) {
    showMessage(`Не удалось загрузить данные: ${err.message}`);
  }
}

$(() => init());
