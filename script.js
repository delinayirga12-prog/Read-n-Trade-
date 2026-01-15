const books = [
  { title: "Mathematics Grade 9", author: "MOE", format: "Physical" },
  { title: "English Grammar", author: "Betty Azar", format: "Digital" },
  { title: "Biology Basics", author: "Dr. Green", format: "Physical" },
  { title: "African History", author: "A. Bekele", format: "Digital" },
  { title: "Physics Essentials", author: "Isaac N.", format: "Physical" }
];

function searchBooks() {
  const title = document.getElementById("titleInput").value.toLowerCase();
  const author = document.getElementById("authorInput").value.toLowerCase();
  const format = document.getElementById("formatInput").value;

  const resultsDiv = document.getElementById("results");
  resultsDiv.innerHTML = "";

  const filtered = books.filter(book =>
    (title === "" || book.title.toLowerCase().includes(title)) &&
    (author === "" || book.author.toLowerCase().includes(author)) &&
    (format === "" || book.format === format)
  );

  if (filtered.length === 0) {
    resultsDiv.innerHTML = "<p>No books found 😕</p>";
    return;
  }

  filtered.forEach(book => {
    const div = document.createElement("div");
    div.className = "result-card";
    div.innerHTML = `
      <strong>${book.title}</strong><br>
      Author: ${book.author}<br>
      Format: ${book.format}
    `;
    resultsDiv.appendChild(div);
  });
}
