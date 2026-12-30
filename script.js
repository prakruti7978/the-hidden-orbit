
const starsContainer = document.getElementById("stars");

// Create 120 twinkling stars
for (let i = 0; i < 120; i++) {
    const star = document.createElement("div");
    star.classList.add("star");

    const size = Math.random() * 3 + 1;

    star.style.width = size + "px";
    star.style.height = size + "px";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 3 + "s";

    starsContainer.appendChild(star);
}

// Page 1 to Page 2
document.getElementById("beginButton").addEventListener("click", function () {
    const openingScreen = document.querySelector(".opening-screen");
    const secondScreen = document.getElementById("secondScreen");

    openingScreen.classList.add("fade-out");

    setTimeout(function () {
        openingScreen.style.display = "none";
        secondScreen.classList.add("active");
    }, 1000);
});

// Page 2 to Page 3
document.getElementById("pageThreeButton").addEventListener("click", function () {
    const secondScreen = document.getElementById("secondScreen");
    const thirdScreen = document.getElementById("thirdScreen");

    secondScreen.style.opacity = "0";

    setTimeout(function () {
        secondScreen.classList.remove("active");
        secondScreen.style.display = "none";
        thirdScreen.classList.add("active");
    }, 1000);
});

// Page 3 to Page 4
document.getElementById("pageFourButton").addEventListener("click", function () {
    const thirdScreen = document.getElementById("thirdScreen");
    const fourthScreen = document.getElementById("fourthScreen");

    thirdScreen.style.opacity = "0";

    setTimeout(function () {
        thirdScreen.classList.remove("active");
        thirdScreen.style.display = "none";
        fourthScreen.classList.add("active");
    }, 1000);
});

// Open the letter
document.getElementById("envelope").addEventListener("click", function () {
    document.getElementById("letterScene").classList.add("open");
});

// Close the letter and show Page 5 button
document.getElementById("closeLetterButton").addEventListener("click", function () {
    const letterScene = document.getElementById("letterScene");
    const pageFiveButton = document.getElementById("pageFiveButton");

    letterScene.classList.remove("open");

    setTimeout(function () {
        pageFiveButton.classList.add("show");
        pageFiveButton.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }, 1000);
});

// Page 4 to Page 5
document.getElementById("pageFiveButton").addEventListener("click", function () {
    const fourthScreen = document.getElementById("fourthScreen");
    const fifthScreen = document.getElementById("fifthScreen");

    fourthScreen.style.opacity = "0";

    setTimeout(function () {
        fourthScreen.classList.remove("active");
        fourthScreen.style.display = "none";

        fifthScreen.classList.add("active");
    }, 1000);
});

