const loginPage = document.getElementById('login-page');
const mainPage = document.getElementById('main-page');

function login() {
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();
  const error = document.getElementById('login-error');

  if (username === "admin" && password === "admin") {
    loginPage.classList.add("hidden");
    mainPage.classList.remove("hidden");
    error.textContent = "";
  } else {
    error.textContent = "Invalid username or password.";
  }
}

function logout() {
  mainPage.classList.add("hidden");
  loginPage.classList.remove("hidden");
}

function addBook() {
  const title = document.getElementById('book-title').value.trim();
  const author = document.getElementById('book-author').value.trim();
  const student = document.getElementById('book-student').value.trim();

  if (!title || !author || !student) {
    alert("Please fill in all fields!");
    return;
  }

  const table = document.querySelector('#book-table tbody');
  const row = document.createElement('tr');

  row.innerHTML = `
    <td>${title}</td>
    <td>${author}</td>
    <td>${student}</td>
    <td><button onclick="deleteBook(this)">Delete</button></td>
  `;

  table.appendChild(row);

  // Clear inputs
  document.getElementById('book-title').value = '';
  document.getElementById('book-author').value = '';
  document.getElementById('book-student').value = '';
}

function deleteBook(button) {
  if (confirm("Are you sure you want to delete this book?")) {
    button.parentElement.parentElement.remove();
  }
}