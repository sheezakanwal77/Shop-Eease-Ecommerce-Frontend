// ==========================================================================
// Product Catalog Data (24 Unique, Realistic Products)
// ==========================================================================
const productList = [
    {
        id: 1,
        name: "SmartSpace 5-Tier Trouser Hanger",
        category: "home",
        price: 18.99,
        image: "images/box1.jpg",
        badge: "Hot",
        rating: 4.6,
        reviews: 142,
        description: "Maximize your closet space with this multi-functional hanger. Holds five pairs of trousers in a vertical design, made with anti-slip rubber padding."
    },
    {
        id: 2,
        name: "Nomad Grooming & Hygiene Travel Set",
        category: "beauty",
        price: 24.99,
        image: "images/box2.jpg",
        badge: "New",
        rating: 4.8,
        reviews: 64,
        description: "A premium travel-sized personal care bundle. Includes a durable razor, ergonomic toothbrush, charcoal toothpaste, and high-performance deodorant."
    },
    {
        id: 3,
        name: "Aura Minimalist Writing Desk & Chair",
        category: "home",
        price: 289.99,
        image: "images/box3.jpg",
        badge: null,
        rating: 4.9,
        reviews: 32,
        description: "Sleek, minimalist workstation featuring a white solid-frame desk with a storage drawer, paired with an elegant gold-legged tan velvet chair."
    },
    {
        id: 4,
        name: "Galaxy S24 Ultra Elite (512GB)",
        category: "electronics",
        price: 1299.99,
        image: "images/box4.jpg",
        badge: "Hot",
        rating: 4.9,
        reviews: 588,
        description: "Next-gen flagship smartphone. Features an ultra-durable titanium frame, built-in S Pen stylus, and a pro-grade 200MP camera system with advanced AI."
    },
    {
        id: 5,
        name: "Lumina Blending Brush & Cosmetics Kit",
        category: "beauty",
        price: 45.99,
        image: "images/box5.jpg",
        badge: "Sale",
        rating: 4.7,
        reviews: 112,
        description: "Complete professional makeup kit. Features soft synthetic blending brushes, pigmented eyeshadows, blush, mascara, and a pink travel travel pouch."
    },
    {
        id: 6,
        name: "Paws & Claws Complete Wellness Plan",
        category: "pets",
        price: 39.99,
        image: "images/box6.jpg",
        badge: null,
        rating: 4.5,
        reviews: 95,
        description: "Premium wellness package for your pets. Contains organic, grain-free dog/cat food, high-nutrition vitamin bites, dental chews, and interactive toys."
    },
    {
        id: 7,
        name: "Little Explorer Creative Playtime Set",
        category: "toys",
        price: 29.99,
        image: "images/box7.jpg",
        badge: null,
        rating: 4.6,
        reviews: 47,
        description: "Inspire creativity in your kids. This set features a high-density toy glider plane, red retro friction car, colored pencils, and linking star blocks."
    },
    {
        id: 8,
        name: "The Ultimate Dad's Tech & Gear Gift Box",
        category: "electronics",
        price: 189.99,
        image: "images/box8.jpg",
        badge: "Hot",
        rating: 4.8,
        reviews: 218,
        description: "A perfect curated gift set. Includes ANC wireless headphones, instant film camera, portable bluetooth speaker, and premium polarized sunglasses."
    },
    {
        id: 9,
        name: "Verona Striped Linen Shirt & Trousers",
        category: "fashion",
        price: 79.99,
        image: "images/box9.jpg",
        badge: "New",
        rating: 4.4,
        reviews: 83,
        description: "Breathable and chic office-to-evening linen outfit. Features a stylish blue striped button-down shirt paired with tailored high-waisted white trousers."
    },
    {
        id: 10,
        name: "Retro Flare Tailored Trouser Suit",
        category: "fashion",
        price: 84.99,
        image: "images/box10.jpg",
        badge: null,
        rating: 4.5,
        reviews: 71,
        description: "Vintage-inspired women's fashion wear. Features a vertical-striped blue linen shirt, white flared trousers, matching leather belt, and clean accessories."
    },
    {
        id: 11,
        name: "Olive Garden Cropped Vest & Pants Set",
        category: "fashion",
        price: 95.00,
        image: "images/box11.jpg",
        badge: null,
        rating: 4.7,
        reviews: 53,
        description: "Sophisticated modern tailoring. Features a structured double-breasted cropped vest and matching pleated cropped trousers in a rich olive tone."
    },
    {
        id: 12,
        name: "Trailblazer YETI Cooler & Kettle Set",
        category: "home",
        price: 149.99,
        image: "images/box12.jpg",
        badge: "Sale",
        rating: 4.8,
        reviews: 130,
        description: "Heavy-duty outdoor picnic package. Features a leakproof insulated white YETI cooler box paired with a stylish speckled whistling kettle."
    },
    {
        id: 13,
        name: "Honest Beauty 2-in-1 Volumizing Mascara",
        category: "beauty",
        price: 19.99,
        image: "images/box13.jpg",
        badge: "Hot",
        rating: 4.7,
        reviews: 422,
        description: "Award-winning clean beauty formula. Features a nourishing lash primer on one side and a volumizing black mascara on the other. EWG-certified."
    },
    {
        id: 14,
        name: "Spektrum Vacuum Insulated Wine Tumbler",
        category: "home",
        price: 22.50,
        image: "images/box14.jpg",
        badge: null,
        rating: 4.6,
        reviews: 184,
        description: "Double-wall stainless steel tumbler designed to keep your drinks cold or hot for hours. Splash-proof lid and sweat-resistant powder coat."
    },
    {
        id: 15,
        name: "Miniature 'Earth in a Bottle' Vial",
        category: "home",
        price: 14.99,
        image: "images/box15.jpg",
        badge: null,
        rating: 4.3,
        reviews: 29,
        description: "A beautiful artistic keepsake. Features a high-definition model of planet Earth encapsulated in a clean miniature glass vial with a natural cork stopper."
    },
    {
        id: 16,
        name: "Retro Bronze Twin-Bell Alarm Clock",
        category: "home",
        price: 21.99,
        image: "images/box16.jpg",
        badge: null,
        rating: 4.5,
        reviews: 310,
        description: "Vintage-styled mechanical desktop clock. Features a loud twin-bell alarm system, silent sweep movement, solid copper finish, and soft backlight."
    },
    {
        id: 17,
        name: "Rose Gold Silent Sweep Wall Clock",
        category: "home",
        price: 28.00,
        image: "images/box17.jpg",
        badge: "New",
        rating: 4.6,
        reviews: 118,
        description: "Modern minimalist wall decor. Features a silent quartz mechanism, copper-colored hands and numbers on a white face, and a sturdy dust-resistant frame."
    },
    {
        id: 18,
        name: "Cozy Cabin Wooden Perpetual Calendar",
        category: "home",
        price: 16.99,
        image: "images/box18.jpg",
        badge: "Sale",
        rating: 4.7,
        reviews: 79,
        description: "Charming customizable desk block calendar in a house-shaped wooden frame, complete with a decorative miniature blue clock accent."
    },
    {
        id: 19,
        name: "Qualiz Heavy-Duty Metal Lemon Squeezer",
        category: "home",
        price: 12.99,
        image: "images/box19.jpg",
        badge: null,
        rating: 4.8,
        reviews: 520,
        description: "Premium food-grade stainless steel citrus squeezer. Highly ergonomic handles provide maximum leverage to extract juice effortlessly."
    },
    {
        id: 20,
        name: "HydroSport Leakproof Water Bottle (1L)",
        category: "home",
        price: 19.99,
        image: "images/box20.jpg",
        badge: "Hot",
        rating: 4.7,
        reviews: 345,
        description: "High-performance hydration bottle. Features a fast-flowing drinking spout, one-click open flip lid, leakproof locking ring, and carry strap."
    },
    {
        id: 21,
        name: "Coriff Heart-Loop Insulated Bottle Set",
        category: "home",
        price: 34.99,
        image: "images/box21.jpg",
        badge: null,
        rating: 4.8,
        reviews: 86,
        description: "Pack of two double-walled vacuum stainless steel bottles (neon pink & yellow). Features unique heart-shaped loop caps for easy carry."
    },
    {
        id: 22,
        name: "SmartTouch Contactless Soap Dispenser",
        category: "home",
        price: 29.99,
        image: "images/box22.jpg",
        badge: "New",
        rating: 4.6,
        reviews: 198,
        description: "Automatic motion-activated liquid soap dispenser. Stylish copper finish, adjustable soap volume settings, and clean drip-free nozzle."
    },
    {
        id: 23,
        name: "Eira Vancouver Reusable Facial Rounds",
        category: "beauty",
        price: 18.50,
        image: "images/box23.jpg",
        badge: "Sale",
        rating: 4.9,
        reviews: 154,
        description: "Zero-waste beauty essential. Includes 12 washable double-sided bamboo cotton rounds, a neat bamboo storage holder, and a mesh wash bag."
    },
    {
        id: 24,
        name: "Saffiano Luxury Red Tote & Wallet Set",
        category: "fashion",
        price: 119.99,
        image: "images/box24.jpg",
        badge: "Hot",
        rating: 4.9,
        reviews: 210,
        description: "Crafted from scratch-resistant red Saffiano leather. Spacious tote handbag with gold-finished hardware, paired with a matching slim wallet."
    }
];

// ==========================================================================
// Filtering State
// ==========================================================================
let activeCategory = "all";
let searchFilterQuery = "";
let cartItemCount = 0;

// ==========================================================================
// Dynamic Render Functions
// ==========================================================================

// Build SVG Star Rating system based on numeric value
function buildStarsHTML(rating) {
    let stars = "";
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 1; i <= 5; i++) {
        if (i <= fullStars) {
            stars += `
                <svg class="rating-star" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
            `;
        } else if (i === fullStars + 1 && hasHalfStar) {
            stars += `
                <svg class="rating-star" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" style="opacity: 0.7;">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
            `;
        } else {
            stars += `
                <svg class="rating-star" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
            `;
        }
    }
    return stars;
}

// Generate the visual representation for categories mapping
function getCategoryLabel(category) {
    const labels = {
        home: "Home & Living",
        beauty: "Beauty & Care",
        electronics: "Electronics",
        toys: "Kids & Toys",
        fashion: "Fashion",
        pets: "Pets"
    };
    return labels[category] || category;
}

// Main Render Products function
function renderProducts() {
    const productContainer = document.getElementById("productContainer");
    const noProductsMsg = document.getElementById("noProductsMsg");
    
    // Filter logic combining both Category Selection and Search Input
    const filteredProducts = productList.filter(product => {
        const matchesCategory = (activeCategory === "all" || product.category === activeCategory);
        const matchesSearch = (
            product.name.toLowerCase().includes(searchFilterQuery) || 
            product.description.toLowerCase().includes(searchFilterQuery) ||
            getCategoryLabel(product.category).toLowerCase().includes(searchFilterQuery)
        );
        return matchesCategory && matchesSearch;
    });
    
    // Handle empty state
    if (filteredProducts.length === 0) {
        productContainer.style.display = "none";
        noProductsMsg.style.display = "block";
        return;
    }
    
    productContainer.style.display = "grid";
    noProductsMsg.style.display = "none";
    
    // Generate Cards HTML markup
    let htmlOutput = "";
    filteredProducts.forEach(product => {
        const badgeHTML = product.badge 
            ? `<span class="badge-tag badge-${product.badge.toLowerCase()}">${product.badge}</span>` 
            : "";
            
        htmlOutput += `
            <div class="card" data-id="${product.id}">
                <div class="card-img-wrapper">
                    ${badgeHTML}
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                </div>
                <div class="card-content">
                    <div class="product-meta">
                        <span class="product-cat">${getCategoryLabel(product.category)}</span>
                        <div class="rating-container">
                            ${buildStarsHTML(product.rating)}
                            <span class="rating-val">(${product.reviews})</span>
                        </div>
                    </div>
                    <h3>${product.name}</h3>
                    <p>${product.description}</p>
                    <div class="card-footer">
                        <span class="price">$${product.price.toFixed(2)}</span>
                        <button class="add-btn" onclick="triggerAddToCart(${product.id}, '${product.name.replace(/'/g, "\\'")}')">
                            Add To Cart
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
    
    productContainer.innerHTML = htmlOutput;
}

// ==========================================================================
// Interactive Cart Logic & Toasts
// ==========================================================================
function triggerAddToCart(productId, productName) {
    // Increment Count
    cartItemCount++;
    document.getElementById("count").textContent = cartItemCount;
    
    // Create professional toast notification
    const toastContainer = document.getElementById("toastContainer");
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `
        <svg class="toast-success-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span>${productName} added to cart!</span>
    `;
    
    toastContainer.appendChild(toast);
    
    // Auto-remove toast from DOM after animations finish (3 seconds total)
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// ==========================================================================
// Event Listeners Setup
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    // 1. Initial Page Render
    renderProducts();
    
    // 2. Setup Category Filter Click Handles
    const filterButtons = document.querySelectorAll(".filter-btn");
    filterButtons.forEach(button => {
        button.addEventListener("click", function() {
            // Remove active state from current and assign to clicked
            document.querySelector(".filter-btn.active").classList.remove("active");
            this.classList.add("active");
            
            // Set state and render
            activeCategory = this.getAttribute("data-category");
            renderProducts();
        });
    });
    
    // 3. Search Keyup Event handling with Debounce-like instant response
    const searchInput = document.getElementById("search");
    searchInput.addEventListener("input", function() {
        searchFilterQuery = this.value.toLowerCase().trim();
        renderProducts();
    });
    
    // 4. Responsive Mobile Nav Menu Toggle
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");
    
    menuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("mobile-active");
    });
    
    // Close nav menu on mobile when a link is clicked
    const navLinks = navMenu.querySelectorAll("a");
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("mobile-active");
            
            // Set active class on navigation links
            navMenu.querySelector("a.active").classList.remove("active");
            link.classList.add("active");
        });
    });
});