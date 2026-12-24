let menu = document.getElementById("menu");
let aside = document.getElementById("aside");
let closemenu = document.getElementById("closemenu");
menu.addEventListener("click", function () {
  aside.style.display = "block";
  closemenu.style.display = "block";
});

closemenu.addEventListener("click", function () {
  aside.style.display = "none";
});
let intro = document.getElementById("intro");
intro.addEventListener("animationend", function (event) {
  if (event.target.id == "ee") {
    intro.style.display = "none";
    console.log(event.target);
    console.log(event.target.id);
  }
});

let names = ["FRONTEND DEVELOPER", "PROBLEM SOLVER", "CONTENT CREATOR"];

let nameschanging = document.getElementById("nameschanging");
let i = 0;
let j = 0;

function ncf() {
  if (j < names[i].length) {
    nameschanging.innerHTML = nameschanging.innerHTML + names[i][j];
    j++;

    setTimeout(ncf, 250);
  } else {
    setTimeout(function () {
      nameschanging.innerHTML = "";
      j = 0;
      i = (i + 1) % names.length;
      ncf();
    }, 1000);
  }
}

setTimeout(ncf, 2800);

let projectsbtnmobile = document.getElementById("projectsbtnmobile");
let projectsonly = document.getElementById("projectsonly");

projectsbtnmobile.addEventListener("click", function () {
  projectsonly.scrollIntoView({ behavior: "smooth" });
});
