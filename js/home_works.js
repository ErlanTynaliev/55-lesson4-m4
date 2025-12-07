const gmailInput = document.querySelector("#gmail_input");
const gmailBtn = document.querySelector("#gmail_button");
const gmailResult = document.querySelector("#gmail_result");

const regex = /[a-zA-Z0-9._-]+\@[a-zA-Z]+\.[a-zA-Z]{2,}/;

gmailBtn.addEventListener("click", () => {
  if (gmailInput.value.match(regex)) {
    gmailResult.style.color = "green";
    gmailResult.textContent = "WWW";
  } else {
    gmailResult.style.color = "red";
    gmailResult.textContent = "LLL";
  }
});

const parentSquare = document.querySelector(".parent_block");
const childSquare = document.querySelector(".child_block");

const childSquarePixels = childSquare.offsetWidth;
const parentSquareWidth = parentSquare.clientWidth;
const parentSquareHeight = parentSquare.clientHeight;

const PixelCountWidth = parentSquareWidth - childSquarePixels;
const PixelCountHeight = parentSquareHeight - childSquarePixels;

let squareMoveRight = 0;
let squareMoveBottom = 0;
let squareMoveLeft = PixelCountWidth;
let squareMoveTop = PixelCountHeight;
let squareMoveInfinit = 0;
let move = "right";

// console.log(PixelCount);
// без бесконченого повтора
// const animation = () => {
//   if (squareMoveRight < PixelCountWidth) {
//     squareMoveRight++;
//     childSquare.style.left = `${squareMoveRight}px`;
//   } else if (squareMoveBottom < PixelCountHeight) {
//     squareMoveBottom++;
//     childSquare.style.top = `${squareMoveBottom}px`;
//   } else if (squareMoveLeft > 0) {
//     squareMoveLeft = squareMoveLeft - 1;
//     childSquare.style.left = `${squareMoveLeft}px`;
//   } else if (squareMoveTop > 0) {
//     squareMoveTop--;
//     childSquare.style.top = `${squareMoveTop}px`;
//   }
//   requestAnimationFrame(animation);
// };

// animation();
// c бесконечным циклом (было трудновато)
const animation = () => {
  if (move === "right") {
    squareMoveRight++;
    childSquare.style.left = `${squareMoveRight}px`;
    if (squareMoveRight >= PixelCountWidth) move = "down";
    squareMoveBottom = 0;
  } else if (move === "down") {
    squareMoveBottom++;
    childSquare.style.top = `${squareMoveBottom}px`;
    if (squareMoveBottom >= PixelCountHeight) move = "left";
    squareMoveLeft = PixelCountWidth;
  } else if (move === "left") {
    squareMoveLeft--;
    childSquare.style.left = `${squareMoveLeft}px`;
    if (squareMoveLeft <= 0) move = "top";
    squareMoveTop = PixelCountHeight;
  } else if (move === "top") {
    squareMoveTop--;
    childSquare.style.top = `${squareMoveTop}px`;
    if (squareMoveTop <= 0) move = "right";
    squareMoveRight = 0;
  }
  requestAnimationFrame(animation);
};

animation();

let zero = 0;
let stopwatch = null;

const seconds = document.getElementById("seconds");

function startTime() {
  if (!stopwatch) {
    stopwatch = setInterval(() => {
      zero++;
      seconds.textContent = zero;
    }, 1000);
  }
}

function stopTime() {
  clearInterval(stopwatch);
  stopwatch = null;
}

function resetTime() {
  stopTime();
  zero = 0;
  seconds.textContent = zero;
}
document.getElementById("start").addEventListener("click", startTime);
document.getElementById("stop").addEventListener("click", stopTime);
document.getElementById("reset").addEventListener("click", resetTime);
// 3partHomeWork
const requester = new XMLHttpRequest();
requester.open("GET", "../data/characters.json");
requester.setRequestHeader("Content-Type", "application/json");
requester.send();

requester.onload = function () {
  const characters = JSON.parse(requester.responseText);
  const list = document.querySelector(".characters-list");

  characters.forEach((character) => {
    const card = document.createElement("div");
    card.className = "character-card";
    card.innerHTML = `
      <div class="character-photo">
        <img src="${character.person_photo}" alt="${character.name}">
      </div>
      <h3>${character.name}</h3>
      <p>Возраст: ${character.age}</p>
    `;
    list.appendChild(card);
  });
};

const bioRequest = new XMLHttpRequest();
bioRequest.open("GET", "../data/bio.json");
bioRequest.setRequestHeader("Content-Type", "application/json");
bioRequest.send();

bioRequest.onload = function () {
  const bio = JSON.parse(bioRequest.responseText);
  console.log(bio);
};
