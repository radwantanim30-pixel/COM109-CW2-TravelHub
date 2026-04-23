
const container = document.getElementById("scrollContainer");

function scrollToLeft() {
    container.scrollBy({
        left: -300,
        behavior: "smooth"
    });
}

function scrollRight() {
    container.scrollBy({
        left: 300,
        behavior: "smooth"
    });
}
