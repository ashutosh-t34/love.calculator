function calculateLove() {

  var name1 = document.getElementById("name1").value;
  var name2 = document.getElementById("name2").value;

  if (name1 === "" || name2 === "") {
    alert("Please enter both names ❤️");
    return;
  }

  var loveScore = Math.floor(Math.random() * 100) + 1;

  document.getElementById("result").innerHTML =
    name1 + " ❤️ " + name2 + " = " + loveScore + "%";
}
if (loveScore > 80) {
  message = "Perfect Match 💕";
} else if (loveScore > 50) {
  message = "Good compatibility 😊";
} else {
  message = "Need more understanding 😅";
}
function showHeart() {
  var heart = document.querySelector(".heart");
  heart.style.opacity = "1";

  setTimeout(function () {
    heart.style.opacity = "0";
  }, 2000);
}
