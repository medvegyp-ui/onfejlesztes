const mood = document.getElementById("mood");
const moodValue = document.getElementById("moodValue");

mood.addEventListener("input", () => {
  moodValue.textContent = mood.value;
});

function saveEntry() {
  const text = document.getElementById("text").value;
  const moodVal = mood.value;

  const schemas = Array.from(
    document.querySelectorAll(".schemas input:checked")
  ).map(el => el.value);

  const entry = {
    text,
    mood: moodVal,
    schemas,
    date: new Date().toLocaleString()
  };

  let entries = JSON.parse(localStorage.getItem("entries") || "[]");
  entries.unshift(entry);
  localStorage.setItem("entries", JSON.stringify(entries));

  document.getElementById("text").value = "";
  loadEntries();
}

function loadEntries() {
  const container = document.getElementById("history");
  const entries = JSON.parse(localStorage.getItem("entries") || "[]");

  container.innerHTML = "";

  entries.forEach(e => {
    const div = document.createElement("div");
    div.className = "entry";

    div.innerHTML = `
      <small>${e.date}</small>
      <p><strong>Mood:</strong> ${e.mood}/10</p>
      <p>${e.text}</p>
      <p><em>${e.schemas.join(", ")}</em></p>
    `;

    container.appendChild(div);
  });
}

loadEntries();
