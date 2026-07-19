/* ==========================
   FARATAB SCRIPT
========================== */

// تغییر رنگ Navbar هنگام اسکرول
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 60) {
        navbar.style.background = "#081a30";
        navbar.style.padding = "12px 0";
        navbar.style.boxShadow = "0 8px 25px rgba(0,0,0,.2)";
    } else {
        navbar.style.background = "rgba(8,26,48,.75)";
        navbar.style.padding = "18px 0";
        navbar.style.boxShadow = "none";
    }

});


// انیمیشن نمایش بخش‌ها
const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.15
});


document.querySelectorAll(".section,.card-service,.feature,.contact").forEach(el => {

    el.classList.add("hidden");

    observer.observe(el);

});


// اسکرول نرم منو
document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});


// افکت شناور روی Hero
const hero = document.querySelector(".hero");

hero.addEventListener("mousemove",(e)=>{

    const x = (window.innerWidth/2 - e.pageX)/40;

    const y = (window.innerHeight/2 - e.pageY)/40;

    const img = document.querySelector(".hero-img");

    if(img){

        img.style.transform=`translate(${x}px,${y}px)`;

    }

});

hero.addEventListener("mouseleave",()=>{

    const img=document.querySelector(".hero-img");

    if(img){

        img.style.transform="translate(0px,0px)";

    }

});


// سال فوتر
const footer = document.querySelector("footer p");

if(footer){

    footer.innerHTML = `© ${new Date().getFullYear()} FARATAB | AI Powered Healthcare Capacity Management`;

}