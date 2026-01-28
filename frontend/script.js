async function fetchTrendingAnime() {
    try {
        const res = await fetch('/api/trending');
        const data = await res.json();
        return data.map(anime => ({
            id: anime.mal_id,
            title: anime.title,
            image: anime.images.jpg.large_image_url,
            rating: anime.score,
            episodesAired: anime.episodes || 0,
            totalEpisodes: anime.total_episodes || "?"  
            
        }));
    } catch (error) {
        console.error("Error fetching trending anime:", error);
        return [];
    }
}

async function fetchAiringAnime() {
    try {
        const res = await fetch('/api/airing');
        const data = await res.json();
        return data.map(anime => ({
            id: anime.mal_id,
            title: anime.title,
            image: anime.images.jpg.large_image_url,
            rating: anime.score,
            episodesAired: anime.episodes || 0,
            totalEpisodes: anime.total_episodes || "?"    
        }));
    } catch (error) {
        console.error("Error fetching airing anime:", error);
        return [];
    }
}

async function fetchGenreAnime(genreId) {
    try {
        const res = await fetch(`/api/genre/${genreId}`);
        const data = await res.json();

        return data.map(anime => ({
            id: anime.mal_id,
            title: anime.title,
            image: anime.images.jpg.large_image_url,
            rating: anime.score || "N/A",
           episodesAired: anime.episodes || 0,
            totalEpisodes: anime.total_episodes || "?" 
        }));
    } catch (error) {
        console.error("Error fetching genre anime:", error);
        return [];
    }
}


// Create anime card element
function createAnimeCard(anime) {
    const card = document.createElement('div');
    card.className = 'anime-card';

    // Clicking the card opens details page
    card.addEventListener('click', () => {
        window.location.href = `details.html?id=${anime.id}`;
    });

    card.innerHTML = `
        <div class="anime-image-wrapper">
            <img src="${anime.image}" alt="${anime.title}" loading="lazy">
            <button class="fav-btn" title="Add to favorites">❤️</button>
        </div>

        <div class="anime-info">
            <h3 class="anime-title">${anime.title}</h3>
            <p class="anime-episodes">
                ${anime.episodesAired} / ${anime.totalEpisodes} Episodes
            </p>
            <div class="anime-rating">
                <span class="star">⭐</span>
                <span>${anime.rating}</span>
            </div>
        </div>
    `;

    // Favorite button logic
    const favBtn = card.querySelector('.fav-btn');
    favBtn.addEventListener('click', async (e) => {
        e.stopPropagation(); // ⛔ prevent opening details page
        addToFavorites(anime.id);
    });

    return card;
}
async function addToFavorites(animeId) {
    // Check login status
    const auth = await fetch('/api/auth/status').then(res => res.json());

    if (!auth.loggedIn) {
        window.location.href = '/login.html';
        return;
    }

    await fetch('/api/favorites', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ animeId })
    });

    alert("Added to favorites ❤️");
}






// Populate anime grids
async function populateAnimeGrids() {
    const trendingGrid = document.getElementById('trending-grid');

    const trending = await fetchTrendingAnime();

    trending.forEach(anime => {
        trendingGrid.appendChild(createAnimeCard(anime));
    })
}

document.addEventListener('DOMContentLoaded', () => {
    populateAnimeGrids();
})

async function populateAiringGrids() {
    const airingGrid = document.getElementById('aring-grid');

    const airing = await fetchAiringAnime();

    airing.forEach(anime => {
        airingGrid.appendChild(createAnimeCard(anime));
    })
}

document.addEventListener('DOMContentLoaded', () => {
    populateAiringGrids();
})

async function populateGenreGrids() {
    const actionGrid = document.getElementById("action-grid");
    const romanceGrid = document.getElementById("romance-grid");
    const comedyGrid = document.getElementById("comedy-grid");

  const action = (await fetchGenreAnime(1)).slice(0, 6);
const romance = (await fetchGenreAnime(22)).slice(0, 6);
const comedy = (await fetchGenreAnime(4)).slice(0, 6);


    action.forEach(anime => actionGrid.appendChild(createAnimeCard(anime)));
    romance.forEach(anime => romanceGrid.appendChild(createAnimeCard(anime)));
    comedy.forEach(anime => comedyGrid.appendChild(createAnimeCard(anime)));
}
document.addEventListener('DOMContentLoaded', () => {
    populateGenreGrids();
})

const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

// SMALL DELAY to prevent too many requests
let typingTimer;

searchInput.addEventListener("input", () => {
    clearTimeout(typingTimer);

    let query = searchInput.value.trim();

    if (query === "") {
        searchResults.style.display = "none";
        return;
    }

    typingTimer = setTimeout(() => {
        fetchSearch(query);
    }, 300); // call after 300ms stop typing
});

async function fetchSearch(query) {
    try {
        const response = await fetch(`/search?q=${query}`);
        const data = await response.json();

        displaySearchResults(data.data);
    } catch (error) {
        console.log("Search error:", error);
    }
}

function displaySearchResults(results) {
    searchResults.innerHTML = "";

    if (!results || results.length === 0) {
        searchResults.style.display = "none";
        return;
    }

    results.forEach(anime => {
        const div = document.createElement("div");
        div.classList.add("search-item");
        div.textContent = anime.title;

        div.addEventListener("click", () => {
            window.location.href = `details.html?id=${anime.mal_id}`;
        });

        searchResults.appendChild(div);
    });

    searchResults.style.display = "block";
}



// Smooth scroll for navigation links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Mobile menu toggle
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

// Genre card interactions
function initGenreCards() {
    document.querySelectorAll('.genre-card').forEach(card => {
        card.addEventListener('click', function() {
            const genre = this.dataset.genre;
            // Add animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
            // In a real app, this would filter anime by genre
            console.log(`Filtering by genre: ${genre}`);
        });
    });
}

// Intersection Observer for animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe anime cards
    document.querySelectorAll('.anime-card, .genre-card, .download-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    populateAnimeGrids();
    initSmoothScroll();
    initMobileMenu();
    initGenreCards();
    initScrollAnimations();

    // Hero button scroll
    const exploreBtn = document.querySelector('.hero .glass-btn');
    if (exploreBtn) {
        exploreBtn.addEventListener('click', () => {
            document.getElementById('trending').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }
});

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        const heroContent = hero.querySelector('.hero-content');
        const heroAnime = hero.querySelector('.hero-anime');
        if (heroContent && heroAnime) {
            heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
            heroAnime.style.transform = `translateY(${scrolled * 0.2}px)`;
        }
    }
});

