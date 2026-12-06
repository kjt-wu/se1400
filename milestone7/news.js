news_zone = document.querySelector("section");
search = document.querySelector("input");
sortbutton = document.querySelector("button");

function render_news(items) {
    if (items.length === 0) {
        news_zone.innerHTML = "No news matches your search.";
    } else {
        news_zone.innerHTML = "";
        for (let i = items.length - 1; i >= 0; i--) {
            news_zone.innerHTML += `<section class = "news">
                <h2>${items[i].title}</h2>
                <h6>${items[i].date.toDateString()}</h6>
                <img src = "img/${items[i].img_src}" alt = "${items[i].img_caption}">
                ${items[i].content}
            </section>`;
        }
    }
}

function render_search() {
    query = search.value.toLowerCase();

    if (sortbutton.textContent === "Sort oldest to newest") {
        render_news([...news_items].sort((a, b) => a.date - b.date).filter(item => {
            return item.title.toLowerCase().includes(query) || item.content.toLowerCase().includes(query);
        }));
    } else {
        render_news([...news_items].sort((a, b) => b.date - a.date).filter(item => {
            return item.title.toLowerCase().includes(query) || item.content.toLowerCase().includes(query);
        }));
    }
}

render_news(news_items);

search.addEventListener("input", function() {
    render_search();
})

sortbutton.addEventListener("click", function() {
    sortbutton.textContent = sortbutton.textContent === "Sort oldest to newest" ? "Sort newest to oldest" : "Sort oldest to newest";
    render_search();
})