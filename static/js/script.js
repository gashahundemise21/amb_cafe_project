/**
 * AMB CAFE PROJECT - CORE JAVASCRIPT
 * Optimized for Sidebar behavior and Dynamic Menu loading.
 */

const API_URL = "/api/menu/";

/**
 * 1. DYNAMIC MENU LOADING
 */
async function loadDynamicMenu() {
    const currentLang = document.documentElement.lang; 
    
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("Database connection failed");
        const items = await response.json();

        const categoryList = document.getElementById('category-list');
        const mainContent = document.getElementById('main-content');

        const categoryIds = [...new Set(items.map(i => i.category))];

        categoryList.innerHTML = '';
        mainContent.innerHTML = '';

        categoryIds.forEach(catId => {
            const sample = items.find(i => i.category === catId);
            
            let catDisplayName = sample.category_name; 
            if (currentLang === 'or') catDisplayName = sample.category_name_oromo || sample.category_name;
            if (currentLang === 'am') catDisplayName = sample.category_name_amharic || sample.category_name;

            const scrollId = sample.category_name.toLowerCase().replace(/\s+/g, '-');

            categoryList.innerHTML += `
          <div>
           <a href="#${scrollId}" style="text-decoration:none">
            <img src="${sample.image}" class="category-img"> <!-- Use a class instead of inline style -->
            <p>${catDisplayName}</p>
           </a>
        </div>`;

            const section = document.createElement('div');
            section.id = scrollId;
            section.className = 'menu-section';
            section.innerHTML = `<h2>${catDisplayName}</h2>`;

            items.filter(i => i.category === catId).forEach(item => {
                let displayName = item.name;
                if (currentLang === 'or') displayName = item.name_oromo || item.name;
                if (currentLang === 'am') displayName = item.name_amharic || item.name;

                section.innerHTML += `
                    <div class="menu-item">
                        <img src="${item.image}" alt="${displayName}" loading="lazy">
                        <div class="info">
                            <h3>${displayName}</h3>
                            <p class="price">${item.price} ETB</p>
                        </div>
                        <button class="add-btn" onclick="addToCart(${item.id}, '${displayName}')">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>`;
            });
            mainContent.appendChild(section);
        });

    } catch (err) {
        console.error("Error connecting to MySQL API:", err);
    }
}

/**
 * 2. SIDEBAR LOGIC (THE FIX)
 */
function toggleMenu() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    
    if (!sidebar) return;

    const isOpen = sidebar.classList.toggle('open');
    
    if (isOpen) {
        if (overlay) overlay.style.display = 'block';
        document.body.style.overflow = 'hidden'; 
    } else {
        if (overlay) overlay.style.display = 'none';
        document.body.style.overflow = 'auto'; 
    }
}

// Function to close sidebar specifically
function closeSidebar() {
    const sidebar = document.getElementById('sidebar');
    if (sidebar && sidebar.classList.contains('open')) {
        toggleMenu();
    }
}

/**
 * 3. INTERACTION LOGIC (SIDEBAR LINKS)
 */
document.addEventListener('DOMContentLoaded', () => {
    loadDynamicMenu();

    // Fix for "Menu" link in Sidebar
    const menuLink = document.querySelector('.sidebar a[href="#"], .sidebar a[href="/"]');
    if (menuLink) {
        menuLink.addEventListener('click', (e) => {
            // Close the sidebar
            closeSidebar();
            // Scroll to top of menu
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Fix for "Feedback" link in Sidebar
    const feedbackBtn = document.querySelector('.open-feedback-btn');
    const feedbackModal = document.getElementById('feedback-modal');
    
    if (feedbackBtn) {
        feedbackBtn.addEventListener('click', (e) => {
            e.preventDefault();
            // 1. Close the sidebar first
            closeSidebar();
            // 2. Open the modal after a tiny delay for smoothness
            setTimeout(() => {
                if (feedbackModal) feedbackModal.style.display = 'flex';
            }, 300);
        });
    }

    // Close Modal via X button
    const closeBtn = document.querySelector('.close-btn');
    if (closeBtn) {
        closeBtn.onclick = () => {
            if (feedbackModal) feedbackModal.style.display = 'none';
        };
    }

    // Close Modal via clicking outside
    window.onclick = (event) => {
        if (event.target == feedbackModal) {
            feedbackModal.style.display = 'none';
        }
    };
});

/**
 * 4. CART LOGIC
 */
function addToCart(id, name) {
    const badge = document.querySelector('.hdr-badge');
    const cartBtn = document.querySelector('.cart-header-btn');

    if (badge) {
        let currentCount = parseInt(badge.innerText) || 0;
        badge.innerText = currentCount + 1;
        
        // 1. Add the bounce animation
        cartBtn.classList.add('cart-pop');
        
        // 2. Remove the animation after it finishes so it can play again next time
        setTimeout(() => {
            cartBtn.classList.remove('cart-pop');
        }, 400);
    }
    
    // Alert or Toast Notification
    console.log(`${name} added to cart`);
}

