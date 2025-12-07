const modal = document.querySelector(".modal");
const openBtn = document.querySelector("#btn-get");
const closeBtn = document.querySelector(".modal_close");

let modalShow = false;

const showModal = () => {
  if (modalShow) return;
  modalShow = true;

  modal.style.display = "block";
  document.body.style.overflow = "hidden";

  window.removeEventListener("scroll", scrollCheck);
};

const closeModal = () => {
  modal.style.display = "none";
  document.body.style.overflow = "";
};

openBtn.addEventListener("click", showModal);

closeBtn.onclick = closeModal;

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    closeModal();
  }
});

const scrollCheck = () => {
  const atBottom =
    window.innerHeight + window.pageYOffset >= document.body.offsetHeight;
  if (atBottom) {
    showModal();
    window.removeEventListener("scroll", scrollCheck);
  }
};

window.addEventListener("scroll", scrollCheck);

setTimeout(() => {
  showModal();
}, 10000);
