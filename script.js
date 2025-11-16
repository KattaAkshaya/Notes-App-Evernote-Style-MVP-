let notes = JSON.parse(localStorage.getItem("notesApp")) || [];
let activeNoteId = null;

const notesList = document.getElementById("noteList");
const titleInput = document.getElementById("title");
const contentInput = document.getElementById("content");
const addButton = document.getElementById("newNoteBtn");
const deleteButton = document.getElementById("deleteBtn");
const searchInput = document.getElementById("search");
const statusText = document.getElementById("info");

function saveToStorage() {
    localStorage.setItem("notesApp", JSON.stringify(notes));
    statusText.textContent = "Saved";
}

function drawNotes(searchText = "") {
    notesList.innerHTML = "";

    const searchTerm = searchText.toLowerCase();

    const visibleNotes = notes.filter(note =>
        (note.title + note.content).toLowerCase().includes(searchTerm)
    );

    visibleNotes.forEach(note => {
        const item = document.createElement("li");
        item.textContent = note.title || "Untitled";

        if (note.id === activeNoteId) {
            item.classList.add("active");
        }

        item.onclick = () => loadNote(note.id);
        notesList.appendChild(item);
    });
}

function loadNote(id) {
    const found = notes.find(n => n.id === id);
    if (!found) return;

    activeNoteId = id;
    titleInput.value = found.title;
    contentInput.value = found.content;

    drawNotes(searchInput.value);
}

function addNote() {
    const newNote = {
        id: Date.now(),
        title: "",
        content: ""
    };

    notes.unshift(newNote);
    activeNoteId = newNote.id;

    saveToStorage();
    drawNotes();
    loadNote(activeNoteId);
}

function deleteNote() {
    if (!activeNoteId) return;

    notes = notes.filter(n => n.id !== activeNoteId);
    activeNoteId = notes.length ? notes[0].id : null;

    saveToStorage();
    drawNotes();

    if (activeNoteId) {
        loadNote(activeNoteId);
    } else {
        titleInput.value = "";
        contentInput.value = "";
    }
}
function updateNote() {
    const note = notes.find(n => n.id === activeNoteId);
    if (!note) return;

    note.title = titleInput.value;
    note.content = contentInput.value;

    saveToStorage();
    drawNotes(searchInput.value);
}

addButton.onclick = addNote;
deleteButton.onclick = deleteNote;
titleInput.oninput = updateNote;
contentInput.oninput = updateNote;
searchInput.oninput = () => drawNotes(searchInput.value);

drawNotes();
if (notes.length > 0) {
    loadNote(notes[0].id);
}
