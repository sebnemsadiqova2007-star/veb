// Bizim lokal film bazamız
const filmBazasi = [
    {
        ad: "Inception",
        janr: "Elmi-fantastika",
        poster: "https://image.tmdb.org/t/p/w500/edvkonvR6dYyRnL8p6T6pSEYQJI.jpg",
        video: "https://www.youtube.com/embed/YoHD9XEInc0?autoplay=1"
    },
    {
        ad: "Interstellar",
        janr: "Dram/Kosmos",
        poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6EJBQwOQvIn9qPYpM6A.jpg",
        video: "https://www.youtube.com/embed/zSWdZVtXT7E?autoplay=1"
    },
    {
        ad: "Joker",
        janr: "Dram/Cinayət",
        poster: "https://image.tmdb.org/t/p/w500/udDclpUhpVf1et0chljN1q1rzXf.jpg",
        video: "https://www.youtube.com/embed/zAGVQLHvwOY?autoplay=1"
    }
];

function filmAxtar() {
    const input = document.querySelector('.film input');
    const axtarisSozu = input.value.toLowerCase().trim();
    
    // Bazadan filmi tapırıq
    const tapilanFilm = filmBazasi.find(f => f.ad.toLowerCase() === axtarisSozu);

    if (tapilanFilm) {
        ekrandaGoster(tapilanFilm);
    } else {
        alert("Film tapılmadı! Bunları yoxla: Inception, Interstellar, Joker");
    }
}

function ekrandaGoster(film) {
    const anaDiv = document.querySelector('.film');
    
    // Səhifənin məzmununu film pleyeri ilə əvəz edirik
    anaDiv.innerHTML = `
        <div style="text-align:center; width: 100%; max-width: 800px; margin: auto;">
            <h2 style="color: white; margin-bottom: 10px;">${film.ad} (${film.janr})</h2>
            
            <div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; border-radius: 15px; box-shadow: 0 0 20px rgba(0,0,0,0.5);">
                <iframe 
                    style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;"
                    src="${film.video}" 
                    frameborder="0" 
                    allow="autoplay; encrypted-media" 
                    allowfullscreen>
                </iframe>
            </div>

            <br>
            <button onclick="location.reload()" style="padding: 10px 20px; background: darkred; color: white; border: none; border-radius: 5px; cursor: pointer;">
                ⬅ Geri Qayıt
            </button>
        </div>
    `;
}

// Düyməyə klik hadisəsini bağlayırıq
document.querySelector('.film button').addEventListener('click', filmAxtar);