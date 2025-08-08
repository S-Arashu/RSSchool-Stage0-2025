const sliderButton = document.querySelector(".pagination__pages-count");
const welcomeSlider = document.querySelector(".tiny-slider");
// const activeSlide = document.querySelector(".active");
const welcomeSection = document.querySelector(".container-welcome");
const slider = document.querySelector("#tns1");
const currentPage = document.querySelector(".pagination__current-page");
let activeSlide;
let imgNum = 0;
let left;

sliderButton.addEventListener("click", (event) => {
  const target = event.target;

  console.dir(target.tagName);

  if (target.nodeName === "DIV" && target.className === "pagination__pages") {
    const buttons = document.querySelector(".active");
    buttons.classList.remove("active");
    target.classList.add("active");
    currentPage.innerText = `0${+target.dataset.nav + 1}`;
  }

  // slider.style.transform = "translate3d(-100%, 0px, 0px)";
});

// activeSlide.addEventListener("mousedown", () => {
//   left = activeSlide.offsetLeft;
// });

setInterval(() => {
  activeSlide = document.querySelector(".tns-slide-active img");
  imgNum = activeSlide.alt.at(-1) - 1;
  const activeButton = document.querySelector(".active");
  // console.log(activeButton);
  // const imgNum = activeButton.dataset.nav;
  activeButton.classList.remove("active");
  const allButtons = document.querySelectorAll(".pagination__pages");
  allButtons[imgNum].classList.add("active");
  currentPage.innerText = `0${+allButtons[imgNum].dataset.nav + 1}`;
}, 100);

welcomeSection.addEventListener("click", (event) => {
  const target = event.target;

  console.dir(activeSlide);

  if (target.nodeName === "IMG") {
    // imgNum = target.alt.at(-1) - 1;
    // if (imgNum + 1 > 5) {
    //   imgNum = 0;
    // } else {
    // }
  }
  console.log(imgNum);

  // if (activeSlide.offsetLeft !== left) {
  // const imgNum = target.alt.at(-1);
  // const activeButton = document.querySelector(".active");
  // console.log(activeButton);
  // // const imgNum = activeButton.dataset.nav;
  // activeButton.classList.remove("active");
  // const allButtons = document.querySelectorAll(".pagination__pages");
  // allButtons[imgNum].classList.add("active");
  // }
});

activeSlide.addEventListener("mousemove", (event) => {
  const target = event.target;

  target.click();

  // if (activeSlide.offsetLeft !== left) {
  //   // const imgNum = target.alt.at(-1);
  //   const activeButton = document.querySelector(".active");
  //   console.log(activeButton);
  //   // const imgNum = activeButton.dataset.nav;
  //   activeButton.classList.remove("active");
  //   const allButtons = document.querySelectorAll(".pagination__pages");
  //   allButtons[imgNum].classList.add("active");
  // }
});
