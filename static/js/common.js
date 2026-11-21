
// Load Navbar
fetch("/template/navbar.html")
    .then(response => {
        if (!response.ok) {
            throw new Error("Navbar file not found: " + response.status);
        }
        return response.text();
    })
    .then(data => {
        const navbar = document.getElementById("navbar");

        if (!navbar) return;

        navbar.innerHTML = data;

        // Highlight the current page
        const currentPage = window.location.pathname.split("/").pop() || "index.html";

        document.querySelectorAll(".nav-items a").forEach(link => {
            const linkPage = link.getAttribute("href");

            if (
                linkPage === currentPage &&
                !link.classList.contains("nav-btn")
            ) {
                link.classList.add("active");
            }
        });
    })
    .catch(error => console.error("Navbar loading error:", error));


// Load Footer
fetch("/template/footer.html")
    .then(response => {
        if (!response.ok) {
            throw new Error("Footer file not found: " + response.status);
        }
        return response.text();
    })
    .then(data => {
        const footer = document.getElementById("footer");

        if (footer) {
            footer.innerHTML = data;
        }
    })
    .catch(error => console.error("Footer loading error:", error));


// Hamburger Menu
function toggleMenu() {
    const navItems = document.getElementById("navItems");
    const menuIcon = document.querySelector(".menu-toggle i");

    if (!navItems || !menuIcon) return;

    navItems.classList.toggle("active");

    if (navItems.classList.contains("active")) {
        menuIcon.classList.replace("fa-bars", "fa-xmark");
    } else {
        menuIcon.classList.replace("fa-xmark", "fa-bars");
    }
}
