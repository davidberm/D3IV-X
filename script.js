/* =========================================================
   D3IVØX — PORTFOLIO ENGINE
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const pages = document.querySelectorAll(".page");
    const navLinks = document.querySelectorAll("[data-page]");

    let typingTimer = null;


    /* =====================================================
       NAVEGACIÓN
       ===================================================== */

    function showPage(pageId) {

        clearTimeout(typingTimer);

        pages.forEach(page => {
            page.classList.remove("active-page");
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
        });


        const target = document.getElementById(pageId);

        if (!target) return;


        target.classList.add("active-page");


        document
            .querySelectorAll(`[data-page="${pageId}"]`)
            .forEach(link => {
                link.classList.add("active");
            });


        window.scrollTo({
            top: 0,
            behavior: "instant"
        });


        /* Reiniciar animaciones */

        restartAnimations(target);


        /* Activar máquina de escribir */

        if (pageId === "home") {
            startTyping();
        }

    }


    /* =====================================================
       EVENTOS DE NAVEGACIÓN
       ===================================================== */

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            const page = link.dataset.page;

            if (page) {
                showPage(page);
            }

        });

    });


    /* =====================================================
       BOTÓN CONTACTO
       ===================================================== */

    const contactLink = document.querySelector(".nav-contact");

    if (contactLink) {

        contactLink.addEventListener("click", event => {

            event.preventDefault();

            const footer = document.querySelector("#contact");

            if (footer) {

                footer.scrollIntoView({
                    behavior: "smooth"
                });

            }

        });

    }


    /* =====================================================
       MÁQUINA DE ESCRIBIR
       ===================================================== */

    function startTyping() {

        const element =
            document.querySelector(".hero-description");

        if (!element) return;


        const text =
            "Estudiante de Ingeniería en Computación interesado en sistemas, redes, desarrollo web y ciberseguridad.";


        clearTimeout(typingTimer);


        element.textContent = "";

        element.classList.add("typing-active");


        let index = 0;


        function write() {

            if (index < text.length) {

                element.textContent += text.charAt(index);

                index++;

                typingTimer = setTimeout(write, 17);

            } else {

                setTimeout(() => {

                    element.classList.remove(
                        "typing-active"
                    );

                }, 500);

            }

        }


        write();

    }


    /* =====================================================
       REINICIAR ANIMACIONES CSS
       ===================================================== */

    function restartAnimations(container) {

        const animatedElements =
            container.querySelectorAll(
                ".section-header, " +
                ".timeline-item, " +
                ".skill-category, " +
                ".project-feature, " +
                ".activity-card, " +
                ".about-grid, " +
                ".hero-content, " +
                ".hero-profile"
            );


        animatedElements.forEach(element => {

            element.style.animation = "none";

            /* Force reflow */

            void element.offsetWidth;

            element.style.animation = "";

        });

    }


    /* =====================================================
       EFECTO DE ENTRADA INICIAL
       ===================================================== */

    startTyping();


    /* =====================================================
       MICRO EFECTO EN TARJETAS
       ===================================================== */

    const cards =
        document.querySelectorAll(
            ".info-card, .skill-category"
        );


    cards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transition =
                "transform .25s ease, border-color .25s ease";

        });

    });


    /* =====================================================
       ANIMACIÓN DE NÚMEROS
       ===================================================== */

    const achievement =
        document.querySelector(".achievement strong");


    if (achievement) {

        const originalText =
            achievement.textContent.trim();


        achievement.textContent = "0";


        let current = 0;

        const target =
            parseInt(
                originalText.replace(/\D/g, "")
            ) || 10;


        function countNumber() {

            current++;

            achievement.textContent =
                "TOP " + current;


            if (current < target) {

                setTimeout(
                    countNumber,
                    35
                );

            }

        }


        setTimeout(
            countNumber,
            500
        );

    }


    /* =====================================================
       TECLAS DE NAVEGACIÓN
       ===================================================== */

    document.addEventListener("keydown", event => {

        const pagesArray =
            Array.from(pages);


        const currentIndex =
            pagesArray.findIndex(
                page =>
                    page.classList.contains(
                        "active-page"
                    )
            );


        if (event.key === "ArrowRight") {

            const next =
                (currentIndex + 1) %
                pagesArray.length;


            showPage(
                pagesArray[next].id
            );

        }


        if (event.key === "ArrowLeft") {

            const previous =
                (currentIndex - 1 +
                    pagesArray.length) %
                pagesArray.length;


            showPage(
                pagesArray[previous].id
            );

        }

    });

});


/* =========================================================
   PARTICULAS ALEATORIAS DEL FONDO
   ========================================================= */

const particlesContainer = document.querySelector(".particles");

if (particlesContainer) {

    // Cantidad equilibrada de partículas
    const particleCount = 250;

    for (let i = 0; i < particleCount; i++) {

        const particle = document.createElement("span");

        particle.classList.add("particle");

        /* -----------------------------------------
           POSICIÓN ALEATORIA
        ----------------------------------------- */

        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;


        /* -----------------------------------------
           TAMAÑO ALEATORIO
        ----------------------------------------- */

        const size = Math.random() * 3 + 1;

        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;


        /* -----------------------------------------
           VELOCIDAD
           
           Intermedia:
           ni demasiado rápido
           ni demasiado lento
        ----------------------------------------- */

        const duration = Math.random() * 8 + 14;

        particle.style.setProperty(
            "--duration",
            `${duration}s`
        );


        /* -----------------------------------------
           PARPADEO
        ----------------------------------------- */

        const opacityDuration = Math.random() * 4 + 5;

        particle.style.setProperty(
            "--opacity-duration",
            `${opacityDuration}s`
        );


        /* -----------------------------------------
           MOVIMIENTO

           Cada punto se mueve diferente.
        ----------------------------------------- */

        const moveX = Math.random() * 100 - 50;
        const moveY = Math.random() * 100 - 50;

        particle.style.setProperty(
            "--move-x",
            `${moveX}px`
        );

        particle.style.setProperty(
            "--move-y",
            `${moveY}px`
        );


        /* -----------------------------------------
           DESFASE

           Evita que todos se muevan al mismo tiempo.
        ----------------------------------------- */

        const delay = Math.random() * -20;

        particle.style.setProperty(
            "--delay",
            `${delay}s`
        );


        particlesContainer.appendChild(particle);
    }
}