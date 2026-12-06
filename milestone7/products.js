products_zone = document.querySelector("section");
search = document.querySelector("input");
sortbutton = document.querySelector("button");
overlay = document.querySelector(".modal-overlay");
box = document.querySelector(".modal-box");
let current; // for keeping track of which product the user is hovering over

function render_products(items) {
    if (items.length === 0) {
        products_zone.innerHTML = "No products match your search.";
    } else {
        products_zone.innerHTML = "";
        for (let i = items.length - 1; i >= 0; i--) {
            products_zone.innerHTML += `<section class = "product">
                <h2>${items[i].title}</h2>
                <img src = "img/${items[i].img_src}" alt = "${items[i].alt_text}">
            </section>`;
        }
    }
}

function render_search() {
    query = search.value.toLowerCase();

    if (sortbutton.textContent === "Sort A to Z") {
        render_products([...products].sort((a, b) => a.title.localeCompare(b.title)).filter(item => {
            return item.title.toLowerCase().includes(query);
        }));
    } else {
        render_products([...products].sort((a, b) => b.title.localeCompare(a.title)).filter(item => {
            return item.title.toLowerCase().includes(query);
        }));
    }
}

render_products([...products].sort((a, b) => b.title.localeCompare(a.title)));

search.addEventListener("input", function() {
    render_search();
})

sortbutton.addEventListener("click", function() {
    sortbutton.textContent = sortbutton.textContent === "Sort A to Z" ? "Sort Z to A" : "Sort A to Z";
    render_search();
})

products_zone.addEventListener("mouseover", function(event) {
    const item = event.target.closest(".product");
    if (!item) return;
    if (current) current.style.background = "";
    current = item;
    item.style.background = "#F8D0D1";
})

products_zone.addEventListener("mouseout", function() {
    if (current) current.style.background = "";
})

products_zone.addEventListener("click", function(event) {
    const item = event.target.closest(".product");
    if (!item) return;
    overlay.classList.add("open");
    const product_data = products.find(p => p.title === item.innerText);
    box.innerHTML = `
        <button id = "close-button" aria-label = "Close">×</button>
        <h2>a</h2>
        <img src = "img/worm.png" alt = "a">
        <p>a</p>
        <h2><a href = "img/worm.png" download>Download image ▷</a></h2>
    `;
/*
        <h2>${product_data.title}</h2>
        <img src = "img/${product_data.img_src}" alt = "${product_data.alt_text}">
        <p>${product_data.description}</p>
        <h2><a href = "img/${product_data.img_src}" download>Download image ▷</a></h2>
*/

    close_button = document.querySelector("button[id = 'close-button']");
    close_button.addEventListener("click", function() {
        overlay.classList.remove("open");
    })
})

window.addEventListener("keydown", function(event) {
    if (overlay.classList.contains("open") && event.key === "Escape") {
        overlay.classList.remove("open");
    }
})

window.addEventListener("click", function(event) {
    if (event.target === overlay) {
        overlay.classList.remove("open");
    }
})