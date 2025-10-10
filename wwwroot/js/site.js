// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

// Write your JavaScript code.

const backgroundImages = [
    "url('../antony-bec-nD9tEn63suc-unsplash.jpg')",
    "url('../flowers-background-img.jpg')",
    "url('../tania-miron-M8rUWepujF8-unsplash.jpg')",
    "url('../sharissa-johnson-Yis49IPlFws-unsplash.jpg')"
]
var currentBackgroundIndex = 0;


function main() {
}

async function fetchAPI(url) {
    const response = await fetch(url);
    return response.json(); // Parse JSON directly
}

function getCurrTimeHHMM() {
    const now = new Date();
    const hour = now.getHours().toString().padStart(2, '0');
    const minute = now.getMinutes().toString().padStart(2, '0');
    return `${hour}:${minute}`;
}

document.getElementById("searchButton").addEventListener("click", async function () {
    
    // Get the search query from the input field
    var queryInput = document.getElementById("query");
    var query = queryInput.value;
    // Call Google Custom Search API
    var response = await fetchAPI(`https://customsearch.googleapis.com/customsearch/v1?key=AIzaSyA0KNarW8E2LfNxIZmZhDXA5EjRmYUvgKs&cx=8226fbb1864b74824&q=${encodeURIComponent(query)}`);
    

    const searchResultsDiv = document.getElementById("searchResults");
    searchResultsDiv.style.visibility = "visible";
    searchResultsDiv.innerHTML = ""; // Clear previous results
    if (response.items) {
        for (const result of response.items) {
            //add result title as "h3" element
            var title = result.htmlTitle;
            const titleElement = document.createElement("h3");
            titleElement.innerHTML = title;
            searchResultsDiv.append(titleElement);
            //add result link as "a" element
            var link = result.link;
            var displayLink = result.displayLink;
            const linkElement = document.createElement("a");
            linkElement.href = link;
            linkElement.textContent = displayLink;
            searchResultsDiv.append(linkElement);
            //add result summary as "p" element
            var snippet = result.htmlSnippet;
            const snippetElement = document.createElement("p");
            snippetElement.innerHTML = snippet;
            searchResultsDiv.append(snippetElement);
        }
    }
    
});

document.getElementById("timeButton").addEventListener("click", function () {
    const timeDiv = document.getElementById("time");
    var timeElement = document.createElement("p");
    timeElement.innerHTML = getCurrTimeHHMM();
    timeDiv.append(timeElement);
    timeDiv.style.visibility = "visible";
    $("#time").dialog({
        position: { my: "right top", at: "right top", of: window },
    });
});

document.getElementById("feelinLuckyButton").addEventListener("click", async function () {
    var queryInput = document.getElementById("query");
    var query = queryInput.value;
    var response = await fetchAPI(`https://customsearch.googleapis.com/customsearch/v1?key=AIzaSyA0KNarW8E2LfNxIZmZhDXA5EjRmYUvgKs&cx=8226fbb1864b74824&q=${encodeURIComponent(query)}`);
    window.location.href = response.items[0].link;
});

document.getElementById("titleBox").addEventListener("click", function () {
    var body = document.getElementsByTagName("body")[0];
    body.style.backgroundImage = backgroundImages[currentBackgroundIndex];
    currentBackgroundIndex = (currentBackgroundIndex + 1) % backgroundImages.length;
});

