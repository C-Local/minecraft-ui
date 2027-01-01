// Contrast mode switching for all pages

function contrastMode() {
  const elementTypes = ["header", "body", "section", "aside", "footer"];
  const elementClasses = [
    "article_preview",
    "return_button",
    "article_description",
  ];
  const elementIds = ["heading"];

  if (
    !localStorage.getItem("contrast") ||
    localStorage.getItem("contrast") === "light"
  ) {
    document.getElementById("dark_button").classList.remove("hidden");
    document.getElementById("light_button").classList.add("hidden");

    elementTypes.map((element) =>
      document.querySelectorAll(element).forEach((item) => {
        item.classList.remove(`${element}--dark_mode`);
        item.classList.add(`${element}--light_mode`);
      }),
    );

    elementClasses.map((element) =>
      document.querySelectorAll(`.${element}`).forEach((item) => {
        item.classList.remove(`${element}--dark_mode`);
        item.classList.add(`${element}--light_mode`);
      }),
    );

    elementIds.map((element) =>
      document.querySelectorAll(`#${element}`).forEach((item) => {
        item.classList.remove(`${element}--dark_mode`);
        item.classList.add(`${element}--light_mode`);
      }),
    );

    document.querySelectorAll(".main_nav__list_item a").forEach((item) => {
      item.classList.add("list_item--light_mode");
      item.classList.remove("list_item--dark_mode");
    });
  } else if (localStorage.getItem("contrast") === "dark") {
    document.getElementById("dark_button").classList.add("hidden");
    document.getElementById("light_button").classList.remove("hidden");

    elementTypes.map((element) =>
      document.querySelectorAll(element).forEach((item) => {
        item.classList.add(`${element}--dark_mode`);
        item.classList.remove(`${element}--light_mode`);
      }),
    );

    elementClasses.map((element) =>
      document.querySelectorAll(`.${element}`).forEach((item) => {
        item.classList.add(`${element}--dark_mode`);
        item.classList.remove(`${element}--light_mode`);
      }),
    );

    elementIds.map((element) =>
      document.querySelectorAll(`#${element}`).forEach((item) => {
        item.classList.add(`${element}--dark_mode`);
        item.classList.remove(`${element}--light_mode`);
      }),
    );

    document.querySelectorAll(".main_nav__list_item a").forEach((item) => {
      item.classList.remove("list_item--light_mode");
      item.classList.add("list_item--dark_mode");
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

// Dynamic date logic for page footer copyright

let fullDate = new Date();

let year = fullDate.getFullYear();

document.getElementById("current_year_insert").innerHTML = year;
