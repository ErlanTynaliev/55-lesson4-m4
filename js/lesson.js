const phoneInput = document.querySelector("#phone_input");
const phoneBtn = document.querySelector("#phone_button");
const phoneResult = document.querySelector("#phone_result");

const regex = /\+996 [2579]\d{2} \d{2}-\d{2}-\d{2}/;

phoneBtn.addEventListener("click", () => {
  if (phoneInput.value.match(regex)) {
    phoneResult.style.color = "green";
    phoneResult.textContent = "WWW";
  } else {
    phoneResult.style.color = "red";
    phoneResult.textContent = "LLL";
  }
});

const tabBlocks = document.querySelectorAll(".tab_content_block");
const tabItems = document.querySelector(".tab_content_items");
const tabs = document.querySelectorAll(".tab_content_item");

let currentIndex = 0;

const hideBlocks = () => {
  tabBlocks.forEach((block) => {
    block.style.display = "none";
  });
  tabs.forEach((btn) => {
    btn.classList.remove("tab_content_item_active");
  });
};

const showBlock = (index = 0) => {
  tabBlocks[index].style.display = "block";
  tabs[index].classList.add("tab_content_item_active");
  currentIndex = index;
};

hideBlocks();
showBlock(currentIndex);

tabItems.addEventListener("click", (event) => {
  if (event.target.tagName.toLowerCase() === "button") {
    tabs.forEach((item, index) => {
      if (event.target === item) {
        hideBlocks();
        showBlock(index);
      }
    });
  }
});

setInterval(() => {
  let nextIndex = (currentIndex + 1) % tabs.length;
  hideBlocks();
  showBlock(nextIndex);
}, 5000);
