function checkPassword() {
    if (document.getElementById("password").value === "1234") {
        document.getElementById("loginPage").style.display = "none";
        document.getElementById("mainPage").style.display = "block";
    } else {
        alert("Wrong password 💔");
    }
}

// PAGE SYSTEM
let pages = [""];
let currentPage = 0;

function loadPage() {
    document.getElementById("entryText").value = pages[currentPage];
    document.getElementById("pageNumber").innerText = "📄 Page " + (currentPage + 1);
}

function updatePageContent() {
    pages[currentPage] = document.getElementById("entryText").value;
}

function nextPage() {
    updatePageContent();
    if (currentPage < pages.length - 1) currentPage++;
    loadPage();
}

function prevPage() {
    updatePageContent();
    if (currentPage > 0) currentPage--;
    loadPage();
}

function addPage() {
    updatePageContent();
    pages.push("");
    currentPage = pages.length - 1;
    loadPage();
}

// SAVE
function saveEntry() {
    let title = document.getElementById("titleInput").value;
    if (!title) return alert("Add title 💔");

    updatePageContent();

    let entries = JSON.parse(localStorage.getItem("entries")) || [];

    entries.push({
        title: title,
        pages: pages,
        time: new Date().toLocaleString()
    });

    localStorage.setItem("entries", JSON.stringify(entries));

    pages = [""];
    currentPage = 0;
    document.getElementById("titleInput").value = "";

    loadPage();
    displayEntries();
}

// DISPLAY WITH DELETE
function displayEntries() {
    let container = document.getElementById("entriesContainer");
    let entries = JSON.parse(localStorage.getItem("entries")) || [];

    container.innerHTML = "";

    entries.forEach((e, index) => {
        let div = document.createElement("div");

        div.innerHTML = `
            <h3 onclick="openPopup(${index})" style="cursor:pointer;">
                💌 ${e.title}
            </h3>
            <button onclick="deleteEntry(${index})">🗑️ Delete</button>
        `;

        container.appendChild(div);
    });
}

// DELETE FUNCTION 💖
function deleteEntry(index) {
    let entries = JSON.parse(localStorage.getItem("entries"));
    entries.splice(index, 1);
    localStorage.setItem("entries", JSON.stringify(entries));
    displayEntries();
}

// POPUP
let popupPages = [];
let popupPageIndex = 0;

function openPopup(index) {
    let entries = JSON.parse(localStorage.getItem("entries"));
    let entry = entries[index];

    popupPages = entry.pages;
    popupPageIndex = 0;

    document.getElementById("popupTitle").innerText = entry.title;
    document.getElementById("popupTime").innerText = entry.time;

    showPopupPage();
    document.getElementById("popup").style.display = "block";
}

function showPopupPage() {
    document.getElementById("popupText").innerText = popupPages[popupPageIndex];
}

function nextPopupPage() {
    if (popupPageIndex < popupPages.length - 1) {
        popupPageIndex++;
        showPopupPage();
    }
}

function prevPopupPage() {
    if (popupPageIndex > 0) {
        popupPageIndex--;
        showPopupPage();
    }
}

function closePopup() {
    document.getElementById("popup").style.display = "none";
}

// INIT
loadPage();
displayEntries();

// MONTH
let now = new Date();
document.getElementById("month").innerText =
    "📅 " + now.toLocaleString('default', { month: 'long', year: 'numeric' });