let tablinks = document.getElementsByClassName("tab-links");
let tabcontents = document.getElementsByClassName("tab-contents");

function opentab(evt, tabname){
  // remove active state from all tabs and contents
  for (const t of tablinks) t.classList.remove("active-link");
  for (const c of tabcontents) c.classList.remove("active-tab");
  // add to current
  if (evt && evt.currentTarget) {
    evt.currentTarget.classList.add("active-link");
  }
  document.getElementById(tabname)?.classList.add("active-tab");
}

const sidemenu = document.getElementById("sidemenu");
function openmenu(){
  if (sidemenu) sidemenu.style.right = "0px";
}
function closemenu(){
  if (sidemenu) sidemenu.style.right = "-220px";
}

// Optional: close menu when a link is clicked (mobile UX)
if (sidemenu) {
  sidemenu.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => closemenu());
  });
}
