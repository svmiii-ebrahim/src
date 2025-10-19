const BTNchange = document.getElementById("changeBtn");
const araemessage = document.getElementById("message");
BTNchange.addEventListener("click", changeing);

function changeing() {
  const BTNinput = document
    .getElementById("weatherInput")
    .value.toLowerCase()
    .trim();

  switch (BTNinput) {
    case "sunny":
      araemessage.innerText = "It is a bright and sunny day!";
      document.body.style.backgroundImage =
        "url('https://images.pexels.com/photos/1198507/pexels-photo-1198507.jpeg')";
      document.body.style.backgroundSize = "cover";
      document.body.style.backgroundPosition = "center";
      break;
    case "cloudy":
      araemessage.innerText = "A calm and cloudy day!";
      document.body.style.backgroundImage =
        "url('https://images.pexels.com/photos/7919/pexels-photo.jpg')";
      document.body.style.backgroundSize = "cover";
      document.body.style.backgroundPosition = "center";
      break;
    case "rainy":
      araemessage.innerText = "Don't forget your umbrella!";
      document.body.style.backgroundImage =
        "url('https://images.pexels.com/photos/1250672/pexels-photo-1250672.jpeg')";
      document.body.style.backgroundSize = "cover";
      document.body.style.backgroundPosition = "center";
      break;
    default:
      araemessage.innerText = "Please enter: sunny, cloudy, or rainy";
      document.body.style.backgroundImage = "none";
  }
}
