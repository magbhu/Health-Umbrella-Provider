/* layout.js */

async function loadComponent(elementId, filePath) {
    try {
        const response = await fetch(filePath);
        if (response.ok) {
            const content = await response.text();
            document.getElementById(elementId).innerHTML = content;
            
            // After loading navbar, run the highlight function
            if (elementId === 'navbar-container') {
                setActiveNav();
            }
        } else {
            console.error(`Error loading ${filePath}`);
        }
    } catch (error) {
        console.error(`Fetch error:`, error);
    }
}

// Function to highlight the current menu item
function setActiveNav() {
    const path = window.location.pathname;
    const page = path.split("/").pop(); // Get filename (e.g., 'fleet.html')

    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        // Remove active class from all first
        item.classList.remove('active');

        // Logic to add active class based on filename
        const href = item.getAttribute('href');
        
        if (href === page || (page === '' && href === 'index.html')) {
            item.classList.add('active');
        }
    });
}

document.addEventListener("DOMContentLoaded", () => {
    loadComponent("header-container", "header.html");
    loadComponent("navbar-container", "navbar.html");
});