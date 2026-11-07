let watchlist = JSON.parse(localStorage.getItem('watchlist')) || [];
let watchHistory = JSON.parse(localStorage.getItem('watchHistory')) || [];
let searchTimer = null;

document.getElementById('apiKey').value = localStorage.getItem('omdbApiKey') || '';
document.getElementById('apiKey').addEventListener('change', (e) => {
    localStorage.setItem('omdbApiKey', e.target.value.trim());
});

function handleTyping(e) {
    clearTimeout(searchTimer);
    const query = e.target.value.trim();
    const resultsSection = document.getElementById('searchResultsSection');

    if (query.length < 2) {
        resultsSection.style.display = 'none';
        return;
    }

    // Wait 300ms after user stops typing before making API call
    searchTimer = setTimeout(() => {
        searchMovies(query);
    }, 300);
}

async function searchMovies(query) {
    const apiKey = localStorage.getItem('omdbApiKey');
    const resultsSection = document.getElementById('searchResultsSection');
    const resultsGrid = document.getElementById('searchResultsGrid');

    if (!apiKey) return;

    try {
        const response = await fetch(`https://www.omdbapi.com/?s=${encodeURIComponent(query)}&apikey=${apiKey}`);
        const data = await response.json();

        if (data.Response === "False") {
            resultsSection.style.display = 'none';
            return;
        }

        resultsGrid.innerHTML = '';
        data.Search.forEach(movie => {
            const posterImg = movie.Poster !== "N/A" ? movie.Poster : 'https://via.placeholder.com/150x220/161b22/ffffff?text=No+Poster';
            resultsGrid.innerHTML += `
                <div class="movie-card">
                    <img src="${posterImg}" alt="${movie.Title}">
                    <div>
                        <h4>${movie.Title}</h4>
                        <p>${movie.Year}</p>
                    </div>
                    <button class="btn-add" onclick="addMovieToWatchlist('${movie.imdbID}')">Add to Watchlist</button>
                </div>
            `;
        });

        resultsSection.style.display = 'block';
    } catch (error) {
        console.error('Error searching movie data:', error);
    }
}

async function addMovieToWatchlist(imdbID) {
    const apiKey = localStorage.getItem('omdbApiKey');
    try {
        const response = await fetch(`https://www.omdbapi.com/?i=${imdbID}&apikey=${apiKey}`);
        const data = await response.json();

        if (data.Response === "False") return alert('Could not fetch movie details.');

        if (watchlist.some(m => m.imdbID === imdbID)) {
            alert('This movie is already in your watchlist!');
            return;
        }

        const movie = {
            id: Date.now(),
            imdbID: data.imdbID,
            title: data.Title,
            poster: data.Poster !== "N/A" ? data.Poster : 'https://via.placeholder.com/150x220/161b22/ffffff?text=No+Poster',
            genres: data.Genre ? data.Genre.split(', ') : ['Uncategorized']
        };

        watchlist.push(movie);
        saveAndRender();

        document.getElementById('searchResultsSection').style.display = 'none';
        document.getElementById('movieInput').value = '';
    } catch (error) {
        alert('Error adding movie.');
    }
}

function markAsWatched(id) {
    const index = watchlist.findIndex(m => m.id === id);
    if (index !== -1) {
        const [watchedMovie] = watchlist.splice(index, 1);
        watchedMovie.watchedAt = new Date().toLocaleDateString();
        watchHistory.push(watchedMovie);
        saveAndRender();
    }
}

function deleteMovie(id, fromHistory = false) {
    if (fromHistory) {
        watchHistory = watchHistory.filter(m => m.id !== id);
    } else {
        watchlist = watchlist.filter(m => m.id !== id);
    }
    saveAndRender();
}

function saveAndRender() {
    localStorage.setItem('watchlist', JSON.stringify(watchlist));
    localStorage.setItem('watchHistory', JSON.stringify(watchHistory));
    render();
}

function render() {
    const watchlistGrid = document.getElementById('watchlistGrid');
    watchlistGrid.innerHTML = watchlist.length === 0 ? '<p style="color:#8b949e;">No movies in watchlist.</p>' : '';
    watchlist.forEach(movie => {
        watchlistGrid.innerHTML += `
            <div class="movie-card">
                <img src="${movie.poster}" alt="${movie.title}">
                <div>
                    <h4>${movie.title}</h4>
                    <p>${movie.genres.join(', ')}</p>
                </div>
                <div class="card-buttons">
                    <button class="btn-watch" onclick="markAsWatched(${movie.id})">Mark Watched</button>
                    <button class="btn-delete" onclick="deleteMovie(${movie.id})">Remove</button>
                </div>
            </div>
        `;
    });

    const genreContainer = document.getElementById('genreContainer');
    genreContainer.innerHTML = '';
    const genresMap = {};

    watchlist.forEach(movie => {
        movie.genres.forEach(genre => {
            if (!genresMap[genre]) genresMap[genre] = [];
            genresMap[genre].push(movie);
        });
    });

    if (Object.keys(genresMap).length === 0) {
        genreContainer.innerHTML = '<p style="color:#8b949e;">No categorized movies yet.</p>';
    } else {
        for (const [genre, movies] of Object.entries(genresMap)) {
            genreContainer.innerHTML += `
                <div class="genre-section">
                    <h3>${genre}</h3>
                    <ul>${movies.map(m => `<li>${m.title}</li>`).join('')}</ul>
                </div>
            `;
        }
    }

    const historyList = document.getElementById('historyList');
    let historyHTML = watchHistory.length === 0 ? '<li style="color:#8b949e;">No watched history yet.</li>' : '';
    watchHistory.forEach(movie => {
        historyHTML += `
            <li>
                <span><strong>${movie.title}</strong> <small style="color:#8b949e;">(Watched on ${movie.watchedAt})</small></span>
                <button class="btn-delete" style="padding: 5px 10px; font-size: 12px;" onclick="deleteMovie(${movie.id}, true)">Delete</button>
            </li>
        `;
    });
    historyList.innerHTML = historyHTML;
}

render();