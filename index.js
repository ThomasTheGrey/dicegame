
function randomSource() {
    var randomNumber1 = Math.floor(Math.random() * 6) + 1;
    var randomDiceImage = "dice" + randomNumber1 + ".png";
    return("images/" + randomDiceImage);
}

document.addEventListener("DOMContentLoaded", function() {
    var source1 = randomSource();
    var source2 = randomSource();
    
    document.querySelector(".img1").setAttribute("src", source1);
    document.querySelector(".img2").setAttribute("src", source2);
    if (source1 > source2) {
        document.querySelector("h1").textContent = "🚩 Player 1 Wins!";
    } else if (source2 > source1) {
        document.querySelector("h1").textContent = "Player 2 Wins! 🚩";
    } else {
        document.querySelector("h1").textContent = "It's a Draw!";
    }
    
    console.log("Neue Bilder:", img1Src, img2Src); // 🧠 Zum Testen in der Browser-Konsole

});
