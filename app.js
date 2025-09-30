let btn = document.getElementById("getAdvice");
let advice = document.getElementById("advice");

btn.onclick = function () {
  fetch("https://api.adviceslip.com/advice")
    .then(res => res.json())
    .then(data => {
      advice.innerText = '"' + data.slip.advice + '"';
    });
};
