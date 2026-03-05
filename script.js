const apiKey = "DEMO_KEY";

const form = document.getElementById("search-form");
const input = document.getElementById("search-input");
const container = document.getElementById("current-image-container");
const historyList = document.getElementById("search-history");

function displayImage(data) {
  container.innerHTML = `
        <h2>${data.title}</h2>
        <p>${data.date}</p>
        <img src="${data.url}" alt="${data.title}">
        <p>${data.explanation}</p>
    `;
}

function getCurrentImageOfTheDay() {
  const currentDate = new Date().toISOString().split("T")[0];

  fetch(
    `https://api.nasa.gov/planetary/apod?api_key=${apiKey}&date=${currentDate}`,
  )
    .then((res) => res.json())
    .then((data) => {
      displayImage(data);
    })
    .catch(() => {
      container.innerHTML = "Error loading image";
    });
}

function getImageOfTheDay(date) {
  fetch(`https://api.nasa.gov/planetary/apod?date=${date}&api_key=${apiKey}`)
    .then((res) => res.json())
    .then((data) => {
      displayImage(data);
      saveSearch(date);
      addSearchToHistory();
    })
    .catch(() => {
      container.innerHTML = "Error loading image";
    });
}

function saveSearch(date) {
  let searches = JSON.parse(localStorage.getItem("searches")) || [];

  if (!searches.includes(date)) {
    searches.push(date);
  }

  localStorage.setItem("searches", JSON.stringify(searches));
}

function addSearchToHistory() {
  historyList.innerHTML = "";

  let searches = JSON.parse(localStorage.getItem("searches")) || [];

  searches.forEach((date) => {
    const li = document.createElement("li");
    li.textContent = date;

    li.addEventListener("click", () => {
      getImageOfTheDay(date);
    });

    historyList.appendChild(li);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const date = input.value;
  getImageOfTheDay(date);
});

window.onload = () => {
  getCurrentImageOfTheDay();
  addSearchToHistory();
};
