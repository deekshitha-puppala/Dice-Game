
var randomNumber1 = Math.random();
randomNumber1 = Math.floor(randomNumber1 * 6) + 1;
var randomDiceImage = "dice" + randomNumber1 + ".png";
var randomImageSrc =  "images/" + randomDiceImage;
var image1 = document.querySelectorAll("img")[0].setAttribute("src", randomImageSrc);


var randomNumber2 = Math.floor(Math.random() * 6) + 1;
var randomDiceImage2 = "dice" + randomNumber2 + ".png";
var randomImageSrc2 = "images/" + randomDiceImage2;
var image2 = document.querySelectorAll("img")[1].setAttribute("src", randomImageSrc2);


if(randomNumber1 > randomNumber2) {
    document.querySelector("h1").innerHTML = "Player1 wins!!🚩";
} else if (randomNumber2 > randomNumber1) {
    document.querySelector("h1").innerHTML = "🚩Player2 wins!!";
}
else {
    document.querySelector("hi").innerHTML = "Draw!";
}
