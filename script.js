// Animate skill bars when scrolled into view

document.addEventListener("scroll", function () {

  const skills = document.querySelectorAll(".progress-bar");

  skills.forEach(skill => {

    const skillTop = skill.getBoundingClientRect().top;

    const windowHeight = window.innerHeight;

    if (skillTop < windowHeight - 50) {

      skill.style.width = skill.getAttribute("data-skill") + "%";

    }

  });

});

// Contact form alert

document.getElementById("contactForm").addEventListener("submit", function (e) {

  e.preventDefault();

  alert("Thank you! Your message has been sent.");

  this.reset();

});