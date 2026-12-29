// Header menu: links that do not fit move into the dropdown.
const nav = document.querySelector("#site-nav");
const menuButton = nav.querySelector("button");
const visibleLinks = nav.querySelector(".visible-links");
const hiddenLinks = nav.querySelector(".hidden-links");
const MENU_BUTTON_SPACE = 58; // px kept free for the dropdown button

function fitMenu() {
  visibleLinks.append(...hiddenLinks.children);
  const available = nav.clientWidth - MENU_BUTTON_SPACE;
  // The first item is the site title, which always stays visible.
  while (visibleLinks.offsetWidth > available && visibleLinks.children.length > 1) {
    hiddenLinks.prepend(visibleLinks.lastElementChild);
  }
  const allFit = hiddenLinks.children.length === 0;
  menuButton.classList.toggle("hidden", allFit);
  if (allFit) {
    hiddenLinks.classList.add("hidden");
    menuButton.classList.remove("close");
  }
}

menuButton.addEventListener("click", () => {
  hiddenLinks.classList.toggle("hidden");
  menuButton.classList.toggle("close");
});
window.addEventListener("resize", fitMenu);
fitMenu();

// Small screens: the "Follow" button opens the profile links.
document.querySelector(".author__urls-wrapper button")?.addEventListener("click", () => {
  document.querySelector(".author__urls").classList.toggle("open");
});
