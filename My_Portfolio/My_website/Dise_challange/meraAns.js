random_no1 = Math.random()

approx_no1 = Math.floor(random_no1 *6 + 1)
console.log(approx_no1)

// Agar poori htmlchange karani hai to 'outerHTML' likho. and agar kuch bhi tag kke ander ka change karana ho to 'innerHTML' likho
// YE BOHO LAMBA APPROACH HAI. MAM KA APPROACH IS BEST.
// Pahala Image Change Karane Ke Liye.
if (approx_no1 == 1) {
    document.querySelector(".image1").setAttribute("src", "images/dice4.png")    
}
else if (approx_no1 == 2) {
    document.querySelector(".image1").setAttribute("src", "images/dice2.png")    
}
else if (approx_no1 == 3) {
    document.querySelector(".image1").setAttribute("src", "images/dice3.png")
}
else if (approx_no1 == 4) {
    document.querySelector(".image1").setAttribute("src", "images/dice4.png")
}
else if (approx_no1 == 5) {
    document.querySelector(".image1").setAttribute("src", "images/dice5.png")
}
else {
    document.querySelector(".image1").setAttribute("src", "images/dice6.png")
}



// Dusari Image Change Karane Ke Liye.
random_no2 = Math.random()
approx_no2 = Math.floor(random_no2 * 6 + 1)
console.log(approx_no2)
// console.log(document.querySelector(".image1").getAttribute("src"))

if (approx_no2 == 1) {
    document.querySelector(".image2").setAttribute("src", "images/dice4.png")
}
else if (approx_no2 == 2) {
    document.querySelector(".image2").setAttribute("src", "images/dice2.png")
}
else if (approx_no2 == 3) {
    document.querySelector(".image2").setAttribute("src", "images/dice3.png")
}
else if (approx_no2 == 4) {
    document.querySelector(".image2").setAttribute("src", "images/dice4.png")
}
else if (approx_no2 == 5) {
    document.querySelector(".image2").setAttribute("src", "images/dice5.png")
}
else {
    document.querySelector(".image2").setAttribute("src", "images/dice6.png")
}




// Web Page Me Upar ka text Change Karane Ke Liye
if (approx_no1 == approx_no2) {
    document.querySelector(".container").firstElementChild.textContent = "Draw"
}
else if (approx_no1 > approx_no2) {
    document.querySelector(".container").firstElementChild.textContent = "Player 1 Win"
}
else  {
    document.querySelector("h1").innerHTML = "Player 2 Wins! 🚩"; // ye jada sahi hai , Here textContent jada shi hai kyo ki text hi change karana hai na.
}



















































// document.getElementsByClassName("dice")[0].lastElementChild.innerHTML = '<img class="image1" src="images/dice2.png"/>'
