    //  home section
var typed = new Typed(".text",{
    strings:["Full Stack Developer","Mern Stack Developer","Web Developer","Frontend Developer"],
    typeSpeed:50,
    backSpeed:50,
    backDelay:1000,
    loop:true
})


    const navLinks = document.querySelectorAll(
        ".navbar-container .links a[href^='#']"
    );

    const sections = document.querySelectorAll(
        "#home, #project, #skill, #about, #contactsection"
    );

    const navToggle = document.getElementById("nav-toggle");

    // Navbar link click
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            if (navToggle) {
                navToggle.checked = false;
            }
        });
    });

    // Detect current section while scrolling
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const currentId = entry.target.id;

                navLinks.forEach(link => {
                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === `#${currentId}`
                    );
                });
            }
        });
    }, {
        root: null,
        rootMargin: "-20% 0px -60% 0px",
        threshold: 0
    });

    sections.forEach(section => {
        observer.observe(section);
    });










