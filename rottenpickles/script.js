// 1. Mobilmeny
const menuBtn = document.getElementById("menuBtn");
const mainNav = document.getElementById("mainNav");

menuBtn.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", isOpen);
});

// 2. Genrefilter
const genreBtns = document.querySelectorAll(".genre-btn");
const movieCards = document.querySelectorAll(".movie-card");

genreBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    genreBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const selected = btn.dataset.genre;

    movieCards.forEach((card) => {
      if (selected === "all" || card.dataset.genre === selected) {
        card.style.display = "flex";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// 3. Sökfält
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();

  movieCards.forEach((card) => {
    const title = card.dataset.title.toLowerCase();
    card.style.display = title.includes(query) ? "flex" : "none";
  });
});

// 4. Watchlist-knapp
const watchlistBtns = document.querySelectorAll(".watchlist-btn");

watchlistBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("saved");
    btn.textContent = btn.classList.contains("saved") ? "✓ Saved" : "+ Watchlist";
  });
});

// 5. Kommentarsformulär (recension.html)
const commentForm = document.getElementById("commentForm");
const commentList = document.getElementById("commentList");

if (commentForm && commentList) {
  commentForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("commentName").value.trim();
    const text = document.getElementById("commentText").value.trim();

    if (!name || !text) return;

    const item = document.createElement("div");
    item.className = "comment-item";
    item.innerHTML = `<strong></strong><p></p>`;
    item.querySelector("strong").textContent = name;
    item.querySelector("p").textContent = text;

    commentList.prepend(item);
    commentForm.reset();
  });
}

