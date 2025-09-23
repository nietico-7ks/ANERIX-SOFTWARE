// Loader
    window.addEventListener("load", () => {
      const loader = document.getElementById("loader");
      loader.style.opacity = "0";
      setTimeout(() => loader.style.display = "none", 1000);
    });

    // Animaciones al hacer scroll
    const sections = document.querySelectorAll("section");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting) entry.target.classList.add("visible");
      });
    }, { threshold: 0.1 });
    sections.forEach(sec => observer.observe(sec));

    // Testimonios (rotación automática)
    const testimonios = [
      { texto: '"Anerix transformó nuestro negocio digital en tiempo récord. Un equipo profesional y apasionado."', autor: "- Cliente 1" },
      { texto: '"Gracias a Anerix logramos digitalizar procesos clave con soluciones eficientes."', autor: "- Cliente 2" },
      { texto: '"Innovación y calidad en cada paso. 100% recomendados."', autor: "- Cliente 3" }
    ];
    let index = 0;
    setInterval(() => {
      index = (index + 1) % testimonios.length;
      document.getElementById("testimonial").innerHTML = `
        ${testimonios[index].texto}<span>${testimonios[index].autor}</span>
      `;
    }, 5000);

    // Formulario
    document.getElementById("contactForm").addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Gracias por contactarnos. Te responderemos pronto.");
      e.target.reset();
    });

    // Menú responsive
    document.querySelector(".menu-toggle").addEventListener("click", () => {
      document.querySelector("nav ul").classList.toggle("active");
    });
    // ====== MENÚ RESPONSIVE ======
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector("nav ul");

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });
}

// ====== Animaciones Scroll ======
const animatedSections = document.querySelectorAll(".content, .card, .portfolio-item");

const showOnScroll = () => {
  const triggerBottom = window.innerHeight * 0.85;
  animatedSections.forEach(sec => {
    const boxTop = sec.getBoundingClientRect().top;
    if (boxTop < triggerBottom) {
      sec.classList.add("visible");
    }
  });
};

window.addEventListener("scroll", showOnScroll);
showOnScroll();
// ====== LOADER ======
window.addEventListener("load", () => {
  const loader = document.querySelector(".loader"); // Asegúrate que tu loader tenga esta clase
  if (loader) {
    loader.style.opacity = "0";
    loader.style.transition = "opacity 0.6s ease";
    setTimeout(() => {
      loader.style.display = "none";
    }, 600); // tiempo suficiente para que se desvanezca
  }
});
