function contrastMode() {
  if (
    !localStorage.getItem("contrast") ||
    localStorage.getItem("contrast") == "light"
  ) {
    document.getElementById("dark_button").classList.remove("hidden");
    document.getElementById("light_button").classList.add("hidden");
    document.querySelectorAll("header").forEach((item) => {
      item.classList.remove("header--dark_mode");
      item.classList.add("header--light_mode");
    });
    document.querySelectorAll("body").forEach((item) => {
      item.classList.remove("body--dark_mode");
      item.classList.add("body--light_mode");
    });
    document.querySelectorAll(".main_nav__list_item a").forEach((item) => {
      item.classList.add("list_item--light_mode");
      item.classList.remove("list_item--dark_mode");
    });
    document.querySelectorAll("section").forEach((item) => {
      item.classList.remove("section--dark_mode");
      item.classList.add("section--light_mode");
    });
    document.querySelectorAll("aside").forEach((item) => {
      item.classList.remove("aside--dark_mode");
      item.classList.add("aside--light_mode");
    });
    document.querySelectorAll("#heading").forEach((item) => {
      item.classList.remove("heading--dark_mode");
      item.classList.add("heading--light_mode");
    });
    document.querySelectorAll(".article_preview").forEach((item) => {
      item.classList.remove("article_preview--dark_mode");
      item.classList.add("article_preview--light_mode");
    });
    document.querySelectorAll(".return_button").forEach((item) => {
      item.classList.remove("return_button--dark_mode");
      item.classList.add("return_button--light_mode");
    });
    document.querySelectorAll(".article_description").forEach((item) => {
      item.classList.remove("article_description--dark_mode");
      item.classList.add("article_description--light_mode");
    });
    document.querySelectorAll("footer").forEach((item) => {
      item.classList.remove("footer--dark_mode");
      item.classList.add("footer--light_mode");
    });
  } else if (localStorage.getItem("contrast") == "dark") {
    document.getElementById("dark_button").classList.add("hidden");
    document.getElementById("light_button").classList.remove("hidden");
    document.querySelectorAll("header").forEach((item) => {
      item.classList.add("header--dark_mode");
      item.classList.remove("header--light_mode");
    });
    document.querySelectorAll("body").forEach((item) => {
      item.classList.add("body--dark_mode");
      item.classList.remove("body--light_mode");
    });
    document.querySelectorAll(".main_nav__list_item a").forEach((item) => {
      item.classList.remove("list_item--light_mode");
      item.classList.add("list_item--dark_mode");
    });
    document.querySelectorAll("section").forEach((item) => {
      item.classList.add("section--dark_mode");
      item.classList.remove("section--light_mode");
    });
    document.querySelectorAll("aside").forEach((item) => {
      item.classList.add("aside--dark_mode");
      item.classList.remove("aside--light_mode");
    });
    document.querySelectorAll("#heading").forEach((item) => {
      item.classList.add("heading--dark_mode");
      item.classList.remove("heading--light_mode");
    });
    document.querySelectorAll(".article_preview").forEach((item) => {
      item.classList.add("article_preview--dark_mode");
      item.classList.remove("article_preview--light_mode");
    });
    document.querySelectorAll(".return_button").forEach((item) => {
      item.classList.add("return_button--dark_mode");
      item.classList.remove("return_button--light_mode");
    });
    document.querySelectorAll(".article_description").forEach((item) => {
      item.classList.add("article_description--dark_mode");
      item.classList.remove("article_description--light_mode");
    });
    document.querySelectorAll("footer").forEach((item) => {
      item.classList.add("footer--dark_mode");
      item.classList.remove("footer--light_mode");
    });
  } else {
    console.error("Contrast mode logic failed.");
  }
}

const lightButton = document.querySelector("#light_button");
const darkButton = document.querySelector("#dark_button");

lightButton.addEventListener("click", () => {
  localStorage.setItem("contrast", "light");
  contrastMode();
});
darkButton.addEventListener("click", () => {
  localStorage.setItem("contrast", "dark");
  contrastMode();
});

contrastMode();

let fullDate = new Date();

let year = fullDate.getFullYear();

document.getElementById("current_year_insert").innerHTML = year;
