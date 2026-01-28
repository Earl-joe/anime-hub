async function getAnimeDetails() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    if (!id) return;

    try {
        const response = await fetch(`/api/anime/${id}`);
        const anime = await response.json();

        displayAnime(anime);
        displaySimilarAnime();
    } catch (error) {
        console.error("Error loading anime", error);
    }
}

function displayAnime(anime) {
    document.getElementById("anime-details").innerHTML = `
        <div class="details-header">
            <div class="details-poster">
                <img src="${anime.images.jpg.image_url}" alt="${anime.title}">
            </div>

            <div class="details-info">
                <h1>${anime.title}</h1>

                <div class="details-meta">
                    <div class="rating-badge">
                        ⭐ ${anime.score || "N/A"}
                    </div>
                    <div class="meta-item">📅 ${anime.year || "Unknown"}</div>
                    <div class="meta-item">📺 ${anime.episodes || "?"} Episodes</div>
                    <div class="meta-item">${anime.status}</div>
                </div>

                <div class="details-tags">
                    ${anime.genres.map(g => `<span class="tag">${g.name}</span>`).join("")}
                </div>

                <div class="details-description">
                    <p>${anime.synopsis}</p>
                </div>
            </div>
        </div>
    `;

    document.title = `${anime.title} - Anime Hub`;
}

document.addEventListener("DOMContentLoaded", getAnimeDetails);


async function displaySimilarAnime() {
    const grid = document.getElementById("similar-grid");

    const response = await fetch("/api/trending-anime");
    const trending = await response.json();

    const similar = trending.slice(0, 6); // any 6 anime

    similar.forEach(a => {
        const div = document.createElement("div");
        div.className = "anime-card";
        div.onclick = () => window.location.href = `details.html?id=${anime.mal_id}`;

        div.innerHTML = `
            <img src="${a.images.jpg.image_url}">
            <h3>${a.title}</h3>
        `;

        grid.appendChild(div);
    });
}


// Initialize mobile menu (same as in script.js)
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    getAnimeDetails();
    initMobileMenu();
});

