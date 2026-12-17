class Library {
  constructor({ books = [], users = [], loans = [] } = {}) {
    this.books = books;
    this.users = users;
    this.loans = loans;
    this.currentUser = null;
  }

  save() {
    localStorage.setItem("library", JSON.stringify({
      books: this.books,
      users: this.users,
      loans: this.loans,
      currentUserId: this.currentUser?.id ?? null
    }));
  }

  async load() {
    let data;
    const saved = localStorage.getItem("library");
    if (saved) {
      data = JSON.parse(saved);
    } else {
      const res = await fetch("seed.json");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      data = await res.json();
    }

    this.books = data.books ?? [];
    this.users = data.users ?? [];
    this.loans = data.loans ?? [];
    this.currentUser = data.currentUserId
      ? this.users.find(u => u.id === data.currentUserId) ?? null
      : null;

    if (!saved) {
      this.save();
    }
  }

  login(login, password) {
    const user = this.users.find(
      u => u.login === String(login ?? "").trim() && u.password === password
    );
    if (!user) throw new Error("Неверный логин или пароль");
    this.currentUser = user;
    this.save();
    return user;
  }

  logout() {
    this.currentUser = null;
    this.save();
  }

  find({ query = "", genre = "", sortKey = "", sortDir = 1 } = {}) {
    const q = query.trim().toLowerCase();
    let list = this.books.filter(b =>
      (!q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)) &&
      (!genre || b.genre === genre)
    );
    if (sortKey) {
      list = [...list].sort((a, b) => {
        const cmp = typeof a[sortKey] === "string"
          ? a[sortKey].localeCompare(b[sortKey], "ru")
          : a[sortKey] - b[sortKey];
        return cmp * sortDir;
      });
    }
    return list;
  }

  addBook(data) {
    const errors = [];
    const title = String(data.title ?? "").trim();
    const author = String(data.author ?? "").trim();
    const year = Number(data.year);

    if (title.length < 2) errors.push("Название: минимум 2 символа");
    if (!author) errors.push("Автор: укажите автора");
    if (!Number.isInteger(year) || year < 1450 || year > 2026) {
      errors.push("Год: целое число от 1450 до 2026");
    }
    if (!["Роман", "Фантастика", "Повесть"].includes(data.genre)) {
      errors.push("Жанр: выберите из списка");
    }
    if (errors.length) throw new Error(errors.join(".<br>"));

    const book = {
      id: Math.max(0, ...this.books.map(b => b.id)) + 1,
      title,
      author,
      year,
      genre: data.genre,
      available: Boolean(data.available),
      rating: 0
    };
    this.books.push(book);
    this.save();
    return book;
  }

  takeBook(bookId) {
    if (!this.currentUser) throw new Error("Войдите, чтобы взять книгу");
    const book = this.books.find(b => b.id === bookId);
    if (!book) throw new Error("Книга не найдена");
    if (!book.available) throw new Error("Книга уже выдана");

    const loan = {
      id: Math.max(0, ...this.loans.map(l => l.id)) + 1,
      userId: this.currentUser.id,
      bookId: book.id,
      takenAt: new Date().toISOString().slice(0, 10),
      returnedAt: null,
      rating: null
    };
    this.loans.push(loan);
    book.available = false;
    this.save();
    return loan;
  }

  getActiveLoans(userId) {
    return this.loans.filter(l => l.userId === userId && l.returnedAt === null);
  }

  getHistory(userId) {
    return this.loans.filter(l => l.userId === userId && l.returnedAt !== null);
  }

  returnBook(loanId) {
    if (!this.currentUser) throw new Error("Войдите, чтобы вернуть книгу");
    const loan = this.loans.find(l => l.id === loanId && l.userId === this.currentUser.id && !l.returnedAt);
    if (!loan) throw new Error("Выдача не найдена");

    loan.returnedAt = new Date().toISOString().slice(0, 10);
    this.books.find(b => b.id === loan.bookId).available = true;
    this.save();
  }

  rateLoan(loanId, rating) {
    if (!this.currentUser) throw new Error("Войдите, чтобы оценить книгу");
    const r = Number(rating);
    if (!Number.isInteger(r) || r < 1 || r > 5) throw new Error("Оценка от 1 до 5");

    const loan = this.loans.find(l => l.id === loanId && l.userId === this.currentUser.id && l.returnedAt);
    if (!loan) throw new Error("Книга ещё не возвращена");
    loan.rating = r;
    this.save();
  }
}

const library = new Library();
