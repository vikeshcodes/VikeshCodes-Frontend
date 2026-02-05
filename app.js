gsap.registerPlugin(ScrollTrigger);

// loader
gsap.to("#loader", {
  opacity: 0,
  duration: 1,
  delay: 1,
  onComplete: () => document.getElementById("loader").remove()
});

// hero animation
const intro = gsap.timeline();

intro
  .from("#logo", {
    scale: 0.6,
    opacity: 0,
    duration: 1.4,
    ease: "power4.out"
  })
  .from("#title", {
    y: 40,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
  }, "-=0.6")
  .from(".hero-buttons a", {
    y: 20,
    opacity: 0,
    stagger: 0.2,
    duration: 0.8
  }, "-=0.4");


// fetch data
fetch("data.json")
  .then(res => res.json())
  .then(data => {
    document.getElementById("aboutText").innerText = data.about;

    const skills = document.getElementById("skills");
    data.skills.forEach(skill => {
      const div = document.createElement("div");
      div.className = "card";
      div.innerText = skill;
      skills.appendChild(div);
    });

    const projects = document.getElementById("projectsList");
    data.projects.forEach(p => {
      const div = document.createElement("div");
      div.className = "card";
      div.innerHTML = `<h3>${p.name}</h3><p>${p.desc}</p>`;
      projects.appendChild(div);
    });
  });

// scroll animations
gsap.utils.toArray(".section").forEach(section => {
  gsap.from(section, {
    scrollTrigger: section,
    opacity: 0,
    y: 60,
    duration: 1
  });
});
