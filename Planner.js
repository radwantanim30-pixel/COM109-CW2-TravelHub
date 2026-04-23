const form = document.querySelector("form");
    const moodSelect = form.querySelectorAll("select")[2];

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const mood = moodSelect.value;

        if (mood === "Relax") {
            window.location.href = "bali.html";
        }
        else if (mood === "Adventure") {
            window.location.href = "zermett.html";
        }
        else if (mood === "Romantic") {
            window.location.href = "paris.html";
        }
        else if (mood === "Night Life") {
            window.location.href = "nyc.html";
        }
        else if (mood === "Culture") {
            window.location.href = "edinburgh.html";
        }
        else if (mood === "Luxury") {
            window.location.href = "Dubai.html";
        }
    });