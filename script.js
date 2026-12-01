
const search = document.getElementById("search");

const movies = document.querySelectorAll(".movie");

const buttons = document.querySelectorAll(
    ".categories button"
);

let selectedCategory = "All";

// FILTER MOVIES

function filterMovies() {

    const searchText = search.value.toLowerCase();

    movies.forEach(movie => {

        const title = movie.querySelector("h3")
            .textContent.toLowerCase();

        const category = movie.dataset.category;

        const matchesSearch = title.includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            category === selectedCategory;

        movie.style.display =
            matchesSearch && matchesCategory
                ? ""
                : "none";

    });
}

// SEARCH FUNCTION

search.addEventListener("input", filterMovies);

// CATEGORY BUTTONS

buttons.forEach(button => {

    button.addEventListener("click", () => {

        selectedCategory = button.dataset.category;

        buttons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        filterMovies();

    });

});

