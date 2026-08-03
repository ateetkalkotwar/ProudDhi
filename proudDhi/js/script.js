/*==================================================
                PROUDDHI
                MAIN SCRIPT
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    initStickyHeader();
    initSmoothScroll();
    initActiveNavigation();
    initMobileNavigation();
    initScrollReveal();
    initBackToTop();

});

/*==================================================
                STICKY HEADER
==================================================*/

function initStickyHeader(){

    const header = document.querySelector(".header");

    if(!header) return;

    window.addEventListener("scroll",()=>{

        if(window.scrollY > 50){

            header.style.background =
            "rgba(8,17,32,.92)";

            header.style.boxShadow =
            "0 12px 30px rgba(0,0,0,.25)";

        }
        else{

            header.style.background =
            "rgba(8,17,32,.72)";

            header.style.boxShadow =
            "none";

        }

    });

}

/*==================================================
                SMOOTH SCROLL
==================================================*/

function initSmoothScroll(){

    document
    .querySelectorAll('a[href^="#"]')
    .forEach(anchor=>{

        anchor.addEventListener("click",e=>{

            e.preventDefault();

            const target =
            document.querySelector(
                anchor.getAttribute("href")
            );

            if(!target) return;

            target.scrollIntoView({

                behavior:"smooth"

            });

        });

    });

}

/*==================================================
                ACTIVE NAVIGATION
==================================================*/

function initActiveNavigation(){

    const sections =
    document.querySelectorAll("section[id]");

    const navLinks =
    document.querySelectorAll(".nav-links a");

    window.addEventListener("scroll",()=>{

        let current = "";

        sections.forEach(section=>{

            const top =
            section.offsetTop - 120;

            if(window.scrollY >= top){

                current = section.id;

            }

        });

        navLinks.forEach(link=>{

            link.classList.remove("active");

            if(
                link.getAttribute("href")
                === "#" + current
            ){

                link.classList.add("active");

            }

        });

    });

}

/*==================================================
            MOBILE NAVIGATION
==================================================*/

function initMobileNavigation(){

    const toggle =
    document.querySelector(".nav-toggle");

    const nav =
    document.querySelector(".nav-links");

    if(!toggle || !nav) return;

    toggle.addEventListener("click",()=>{

        nav.classList.toggle("active");

        toggle.setAttribute(
            "aria-expanded",
            nav.classList.contains("active")
        );

    });

    document
    .querySelectorAll(".nav-links a")
    .forEach(link=>{

        link.addEventListener("click",()=>{

            nav.classList.remove("active");

            toggle.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });

}

/*==================================================
                SCROLL REVEAL
==================================================*/

function initScrollReveal(){

    const elements =
    document.querySelectorAll(

        ".solution-card," +
        ".why-card," +
        ".project-card," +
        ".about-grid," +
        ".contact-grid"

    );

    const observer =
    new IntersectionObserver(entries=>{

        entries.forEach(entry=>{

            if(entry.isIntersecting){

                entry.target.style.opacity="1";

                entry.target.style.transform=
                "translateY(0)";

            }

        });

    },{

        threshold:.15

    });

    elements.forEach(el=>{

        el.style.opacity="0";

        el.style.transform=
        "translateY(40px)";

        el.style.transition=
        ".8s ease";

        observer.observe(el);

    });

}

/*==================================================
                BACK TO TOP
==================================================*/

function initBackToTop(){

    const button =
    document.createElement("button");

    button.innerHTML="↑";

    button.className="back-to-top";

    document.body.appendChild(button);

    button.addEventListener("click",()=>{

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });

    window.addEventListener("scroll",()=>{

        if(window.scrollY>500){

            button.classList.add("show");

        }
        else{

            button.classList.remove("show");

        }

    });

}

/*==================================================
                CONTACT FORM
==================================================*/

const form =
document.querySelector(".contact-form");

if(form){

    form.addEventListener("submit",e=>{

        e.preventDefault();

        alert(
            "Thank you! Your message has been received."
        );

        form.reset();

    });

}

/*==================================================
                END
==================================================*/