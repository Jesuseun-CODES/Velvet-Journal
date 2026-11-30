// CONTACT FORM
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        alert("Thank you for contacting Velvet Journal! 💜");

        contactForm.reset();
    });
}


// LOGIN FORM
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        alert("Welcome to Velvet Journal! Login functionality will be available soon. 💜");

        loginForm.reset();
    });
}

// NEWSLETTER FORM

const newsletterForm = document.getElementById("newsletterForm");

if (newsletterForm) {
    newsletterForm.addEventListener("submit", function(event) {
        event.preventDefault();

        alert("Thank you for subscribing to Velvet Journal! 💜");

        newsletterForm.reset();
    });
}

// BACK TO TOP BUTTON

const backToTop = document.getElementById("backToTop");

if (backToTop) {
    window.addEventListener("scroll", function() {
        if (window.scrollY > 300) {
            backToTop.style.display = "block";
        } else {
            backToTop.style.display = "none";
        }
    });

    backToTop.addEventListener("click", function() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// DARK MODE

// DARK MODE

const darkModeToggle = document.getElementById("darkModeToggle");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
}

if (darkModeToggle) {
    darkModeToggle.textContent =
        document.body.classList.contains("dark-mode") ? "☀️" : "🌙";

    darkModeToggle.addEventListener("click", function() {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("theme", "dark");
            darkModeToggle.textContent = "☀️";
        } else {
            localStorage.setItem("theme", "light");
            darkModeToggle.textContent = "🌙";
        }
    });
}

// LOGIN PAGE DARK MODE

const loginDarkMode = document.getElementById("loginDarkMode");

if (loginDarkMode) {
    loginDarkMode.addEventListener("click", function() {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            loginDarkMode.textContent = "☀️";
        } else {
            loginDarkMode.textContent = "🌙";
        }
    });
}

// LOADING SCREEN

window.addEventListener("load", function() {
    const loader = document.getElementById("loader");

    if (loader) {
        loader.style.opacity = "0";

        setTimeout(function() {
            loader.style.display = "none";
        }, 500);
    }
});

// IMAGE GALLERY LIGHTBOX

const galleryImages = document.querySelectorAll(".gallery-container img");
const imageLightbox = document.getElementById("imageLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");

galleryImages.forEach(function(image) {
    image.style.cursor = "pointer";

    image.addEventListener("click", function() {
        imageLightbox.style.display = "flex";
        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;
    });
});

if (closeLightbox) {
    closeLightbox.addEventListener("click", function() {
        imageLightbox.style.display = "none";
    });
}

if (imageLightbox) {
    imageLightbox.addEventListener("click", function(event) {
        if (event.target === imageLightbox) {
            imageLightbox.style.display = "none";
        }
    });
}

// MOBILE MENU

const menuToggle = document.getElementById("menuToggle");

if (menuToggle) {
    menuToggle.addEventListener("click", function() {
        document.querySelector("nav").classList.toggle("nav-open");

        menuToggle.textContent =
            document.querySelector("nav").classList.contains("nav-open")
            ? "✕" : "☰";
    });
}

document.querySelectorAll("nav ul a").forEach(function(link) {
    link.addEventListener("click", function() {
        document.querySelector("nav").classList.remove("nav-open");
        if (menuToggle) {
            menuToggle.textContent = "☰";
        }
    });
});

// ARTICLE SEARCH AND CATEGORY FILTERS

const articleSearch = document.getElementById("articleSearch");
const searchButton = document.getElementById("searchButton");
const filterButtons = document.querySelectorAll(".filter-btn");
const blogCards = document.querySelectorAll(".blog-card");

let activeCategory = "all";

function updateArticles() {
    const searchTerm = articleSearch
        ? articleSearch.value.toLowerCase() : "";

    blogCards.forEach(function(card) {
        const text = card.textContent.toLowerCase();
        const category = card.dataset.category;

        const matchesSearch = text.includes(searchTerm);
        const matchesCategory =
            activeCategory === "all" || category === activeCategory;

        card.style.display =
            matchesSearch && matchesCategory ? "" : "none";
    });
}

if (articleSearch) {
    articleSearch.addEventListener("input", updateArticles);
}

if (searchButton) {
    searchButton.addEventListener("click", updateArticles);
}

filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        activeCategory = button.dataset.filter;

        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        updateArticles();
    });
});

// READING PROGRESS BAR

window.addEventListener("scroll", function() {
    const progress = document.getElementById("readingProgress");

    if (progress) {
        const scrollable =
            document.documentElement.scrollHeight - window.innerHeight;

        const percentage =
            scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;

        progress.style.width = percentage + "%";
    }
});

// SHARE ARTICLE

function shareArticle() {
    if (navigator.share) {
        navigator.share({
            title: document.title,
            url: window.location.href
        });
    } else {
        navigator.clipboard.writeText(window.location.href);
        alert("Article link copied!");
    }
}

// ARTICLE COMMENTS

const commentForm = document.getElementById("commentForm");

if (commentForm) {
    commentForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("commentName").value.trim();
        const message = document.getElementById("commentText").value.trim();

        if (!name || !message) return;

        const comment = document.createElement("div");
        comment.className = "comment";

        const heading = document.createElement("h4");
        heading.textContent = name;

        const paragraph = document.createElement("p");
        paragraph.textContent = message;

        comment.appendChild(heading);
        comment.appendChild(paragraph);

        document.getElementById("commentList").appendChild(comment);

        commentForm.reset();
    });
}
