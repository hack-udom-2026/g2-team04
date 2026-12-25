// JavaScript: สิ่งที่เกิดขึ้นตอนกด
const input = document.getElementById("homework-input");
const button = document.getElementById("add-button");
const list = document.getElementById("homework-list");

function makeItem(text) {
  const item = document.createElement("li");
  const title = document.createElement("span");
  const deleteButton = document.createElement("button");

  title.textContent = text;
  deleteButton.textContent = "ลบ";
  deleteButton.className = "delete";
  item.append(title, deleteButton);
  return item;
}

document.querySelectorAll("#homework-list li").forEach((li) => {
  li.replaceChildren(...makeItem(li.textContent).childNodes);
});

button.addEventListener("click", () => {
  const text = input.value.trim();
  if (text === "") return;

  list.appendChild(makeItem(text));
  input.value = "";
});

list.addEventListener("click", (event) => {
  if (event.target.classList.contains("delete")) {
    event.target.parentElement.remove();
    return;
  }

  if (event.target.tagName !== "SPAN") return;

  const newTitle = prompt("แก้ชื่อการบ้าน", event.target.textContent);
  if (newTitle !== null && newTitle.trim() !== "") {
    event.target.textContent = newTitle.trim();
  }
});
