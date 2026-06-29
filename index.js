var randomnumber1 = Math.floor(Math.random() * 6)+1;
var randomdiceimage = "dice" + randomnumber1 + ".png";
var randomimagesource = "images/" + randomdiceimage;
var image1 = document.querySelectorAll("img")[0];
// we use set attribute method first write which attribute we want to change and in this case its source 
//second one is what we want to change it to 
image1.setAttribute("src",randomimagesource);
var randomnumber2 = Math.floor(Math.random() * 6)+1;
var randomimagesource2 = "images/dice" + randomnumber2 + ".png";
var image2 = document.querySelectorAll("img")[1];
image2.setAttribute("src", randomimagesource2);

if (randomnumber1>randomnumber2){
    document.querySelector("h1").innerHTML ="player 1 wins 🎉"
}
else if (randomnumber2>randomnumber1){
    document.querySelector("h1").innerHTML ="player 2 wins 🎉"
}
else {
     document.querySelector("h1").innerHTML ="it's a draw 🎊 "
}
