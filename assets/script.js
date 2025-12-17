const shareBtn = document.querySelector(".share");
const toolTip = document.querySelector(".share-tooltip");
const articleCard = document.querySelector(".card");
const links = document.querySelector(".share-links");
const user = document.querySelector(".user__field");
const showUser = document.querySelector(".remove-links");

const styles = getComputedStyle(articleCard);

shareBtn.addEventListener("click", function (e) {
  if (styles.flexDirection === "column") {
    links.classList.remove("hidden");
    user.classList.add("hidden");
    toolTip.classList.add("hidden");
  } else if (!articleCard.style.width) {
    toolTip.classList.toggle("hidden");
    links.classList.add("hidden");
  }
});

showUser.addEventListener("click", function () {
  user.classList.remove("hidden");
  links.classList.add("hidden");
});
