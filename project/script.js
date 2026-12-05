const trails = [
    {
        name: "Mount Tamalpais Trail",
        type: "mountain",
        difficulty: "Challenging",
        description: "Steep climbs and rewarding views. Best for powerful e-bikes with good torque.",
        image: "images/tamalpais.jpg",
        recommendedBike: "Full-suspension mountain e-bike"
    },
    {
        name: "Golden Gate Park Loop",
        type: "urban",
        difficulty: "Easy",
        description: "Flat, scenic paths perfect for beginners and casual rides.",
        image: "images/ggpark.jpg",
        recommendedBike: "City or hybrid e-bike"
    },
    {
        name: "Marin Headlands",
        type: "mountain",
        difficulty: "Moderate",
        description: "Rolling hills with coastal views. Great for mid-range e-bikes.",
        image: "images/marin.jpg",
        recommendedBike: "Hardtail mountain e-bike"
    },
    {
        name: "Bay Trail – San Mateo",
        type: "urban",
        difficulty: "Easy",
        description: "Long flat trail along the bay. Ideal for longer rides.",
        image: "images/baytrail.jpg",
        recommendedBike: "Commuter or hybrid e-bike"
    }
];

function renderTrails(filter = "all") {
    const container = document.getElementById("trails-container");
    if (!container) return;

    const filtered = filter === "all" ? trails : trails.filter(function (trail) {
        return trail.type === filter;
    });

    let html = "";
    filtered.forEach(function (trail) {
        html += '<article class="card">';
        html += '<img src="' + trail.image + '" alt="' + trail.name + '" loading="lazy">';
        html += '<div class="card-content">';
        html += '<h3>' + trail.name + '</h3>';
        html += '<p><strong>Difficulty:</strong> ' + trail.difficulty + '</p>';
        html += '<p>' + trail.description + '</p>';
        html += '<p><strong>Recommended e-bike:</strong> ' + trail.recommendedBike + '</p>';
        html += '<button class="fav-btn" data-name="' + trail.name + '">Add to Favorites</button>';
        html += '</div></article>';
    });
    container.innerHTML = html;

    document.querySelectorAll(".fav-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
            addToFavorites(btn.getAttribute("data-name"));
        });
    });
}

function addToFavorites(trailName) {
    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    if (favorites.indexOf(trailName) !== -1) {
        alert(trailName + " is already in your favorites.");
        return;
    }
    favorites.push(trailName);
    localStorage.setItem("favorites", JSON.stringify(favorites));
    alert(trailName + " added to favorites!");
    renderFavorites();
}

function renderFavorites() {
    const favContainer = document.getElementById("favorites-list");
    if (!favContainer) return;
    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    if (favorites.length === 0) {
        favContainer.innerHTML = "<p>No favorite trails yet.</p>";
        return;
    }
    let html = "";
    favorites.forEach(function (name) {
        html += "<p>• " + name + "</p>";
    });
    favContainer.innerHTML = html;
}

document.addEventListener("DOMContentLoaded", function () {
    // Trails page
    if (document.getElementById("trails-container")) {
        renderTrails();
        renderFavorites();

        document.querySelectorAll(".filters button").forEach(function (btn) {
            btn.addEventListener("click", function () {
                document.querySelectorAll(".filters button").forEach(function (b) {
                    b.classList.remove("active");
                });
                btn.classList.add("active");
                renderTrails(btn.getAttribute("data-filter"));
            });
        });

        const clearBtn = document.getElementById("clear-favorites");
        if (clearBtn) {
            clearBtn.addEventListener("click", function () {
                localStorage.removeItem("favorites");
                renderFavorites();
            });
        }
    }

    // Membership form - stronger version
    const form = document.getElementById("membership-form");
    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();
            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const bikeType = document.getElementById("bikeType").value;
            const messageEl = document.getElementById("form-message");

            if (!name || !email || !bikeType) {
                messageEl.textContent = "Please fill in name, email, and bike type.";
                messageEl.style.color = "red";
                return;
            }

            messageEl.textContent = "Thank you, " + name + "! Your membership interest has been recorded. We will contact you at " + email + ".";
            messageEl.style.color = "#1B5E20";
            form.reset();
        });
    }
});