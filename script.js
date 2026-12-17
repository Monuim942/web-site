gsap.registerPlugin(ScrollTrigger);

const items = document.querySelectorAll(".art1, .art2, .art3");

for (let i = 0; i < items.length; i++) {
  gsap.fromTo(
    items[i],
    { y: 80, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.8,
      scrollTrigger: {
        trigger: items[i],
        start: "top 85%"
      }
    }
  );
}





gsap.registerPlugin(ScrollTrigger);

const imges = document.querySelectorAll("img");

for (let i = 0; i < imges.length; i++) {
  gsap.fromTo(
    imges[i],
    { y: 80, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.8,
      scrollTrigger: {
        trigger: imges[i],
        start: "top 85%"
      }
    }
  );
}




gsap.registerPlugin(ScrollTrigger);

const p = document.querySelectorAll(".p");

for (let i = 0; i < p.length; i++) {
  gsap.fromTo(
    p[i],
    { y: 80, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.8,
      scrollTrigger: {
        trigger: p[i],
        start: "top 85%"
      }
    }
  );
}