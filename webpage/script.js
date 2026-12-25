const input = document.getElementById("homework-input");
const button = document.getElementById("add-button");
const list = document.getElementById("homework-list");

function makeItem(item) {
  const li = document.createElement("li");
  const title = document.createElement("span");
  const deleteButton = document.createElement("button");

  li.dataset.id = item.id;
  title.textContent = item.title;
  deleteButton.textContent = "ลบ";
  deleteButton.className = "delete";
  li.append(title, deleteButton);
  return li;
}

function loadItems() {
  return fetch("/api/items")
    .then((res) => res.json())
    .then((items) => {
      list.replaceChildren();
      items.forEach((item) => list.appendChild(makeItem(item)));
    });
}

button.addEventListener("click", () => {
  const title = input.value.trim();
  if (title === "") return;

  fetch("/api/items", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title })
  }).then(loadItems);
  input.value = "";
});

list.addEventListener("click", (event) => {
  const li = event.target.closest("li");
  if (!li) return;

  if (event.target.classList.contains("delete")) {
    fetch(`/api/items/${li.dataset.id}`, { method: "DELETE" }).then(loadItems);
    return;
  }

  if (event.target.tagName !== "SPAN") return;

  const newTitle = prompt("แก้ชื่อการบ้าน", event.target.textContent);
  if (newTitle === null || newTitle.trim() === "") return;

  fetch(`/api/items/${li.dataset.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: newTitle.trim() })
  }).then(loadItems);
});

loadItems();
