const words = [
  "Data Analyst",
  "Turning Data into Insights",
  "Power BI • SQL • Python",
  "Business Intelligence Specialist"
];
let i=0,j=0,current="",del=false;

function type(){
current=words[i];
j=del?j-1:j+1;
document.getElementById("typing").textContent=current.slice(0,j);

if(!del && j===current.length){del=true;setTimeout(type,1200);return;}
if(del && j===0){del=false;i=(i+1)%words.length;}

setTimeout(type,80);
}
type();


function openLightbox(src){
  const lightbox = document.getElementById("lightbox");
  const img = document.getElementById("lightbox-img");

  img.src = src;
  img.alt = "Certificate preview";
  lightbox.style.display = "flex";
}

function closeLightbox(){
  document.getElementById("lightbox").style.display = "none";
}

// ===== MOBILE NAV TOGGLE =====
const navToggle = document.getElementById("navToggle");
const navLinksEl = document.getElementById("navLinks");

if (navToggle && navLinksEl) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinksEl.classList.toggle("open");
    navToggle.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  navLinksEl.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinksEl.classList.remove("open");
      navToggle.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// ===== CONTACT FORM =====
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("cf-name").value;
    const email = document.getElementById("cf-email").value;
    const subject = document.getElementById("cf-subject").value;
    const message = document.getElementById("cf-message").value;

    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const mailtoLink = `mailto:aditipatil3200@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;
  });
}



window.addEventListener("scroll", () => {
  const nav = document.querySelector(".navbar");

  if(window.scrollY > 40){
    nav.classList.add("nav-shadow");
  }else{
    nav.classList.remove("nav-shadow");
  }
});


const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const top = section.offsetTop - 120;
    if(scrollY >= top){
      current = section.id;
    }
  });

  navLinks.forEach(link=>{
    link.classList.remove("active");
    if(link.getAttribute("href") === "#" + current){
      link.classList.add("active");
    }
  });
});


const fades = document.querySelectorAll("section");

const observer = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("show");
    }
  });
});

fades.forEach(sec=>{
  sec.classList.add("fade");
  observer.observe(sec);
});