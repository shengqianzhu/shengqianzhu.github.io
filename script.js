const menuButton = document.querySelector(".menu-button");
const topnav = document.querySelector(".topnav");
const year = document.querySelector("#year");

year.textContent = new Date().getFullYear();

menuButton.addEventListener("click", () => {
  const open = topnav.dataset.open === "true";
  topnav.dataset.open = String(!open);
  menuButton.setAttribute("aria-expanded", String(!open));
});

topnav.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    topnav.dataset.open = "false";
    menuButton.setAttribute("aria-expanded", "false");
  }
});
