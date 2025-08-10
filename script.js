window.addEventListener("scroll", function() {
  let scrollTop = window.scrollY;

  let hero = document.querySelector(".hero");
  if (hero) {
    hero.style.backgroundPositionY = (scrollTop * 0.5) + "px";
  }

  document.querySelectorAll(".parallax-image").forEach(function(el) {
    let rect = el.getBoundingClientRect();
    let offset = rect.top * -0.3;
    el.style.setProperty("--parallax-offset", offset + "px");
  });
});
