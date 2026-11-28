/*
|--------------------------------------------------------------------------
| Portfolio animations
|--------------------------------------------------------------------------
| Typing text, reveal on scroll, counters, cursor, tilt, parallax,
| mobile menu, smooth scroll and copy-email button.
*/

// Tell the CSS that JavaScript is running (CSS uses this for reveal animations)
document.documentElement.classList.add("js");

(function () {

    /* ---------- Small helpers ---------- */

    // Find one element
    function $(selector, parent) {
        return (parent || document).querySelector(selector);
    }

    // Find many elements and return them as a normal array
    function $$(selector, parent) {
        return Array.from((parent || document).querySelectorAll(selector));
    }

    // True if the visitor prefers less motion (we then skip animations)
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;


    /* ---------- 1. Split the hero name into letters (for the letter animation) ---------- */

    function splitNameIntoLetters() {
        let letterNumber = 0;

        $$("#nm .ln").forEach(function (line) {
            const text = line.textContent;
            line.textContent = "";

            text.split("").forEach(function (letter) {
                const span = document.createElement("span");
                span.className = "ch";
                span.style.setProperty("--i", letterNumber);
                span.textContent = letter;
                line.appendChild(span);
                letterNumber++;
            });
        });
    }


    /* ---------- 2. Typing text in the hero ("I'm a ...") ---------- */

    const roles = [
        "web developer.",
        "Laravel and MySQL builder.",
        "Bootstrap layout designer.",
        "fast learner."
    ];

    const typedElement = $("#ty");
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeRole() {
        const word = roles[roleIndex];
        typedElement.textContent = word.slice(0, charIndex);

        if (!isDeleting && charIndex < word.length) {
            // Still typing the word
            charIndex++;
            setTimeout(typeRole, 70);
        } else if (!isDeleting) {
            // Word finished: wait, then start deleting
            isDeleting = true;
            setTimeout(typeRole, 1500);
        } else if (charIndex > 0) {
            // Deleting letters
            charIndex--;
            setTimeout(typeRole, 35);
        } else {
            // Deleted fully: move to the next word
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            setTimeout(typeRole, 300);
        }
    }

    function startTyping() {
        if (!typedElement) return;

        if (reduceMotion) {
            typedElement.textContent = roles[0];
        } else {
            setTimeout(typeRole, 1500);
        }
    }


    /* ---------- 3. Scrolling skills strip (marquee) ---------- */

    function buildMarquee() {
        const marquee = $("#mq");
        if (!marquee) return;

        const skills = [
            "HTML5", "CSS3", "Bootstrap 5", "JavaScript", "PHP", "Laravel",
            "MySQL", "Git", "GitHub", "Composer", "Vercel", "VS Code"
        ];

        // The list is repeated twice so the loop looks endless
        const items = skills.concat(skills);

        marquee.innerHTML = items
            .map(function (skill) {
                return "<span>" + skill + "</span>";
            })
            .join("");
    }


    /* ---------- 4. Navbar: scroll progress bar, sticky style, mobile menu ---------- */

    const progressBar = $("#bar");
    const navbar = $("#nav");
    const menuButton = $("#mb");

    // Open or close the mobile menu
    function toggleMenu(open) {
        if (!navbar) return;

        navbar.classList.toggle("open", open);

        if (menuButton) {
            menuButton.setAttribute("aria-expanded", open);
        }
    }

    // Update the top progress bar and navbar background while scrolling
    function onScroll() {
        const scrollable = document.documentElement.scrollHeight - innerHeight;
        const progress = scrollable > 0 ? scrollY / scrollable : 0;

        if (progressBar) {
            progressBar.style.transform = "scaleX(" + progress + ")";
        }

        if (navbar) {
            navbar.classList.toggle("sc", scrollY > 30);
        }
    }

    function setupNavbar() {
        // Menu button (phones)
        if (menuButton) {
            menuButton.addEventListener("click", function () {
                toggleMenu(!navbar.classList.contains("open"));
            });
        }

        // Close the menu when a link is clicked
        $$("nav ul a").forEach(function (link) {
            link.addEventListener("click", function () {
                toggleMenu(false);
            });
        });

        addEventListener("scroll", onScroll, { passive: true });
        onScroll();
    }


    /* ---------- 5. Reveal on scroll + number counters ---------- */

    // Count a number from 0 up to its data-n value
    function countUp(element) {
        const target = Number(element.dataset.n);
        let startTime = null;

        if (reduceMotion) {
            element.textContent = target;
            return;
        }

        function step(time) {
            if (startTime === null) startTime = time;

            const progress = Math.min((time - startTime) / 1200, 1);
            const eased = 1 - Math.pow(1 - progress, 3);

            element.textContent = Math.round(target * eased);

            if (progress < 1) {
                requestAnimationFrame(step);
            }
        }

        requestAnimationFrame(step);
    }

    function setupReveal() {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;

                const element = entry.target;

                element.classList.add("in");
                observer.unobserve(element);

                // Start counters inside this element
                $$("[data-n]", element).forEach(countUp);

                // Or the element itself, if it is a counter
                if (element.hasAttribute("data-n")) {
                    countUp(element);
                }
            });
        }, { threshold: 0.15 });

        $$(".rv, .pr div").forEach(function (element) {
            observer.observe(element);
        });
    }


    /* ---------- 6. Highlight the active link in the navbar ---------- */

    function setupActiveLink() {
        const links = $$("nav ul a");

        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;

                links.forEach(function (link) {
                    const isCurrent = link.getAttribute("href") === "#" + entry.target.id;
                    link.classList.toggle("on", isCurrent);
                });
            });
        }, { rootMargin: "-45% 0px -50% 0px" });

        $$("section[id]").forEach(function (section) {
            observer.observe(section);
        });
    }


    /* ---------- 7. Hero shapes move slightly with the mouse (parallax) ---------- */

    function setupParallax() {
        const art = $("#art");
        if (reduceMotion || !art) return;

        addEventListener("mousemove", function (event) {
            const x = event.clientX / innerWidth - 0.5;
            const y = event.clientY / innerHeight - 0.5;

            $$("[data-d]", art).forEach(function (shape) {
                const depth = Number(shape.dataset.d);
                shape.style.transform = "translate(" + (x * depth) + "px, " + (y * depth) + "px)";
            });
        });
    }


    /* ---------- 8. Custom cursor ring (desktop only) ---------- */

    function setupCursor() {
        const cursor = $("#cur");
        const hasMouse = matchMedia("(hover:hover)").matches;

        if (!cursor || reduceMotion || !hasMouse) return;

        let currentX = 0;
        let currentY = 0;
        let targetX = 0;
        let targetY = 0;

        // Remember where the mouse is
        addEventListener("mousemove", function (event) {
            targetX = event.clientX;
            targetY = event.clientY;
            cursor.style.opacity = 1;
        });

        // The ring follows the mouse smoothly
        function follow() {
            currentX += (targetX - currentX) * 0.18;
            currentY += (targetY - currentY) * 0.18;

            const left = currentX - cursor.offsetWidth / 2;
            const top = currentY - cursor.offsetHeight / 2;
            cursor.style.transform = "translate(" + left + "px, " + top + "px)";

            requestAnimationFrame(follow);
        }
        follow();

        // The ring grows over links, buttons and cards
        $$("a, .btn, .sk, .st").forEach(function (item) {
            item.addEventListener("mouseenter", function () {
                cursor.classList.add("big");
            });
            item.addEventListener("mouseleave", function () {
                cursor.classList.remove("big");
            });
        });
    }


    /* ---------- 9. 3D tilt effect on the project mockups ---------- */

    function setupTilt() {
        if (reduceMotion) return;

        $$(".vis").forEach(function (panel) {
            const mockup = $(".mk", panel);
            if (!mockup) return;

            panel.addEventListener("mousemove", function (event) {
                const box = panel.getBoundingClientRect();
                const x = (event.clientX - box.left) / box.width - 0.5;
                const y = (event.clientY - box.top) / box.height - 0.5;

                mockup.style.transform = "rotateY(" + (x * 18) + "deg) rotateX(" + (-y * 18) + "deg)";
            });

            panel.addEventListener("mouseleave", function () {
                mockup.style.transform = "";
            });
        });
    }


    /* ---------- 10. Smart Parking mockup: slots change by themselves ---------- */

    function setupParkingMockup() {
        const grid = $("#pk");
        if (!grid) return;

        const takenSlots = [0, 2, 3, 5, 6, 9, 11, 12, 15, 18];
        const selectedSlot = 13;
        const slots = [];

        // Create the 20 parking slots
        for (let number = 0; number < 20; number++) {
            const slot = document.createElement("div");
            slot.className = "sl" + (takenSlots.includes(number) ? " t" : "");
            grid.appendChild(slot);
            slots.push(slot);
        }

        // The selected slot has its own style
        slots[selectedSlot].className = "sl s";

        // Every 0.9 seconds one random slot changes between free and taken
        if (!reduceMotion) {
            setInterval(function () {
                const random = Math.floor(Math.random() * 20);
                if (random === selectedSlot) return;
                slots[random].classList.toggle("t");
            }, 900);
        }
    }


    /* ---------- 11. Eventify mockup: calendar dots ---------- */

    function setupCalendarMockup() {
        const calendar = $("#cal");
        if (!calendar) return;

        // Day number -> colour class
        const highlighted = { 4: "h1", 11: "h2", 12: "h2", 19: "h3", 26: "h1" };

        for (let day = 0; day < 35; day++) {
            const dot = document.createElement("i");

            if (highlighted[day]) {
                dot.className = highlighted[day];
            }

            calendar.appendChild(dot);
        }
    }


    /* ---------- 12. Smooth scroll for links like #contact ("Let's talk" button) ---------- */

    function setupSmoothScroll() {
        $$('a[href^="#"]').forEach(function (link) {
            link.addEventListener("click", function (event) {
                const id = link.getAttribute("href");
                if (id.length < 2) return;

                const target = $(id);
                if (!target) return;

                event.preventDefault();

                // Leave space for the fixed navbar (not needed for the top of the page)
                const navbarSpace = id === "#hero" ? 0 : 70;
                const top = target.getBoundingClientRect().top + window.pageYOffset - navbarSpace;

                window.scrollTo({
                    top: top,
                    behavior: reduceMotion ? "auto" : "smooth"
                });

                // Show the section name in the address bar
                if (history.replaceState) {
                    history.replaceState(null, "", id);
                }
            });
        });
    }


    /* ---------- 13. "Copy email" button ---------- */

    function setupCopyEmail() {
        const button = $("#copy");
        if (!button) return;

        // Show "Copied!" for a moment, then go back to the normal text
        function showCopied() {
            button.textContent = "Copied!";
            setTimeout(function () {
                button.textContent = "Copy email";
            }, 1800);
        }

        // Old-browser fallback using a hidden text box
        function copyWithFallback(text) {
            const box = document.createElement("textarea");
            box.value = text;
            document.body.appendChild(box);
            box.select();

            try {
                document.execCommand("copy");
            } catch (error) {
                // Nothing else to do
            }

            document.body.removeChild(box);
            showCopied();
        }

        button.addEventListener("click", function () {
            const email = button.dataset.email;

            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(email).then(showCopied, showCopied);
            } else {
                copyWithFallback(email);
            }
        });
    }


    /* ---------- Start everything ---------- */

    splitNameIntoLetters();
    startTyping();
    buildMarquee();
    setupNavbar();
    setupReveal();
    setupActiveLink();
    setupParallax();
    setupCursor();
    setupTilt();
    setupParkingMockup();
    setupCalendarMockup();
    setupSmoothScroll();
    setupCopyEmail();

})();