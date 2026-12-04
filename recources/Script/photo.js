const hobbyPhotos = [
    "./recources/Images/Code Images/Tennis Pic.jpeg",
    "./recources/Images/Code Images/Set Costume Img.jpg",
    "./recources/Images/Code Images/Track Img.jpg",
    "./recources/Images/Code Images/Set Build Img.jpg",
    // Add more image paths here, separated by commas
];

let currentIndex = 0;
const photoElement = document.getElementById("hobby-image4");

if (photoElement) {
    photoElement.addEventListener("click", () => {
        currentIndex = (currentIndex + 1) % hobbyPhotos.length;
        photoElement.src = hobbyPhotos[currentIndex];
    });
}
