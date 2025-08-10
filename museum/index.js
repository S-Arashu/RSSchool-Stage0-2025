"use strict";

let body = document.querySelector("body");
let modal = document.getElementsByClassName("modal_window");
let hamb = document.querySelectorAll(".hamb");
let menu = document.getElementById("menu");
let wraper = document.createElement("div");
wraper.classList.add("dark-block");
menu.onclick = open;
function open() {
  let div = document.createElement("div");
  div.classList.add("modal_window");
  div.setAttribute("id", "modal_menu");

  if (hamb.length !== 0 && body.offsetWidth > 768) {
    const ul = document.createElement("ul");
    ul.classList.add("header-item-modal");
    div.prepend(ul);

    const links = [
      "#visiting",
      "#explore",
      "#video",
      "#gallery",
      "#tickets",
      "#contacts",
    ];

    const sections = [
      "Visiting",
      "Explore",
      "Video",
      "Gallery",
      "Tickets",
      "Contacts",
    ];

    for (let i = 5; i >= 0; i -= 1) {
      const li = document.createElement("li");
      li.classList.add("nav-item");
      li.classList.add("modal-item");
      ul.prepend(li);

      const a = document.createElement("a");
      a.setAttribute("href", links[i]);
      a.classList.add("nav-link");
      a.classList.add("modal");
      li.prepend(a);

      const p = document.createElement("p");
      p.classList.add("nav-link__text");
      p.innerText = sections[i];
      a.prepend(p);
      const img = document.createElement("img");
      img.setAttribute("src", "./assets/svg/arrow.svg");
      img.setAttribute("alt", "Arrow");
      img.classList.add("nav-link__img");
      a.append(img);
    }

    // div.innerHTML = `
    //     <ul class="header-item-modal">
    //         <li class="nav-item modal-item"><a href="#visiting" class="nav-link modal"><p class="nav-link__text">Visiting</p><img src="./assets/svg/arrow.svg" alt="Arrow" class="nav-link__img></a></li>
    //         <li class="nav-item modal-item"><a href="#explore" class="nav-link modal"><p class="nav-link__text">Explore</p><img src="./assets/svg/arrow.svg" alt="Arrow" class="nav-link__img></a></li>
    //         <li class="nav-item modal-item"><a href="#video" class="nav-link modal"><p class="nav-link__text">Video</p><img src="./assets/svg/arrow.svg" alt="Arrow" class="nav-link__img></a></li>
    //         <li class="nav-item modal-item"><a href="#gallery" class="nav-link modal"><p class="nav-link__text">Gallery</p><img src="./assets/svg/arrow.svg" alt="Arrow" class="nav-link__img></a></li>
    //         <li class="nav-item modal-item"><a href="#tickets" class="nav-link modal"><p class="nav-link__text">Tickets</p><img src="./assets/svg/arrow.svg" alt="Arrow" class="nav-link__img></a></li>
    //         <li class="nav-item modal-item"><a href="#contacts" class="nav-link modal"><p class="nav-link__text">Contacts</p><img src="./assets/svg/arrow.svg" alt="Arrow" class="nav-link__img></a></li>
    //     </ul>
    //     `;
    div.style.cssText = `
        width: 436px;
        height: auto;
        position: fixed;
        left: 0px;
        background: linear-gradient(90deg, rgba(0, 0, 0, 1) 94%, rgba(0, 0, 0, 0.5) 96%, rgba(0, 0, 0, 0) 100%);
        animation: open 1s ease-in forwards;
        z-index: 2;
        `;
  }

  if (hamb.length !== 0 && body.offsetWidth <= 768) {
    const ul = document.createElement("ul");
    ul.classList.add("header-item-modal");
    div.prepend(ul);

    const links = [
      "#visiting",
      "#explore",
      "#video",
      "#gallery",
      "#tickets",
      "#contacts",
    ];

    const sections = [
      "Visiting",
      "Explore",
      "Video",
      "Gallery",
      "Tickets",
      "Contacts",
    ];

    for (let i = 5; i >= 0; i -= 1) {
      const li = document.createElement("li");
      li.classList.add("nav-item");
      li.classList.add("modal-item");
      ul.prepend(li);

      const a = document.createElement("a");
      a.setAttribute("href", links[i]);
      a.classList.add("nav-link");
      a.classList.add("modal");
      li.prepend(a);

      const p = document.createElement("p");
      p.classList.add("nav-link__text");
      p.innerText = sections[i];
      a.prepend(p);
      const img = document.createElement("img");
      img.setAttribute("src", "./assets/svg/arrow.svg");
      img.setAttribute("alt", "Arrow");
      img.classList.add("nav-link__img");
      a.append(img);
    }

    // div.innerHTML = `
    //     <ul class="header-item-modal">
    //         <li class="nav-item modal-item"><a href="#visiting" class="nav-link modal"><p class="nav-link__text">Visiting</p><img src="./assets/svg/arrow.svg" alt="Arrow" class="nav-link__img></a></li>
    //         <li class="nav-item modal-item"><a href="#explore" class="nav-link modal"><p class="nav-link__text">Explore</p><img src="./assets/svg/arrow.svg" alt="Arrow" class="nav-link__img></a></li>
    //         <li class="nav-item modal-item"><a href="#video" class="nav-link modal"><p class="nav-link__text">Video</p><img src="./assets/svg/arrow.svg" alt="Arrow" class="nav-link__img></a></li>
    //         <li class="nav-item modal-item"><a href="#gallery" class="nav-link modal"><p class="nav-link__text">Gallery</p><img src="./assets/svg/arrow.svg" alt="Arrow" class="nav-link__img></a></li>
    //         <li class="nav-item modal-item"><a href="#tickets" class="nav-link modal"><p class="nav-link__text">Tickets</p><img src="./assets/svg/arrow.svg" alt="Arrow" class="nav-link__img></a></li>
    //         <li class="nav-item modal-item"><a href="#contacts" class="nav-link modal"><p class="nav-link__text">Contacts</p><img src="./assets/svg/arrow.svg" alt="Arrow" class="nav-link__img></a></li>
    //     </ul>
    //     `;
    div.style.cssText = `
        width: 100%;
        height: auto;
        position: absolute;
        left: 0px;
        background: linear-gradient(
      90deg,
      rgb(0, 0, 0) 100%,
      rgba(0, 0, 0, 0.5) 100%,
      rgba(0, 0, 0, 0) 100%
    );
        animation: open 1s ease-in forwards;
        z-index: 2;
        `;

    const burger_img = document.createElement("div");
    burger_img.classList.add("burger-images");
    burger_img.innerHTML = `
        <img
                  class="gallery__img-burger"
                  src="./assets/img/burger-img-1.jpg"
                  alt="Louvre image"
                  width="658"
                  height="194"
                />
                <img
                  class="gallery__img-burger"
                  src="./assets/img/burger-img-2.jpg"
                  alt="Louvre image"
                  width="319"
                  height="161"
                />
                <img
                  class="gallery__img-burger"
                  src="./assets/img/burger-img-3.jpg"
                  alt="Louvre image"
                  width="319"
                  height="161"
                />
        `;
    ul.after(burger_img);
    const burger_socials = document.createElement("div");
    burger_socials.innerHTML = `
        <div class="footer-top__socials burger-socials">
            <a href="https://www.youtube.com/user/louvre" class="socials__links"
              ><img
                src="./assets/svg/utube.svg"
                alt="Youtube"
                target="_blank"
                class="socials__img" /></a
            ><a
              href="https://www.instagram.com/museelouvre/"
              class="socials__links"
              ><img
                src="./assets/svg/insta.svg"
                alt="Instagram"
                target="_blank"
                class="socials__img" /></a
            ><a
              href="https://www.facebook.com/museedulouvre"
              class="socials__links"
              ><img
                src="./assets/svg/facebook.svg"
                alt="Facebook"
                target="_blank"
                class="socials__img" /></a
            ><a href="http://twitter.com/museelouvre" class="socials__links"
              ><img src="./assets/svg/X.svg" alt="X" class="socials__img" /></a
            ><a
              href="https://www.pinterest.fr/museedulouvre/"
              class="socials__links"
              ><img
                src="./assets/svg/pin.svg"
                alt="Pinterest"
                target="_blank"
                class="socials__img"
            /></a>
          </div>
        `;
    burger_img.after(burger_socials);
  }

  if (modal.length == 0) {
    // document.body.style.overflow = "hidden";

    body.prepend(div);
    body.prepend(wraper);

    let nav = document.querySelectorAll(".modal");
    let modal_menu = document.querySelector(".header-item-modal");
    let item = document.querySelectorAll(".modal-item");

    modal_menu.style.cssText = `
        list-style: none;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        height: auto;
        padding: 0px 0px 0px 55px;
        justify-content: flex-start;
    gap: 25px;
    margin: 0;
        `;

    for (let str of nav) {
      str.style.cssText = `
            font-family: var(--font-family);
font-weight: 300;
font-size: 20px;
letter-spacing: 0.1em;
color: #fff;
            `;
    }

    for (let link of item) {
      link.style.cssText = `
            margin-right: 0;
            `;
    }

    menu.style.cssText = `
        margin: 0;
        padding: 11% 0 11% 0;
        `;

    if (hamb.length !== 0) {
      hamb[2].style.transform = "rotate(-222deg) translate(-7px, 7px)";
      hamb[1].style.transform = "rotate(402deg) translate(1px, 0px)";
      hamb[0].style.opacity = "0";
    }
  } else if (modal.length != 0) {
    animation_close();
  }
}

function animation_close() {
  // document.body.style.overflow = "";
  wraper.remove();
  modal[0].style.animation = "close 1s ease-in forwards";
  if (hamb.length !== 0) {
    hamb[2].style.transform = "rotate(180deg) translate(0px, 10px)";
    hamb[1].style.transform = "rotate(180deg) translate(0px, -10px)";
    hamb[0].style.opacity = "1";
  }

  setTimeout(() => modal[0].remove(), 1000);
}

body.onclick = function (event) {
  let target = event.target;
  if (modal.length != 0) {
    if (
      target.id !== "menu" &&
      target.tagName !== "UL" &&
      target.tagName !== "SPAN"
    ) {
      animation_close();
    }
  }
};

addEventListener("resize", (event) => {
  if (body.offsetWidth > 1024 && modal.length != 0) {
    wraper.remove();
    modal[0].style.animation = "close 0.3s ease-in forwards";
    if (hamb.length != 0) {
      hamb[2].style.transform = "rotate(180deg) translate(0px, 10px)";
      hamb[1].style.transform = "rotate(180deg) translate(0px, -10px)";
      hamb[0].style.transform = "rotate(180deg) translateX(0px)";
    }

    setTimeout(() => modal[0].remove(), 300);
  }
});

const progress = document.querySelector(".progress");
const progressVolume = document.querySelector(".progress__volume");

progress.addEventListener("input", function () {
  const value = this.value;
  this.style.background = `linear-gradient(to right, #710707 0%, #710707 ${value}%, #fff ${value}%, white 100%)`;
});

progressVolume.addEventListener("input", function () {
  const value = this.value;
  this.style.background = `linear-gradient(to right, #710707 0%, #710707 ${value}%, #fff ${value}%, white 100%)`;
});
