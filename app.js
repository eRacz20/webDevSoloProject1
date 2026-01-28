let movies = [];

function loadMovies() {
    const stored = localStorage.getItem("movies");

    if (stored) {
        movies = JSON.parse(stored);
    } else {
        movies = createStarterMovies();
        saveMovies();
    }
}

function saveMovies() {
    localStorage.setItem("movies", JSON.stringify(movies));
}


function createStarterMovies() {
    let starter = [];

    for (let i = 1; i <= 30; i++) {
        starter.push({
            id: Date.now() + i,
            title: "Movie " + i,
            genre: "Drama",
            year: 2000 + (i % 20),
            rating: (i % 10) + 1
        });
    }

    return starter;
}



function renderMovies() {
    const table = document.getElementById("movieTable");
    table.innerHTML = "";

    movies.forEach(movie => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${movie.title}</td>
            <td>${movie.genre}</td>
            <td>${movie.year}</td>
            <td>${movie.rating}</td>
            <td>
                <button onclick="editMovie(${movie.id})">Edit</button>
                <button onclick="deleteMovie(${movie.id})">Delete</button>
            </td>
        `;

        table.appendChild(row);
    });

    updateStats();
}


document.getElementById("movieForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const id = document.getElementById("movieId").value;
    const title = document.getElementById("title").value;
    const genre = document.getElementById("genre").value;
    const year = Number(document.getElementById("year").value);
    const rating = Number(document.getElementById("rating").value);

    if (id) {
        // UPDATE
        const movie = movies.find(m => m.id == id);
        movie.title = title;
        movie.genre = genre;
        movie.year = year;
        movie.rating = rating;
    } else {
        // CREATE
        movies.push({
            id: Date.now(),
            title,
            genre,
            year,
            rating
        });
    }

    saveMovies();
    renderMovies();
    this.reset();
    document.getElementById("movieId").value = "";
});



function deleteMovie(id) {
    if (!confirm("Are you sure you want to delete this movie?")) {
        return;
    }

    movies = movies.filter(movie => movie.id !== id);
    saveMovies();
    renderMovies();
}


function editMovie(id) {
    const movie = movies.find(m => m.id === id);

    document.getElementById("movieId").value = movie.id;
    document.getElementById("title").value = movie.title;
    document.getElementById("genre").value = movie.genre;
    document.getElementById("year").value = movie.year;
    document.getElementById("rating").value = movie.rating;
}


function updateStats() {
    document.getElementById("totalMovies").textContent = movies.length;

    const avg =
        movies.reduce((sum, movie) => sum + movie.rating, 0) / movies.length;

    document.getElementById("avgRating").textContent = avg.toFixed(1);
}

loadMovies();
renderMovies();
