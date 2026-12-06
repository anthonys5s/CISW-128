// app.js runs in the browser.
//
// The browser can't talk to the database directly. Instead, it uses fetch()
// to send a message to one of our Netlify Functions (in netlify/functions/),
// and the function talks to the database.
//
// "async" and "await" are needed whenever we talk to the server.
// "await" just means: wait for the server to answer before moving on.


// READ: get all the games from the server and show them on the page
async function loadItems() {
  const response = await fetch("/api/get-items");
  const items = await response.json();

  const list = document.getElementById("item-list");
  list.innerHTML = "";

  for (const item of items) {
    list.innerHTML += `
      <li>
        <div class="item-info">
          <span class="item-title">${item.title}</span>
          <span class="item-genre">Genre: ${item.genre}</span>
        </div>
        <div class="item-buttons">
          <button class="edit-btn" onclick="editItem(${item.id})">Edit</button>
          <button class="delete-btn" onclick="deleteItem(${item.id})">Delete</button>
        </div>
      </li>
    `;
  }
}


// CREATE: add a new game using the text in both input boxes
async function addItem() {
  const titleInput = document.getElementById("title-input");
  const genreInput = document.getElementById("genre-input");
  const title = titleInput.value;
  const genre = genreInput.value;

  if (title === "" || genre === "") {
    alert("Please type a title and a genre first!");
    return;
  }

  await fetch("/api/add-item", {
    method: "POST",
    body: JSON.stringify({ title: title, genre: genre }),
  });

  titleInput.value = "";
  genreInput.value = "";
  loadItems();
}


// UPDATE: ask for a new title and genre, then save them
async function editItem(id) {
  const newTitle = prompt("Enter the new title:");

  if (newTitle === null || newTitle === "") {
    return;
  }

  const newGenre = prompt("Enter the new genre:");

  if (newGenre === null || newGenre === "") {
    return;
  }

  await fetch("/api/update-item", {
    method: "POST",
    body: JSON.stringify({ id: id, title: newTitle, genre: newGenre }),
  });

  loadItems();
}


// DELETE: remove a game
async function deleteItem(id) {
  if (!confirm("Are you sure you want to delete this?")) {
    return;
  }

  await fetch("/api/delete-item", {
    method: "POST",
    body: JSON.stringify({ id: id }),
  });

  loadItems();
}


// Show the games as soon as the page opens
loadItems();
