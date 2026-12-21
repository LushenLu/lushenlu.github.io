// On load
window.onload = (e) => {
    const fullImage = document.querySelector("#fullImage");
    const fullImageView = document.querySelector("#fullImageView");
}

// Full view function
function fullView(imgLink, imgAlt) {
    fullImage.src = imgLink;
    fullImage.alt = imgAlt;
    fullImageView.style.display = "block";
}

// Close full view
function closeFullView() {
    fullImageView.style.display = "none";
}