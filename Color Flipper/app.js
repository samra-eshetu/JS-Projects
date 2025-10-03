const colors = ["green", "red", "rgba(133,122,200)", "#f15025"];
const btn = document.getElementById("btn");
const color = document.querySelector(".color");

btn.addEventListener("click", function () {
    //get a random number between 0-3 colors[]
    const randomNumber = getRandomNumber();
    //console.log(randomNumber);
    document.body.style.backgroundColor = colors[randomNumber];
    color.textContent = colors[randomNumber];
});
//For finding the random number with the closest integer 
function getRandomNumber() {
    return Math.floor(Math.random() * colors.length);
}
