$(document).ready(function () {
  // Write your code here
});

  let notes = JSON.parse(localStorage.getItem("notes")) || [];

  function renderNotes() {
    const list = document.getElementById("notesList");
    list.innerHTML = "";

    notes.forEach((note, index) => {
      list.innerHTML += `
        <div class="note">
          <span>${note}               ${          hours}:${minutes}:${seconds}</span>
          <button class="delete" onclick="deleteNote(${index})">X</button>
        </div>
      `;
    });
  }

  function addNote() {
    const input = document.getElementById("noteInput");
    const text = input.value.trim();

    if (text === "") return;

    notes.push(text);
    localStorage.setItem("notes", JSON.stringify(notes));

    input.value = "";
    renderNotes();
  }

  function deleteNote(index) {
    notes.splice(index, 1);
    localStorage.setItem("notes", JSON.stringify(notes));
    renderNotes();
  }
const now = new Date();

const hours = now.getHours();     // Часы (0-23)
const minutes = now.getMinutes(); // Минуты (0-59)
const seconds = now.getSeconds(); // Секунды (0-59)

console.log(`Поточний час: ${hours}:${minutes}:${seconds}`);

// Завантажуємо дані, за замовчуванням це об'єкт з двома списками
let data = JSON.parse(localStorage.getItem("notesData")) || { active: [], archived: [] };

function archiveNote(index) {
    const noteToArchive = data.active.splice(index, 1)[0]; // Видаляємо з активних
    data.archived.push(noteToArchive); // Додаємо в архів
    localStorage.setItem("notesData", JSON.stringify(data)); // Зберігаємо
    renderNotes(); // Оновлюємо вигляд
}