const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursor-follower');

function updateCursor(x, y) {
    cursor.style.left = x + 'px';
    cursor.style.top = y + 'px';
    
    setTimeout(() => {
        cursorFollower.style.transform = `translate(calc(${x}px - 50%), calc(${y}px - 50%))`;
    }, 50);
}

document.addEventListener('mousemove', (e) => {
    updateCursor(e.clientX, e.clientY);
});

document.addEventListener('touchmove', (e) => {
    const touch = e.touches[0];
    updateCursor(touch.clientX, touch.clientY);
}, { passive: true });

const menuBtn = document.getElementById('menu-btn');
const navLinks = document.querySelector('.nav-links');

if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = menuBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });

    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = menuBtn.querySelector('i');
            if(icon) {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    });
}

const interactives = document.querySelectorAll('a, button, .product-card');

interactives.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursorFollower.style.width = '50px';
        cursorFollower.style.height = '50px';
        cursorFollower.style.backgroundColor = 'rgba(0, 242, 254, 0.1)';
        cursorFollower.style.borderColor = 'transparent';
    });
    
    el.addEventListener('mouseleave', () => {
        cursorFollower.style.width = '30px';
        cursorFollower.style.height = '30px';
        cursorFollower.style.backgroundColor = 'transparent';
        cursorFollower.style.borderColor = 'var(--accent-secondary)';
    });
});

const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if(window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

let cartCount = 0;
const cartCountEl = document.querySelector('.cart-count');

function bindCartButtons() {
    const addBtns = document.querySelectorAll('.add-to-cart');
    addBtns.forEach(btn => {
        // remove old listeners if any by cloning
        const newBtn = btn.cloneNode(true);
        btn.parentNode.replaceChild(newBtn, btn);
        
        newBtn.addEventListener('click', function(e) {
            this.innerHTML = '<i class="fa-solid fa-check"></i>';
            this.style.background = 'var(--accent-primary)';
            this.style.color = '#000';
            
            cartCount++;
            cartCountEl.textContent = cartCount;
            
            setTimeout(() => {
                this.innerHTML = '<i class="fa-solid fa-plus"></i>';
                this.style.background = 'var(--bg-surface)';
                this.style.color = 'var(--text-primary)';
            }, 1500);
        });
        
        newBtn.addEventListener('mouseenter', () => {
            cursorFollower.style.width = '50px';
            cursorFollower.style.height = '50px';
            cursorFollower.style.backgroundColor = 'rgba(0, 242, 254, 0.1)';
            cursorFollower.style.borderColor = 'transparent';
        });
        newBtn.addEventListener('mouseleave', () => {
            cursorFollower.style.width = '30px';
            cursorFollower.style.height = '30px';
            cursorFollower.style.backgroundColor = 'transparent';
            cursorFollower.style.borderColor = 'var(--accent-secondary)';
        });
    });
}

// 50 High Quality Products rendering logic
const imagePool = [
    { src: "./images/smart_plug_en_1774275068477.png", name: "Smart Wi-Fi Plug", basePrice: 25 },
    { src: "./images/smart_bulb_en_1774275083473.png", name: "Smart LED Light", basePrice: 35 },
    { src: "./images/smart_cam_en_1774275100756.png", name: "Perimeter Security Camera", basePrice: 120 },
    { src: "./images/smart_lock_en_1774285036327.png", name: "Smart Door Lock", basePrice: 180 },
    { src: "./images/smart_thermostat_en_1774285053028.png", name: "Smart Thermostat", basePrice: 145 },
    { src: "./images/smart_speaker_en_1774285068343.png", name: "Home Smart Speaker", basePrice: 85 },
    { src: "./images/robot_vacuum_en_1774285090061.png", name: "Robot Vacuum Cleaner", basePrice: 299 }
];

const adjectives = ["Pro", "Lite", "Max XS", "Ultra", "V2", "Plus", "Edition", "Core", "Mini", "Essential", "Premium"];
const allProducts = [];

for(let i=0; i<50; i++) {
    const base = imagePool[i % imagePool.length];
    const modifier = adjectives[i % adjectives.length];
    const priceRandom = Math.floor(i * 1.5) + (i % 5);
    allProducts.push({
        id: i + 1,
        name: i < 7 ? base.name : `${base.name} ${modifier}`,
        price: i < 7 ? base.basePrice : base.basePrice + priceRandom,
        image: base.src,
        desc: `High quality ${base.name.toLowerCase()} allowing full remote control. Seamlessly integrates with Apple Home, Google, and Alexa.`
    });
}

const gridContainer = document.getElementById('products-grid-container');
const loadMoreBtn = document.getElementById('load-more-btn');
let displayedCount = 0;
const BATCH_SIZE = 9; // Display 9 products initially, then load more

function renderProducts(startIndex, count) {
    let html = '';
    const endIndex = Math.min(startIndex + count, allProducts.length);
    
    for (let i = startIndex; i < endIndex; i++) {
        const prod = allProducts[i];
        let badgeHtml = i === 0 || i === 3 || i === 6 ? '<div class="badges"><span class="badge new">New</span></div>' : '';
        
        html += `
            <div class="product-card">
                <div class="img-wrapper">
                    <img src="${prod.image}" alt="${prod.name}">
                    ${badgeHtml}
                </div>
                <div class="product-info">
                    <h3>${prod.name}</h3>
                    <p class="desc">${prod.desc}</p>
                    <div class="price-row">
                        <span class="price">$${prod.price.toFixed(2)}</span>
                        <button class="btn btn-icon add-to-cart"><i class="fa-solid fa-plus"></i></button>
                    </div>
                </div>
            </div>
        `;
    }
    
    if(startIndex === 0) {
        gridContainer.innerHTML = html;
    } else {
        gridContainer.insertAdjacentHTML('beforeend', html);
    }
    
    displayedCount = endIndex;
    
    // Add hover listeners for newly added cards
    const newCards = document.querySelectorAll('.product-card:not(.has-hover-fx)');
    newCards.forEach(el => {
        el.classList.add('has-hover-fx');
        el.addEventListener('mouseenter', () => {
            cursorFollower.style.width = '50px';
            cursorFollower.style.height = '50px';
            cursorFollower.style.backgroundColor = 'rgba(0, 242, 254, 0.1)';
            cursorFollower.style.borderColor = 'transparent';
        });
        
        el.addEventListener('mouseleave', () => {
            cursorFollower.style.width = '30px';
            cursorFollower.style.height = '30px';
            cursorFollower.style.backgroundColor = 'transparent';
            cursorFollower.style.borderColor = 'var(--accent-secondary)';
        });
    });
    
    bindCartButtons();
    
    if(displayedCount >= allProducts.length) {
        loadMoreBtn.style.display = 'none';
    }
}

// Initial render
renderProducts(0, BATCH_SIZE);

loadMoreBtn.addEventListener('click', () => {
    // Load 12 more products per click
    renderProducts(displayedCount, 12);
});
