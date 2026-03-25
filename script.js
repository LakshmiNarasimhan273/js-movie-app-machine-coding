// 1. Our "API" Data (Simulating a real database)
    const movies = [
        { id: 1, title: "Inception", genre: "Sci-Fi", year: 2010 },
        { id: 2, title: "The Dark Knight", genre: "Action", year: 2008 },
        { id: 3, title: "Interstellar", genre: "Sci-Fi", year: 2014 },
        { id: 4, title: "John Wick", genre: "Action", year: 2014 }
    ];

    const container = document.getElementById('movie-container');

    // 2. MAP: Used to turn objects into HTML
    function displayMovies(data) {
        // If data is a single object (from .find), wrap it in an array so .map works
        const movieArray = Array.isArray(data) ? data : [data];
        
        container.innerHTML = movieArray.map(movie => `
            <div class="col-md-4">
                <div class="card h-100 shadow-sm">
                    <div class="card-body">
                        <h5 class="card-title">${movie.title}</h5>
                        <p class="card-text text-muted">${movie.genre} • ${movie.year}</p>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // 3. SHOW ALL (Basic Map)
    function showAll() {
        displayMovies(movies);
    }

    // 4. FILTER: Show only Action movies
    function filterAction() {
        const actionMovies = movies.filter(m => m.genre === "Action");
        displayMovies(actionMovies);
    }

    // 5. FIND: Locate one specific movie
    function findInception() {
        const found = movies.find(m => m.title === "Inception");
        
            displayMovies(found);
        
    }

    function searchMovie() {
        const userInput = document.getElementById('searchInput').value;
        
        // Use .find to look for a title that matches exactly (case-insensitive)
        const found = movies.find(m => m.title.toLowerCase() === userInput.toLowerCase());
        
        displayMovies(found);
    }

    // Initialize with all movies
    showAll();