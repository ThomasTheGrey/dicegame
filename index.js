
function randomSource() {
    var randomNumber1 = Math.floor(Math.random() * 6) + 1;
    var randomDiceImage = "dice" + randomNumber1 + ".png";
    return("images/" + randomDiceImage);
}

document.addEventListener("DOMContentLoaded", function() {
    document.querySelector(".img1").setAttribute("src", randomSource());
    document.querySelector(".img2").setAttribute("src", randomSource());
    document.querySelector("h1").textContent = "Let's Play!";

});
