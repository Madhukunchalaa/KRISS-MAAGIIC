/**
 * Kriss Maagiic Crystals — Master Application Logic
 * Implements: Geolocation Pricing, E-Commerce, Custom Forms, Booking Calendar & LocalStorage State
 */

// Initialize global state
const state = {
    currency: 'INR', // Default
    currencySymbol: '₹',
    conversionRate: 1, // Will adjust based on geolocation
    country: 'India',
    cart: [],
    products: [],
    bookings: [],
    testimonials: [],
    videos: [],
    selectedDate: null,
    selectedDuration: '30min',
    selectedSlot: null,
    selectedService: null
};

// Default Products (Fallback & Initial Load)
const defaultProducts = [
    {
        id: 'p1',
        name: 'Cosmic Abundance Bracelet',
        category: 'Combination Bracelets',
        image: 'assets/bestsellers.png',
        description: 'A powerful synergy of Citrine, Pyrite, and Clear Quartz designed to attract wealth and business success.',
        chakra: 'Solar Plexus, Crown',
        benefits: 'Attracts financial prosperity, boosts self-confidence, clears energy blocks.',
        whenToUse: 'Wear on your right wrist during business meetings or while working on manifestation goals.',
        howToUse: 'Cleanse with sage before wearing. Charge under the full moon once a month.',
        purpose: 'Wealth & Manifestation',
        problems: 'Financial stagnation, lack of motivation, creative blocks.',
        care: 'Do not expose to water for long periods. Wipe with a dry microfiber cloth.',
        price_inr: 2100,
        price_usd: 45,
        featured: true
    },
    {
        id: 'p2',
        name: 'Aura Shield Black Tourmaline',
        category: 'Healing Crystals',
        image: 'assets/altar.png',
        description: 'Raw high-vibrational Black Tourmaline cluster acting as a premium energetic shield for your home or workspace.',
        chakra: 'Root Chakra',
        benefits: 'Absorbs negative energies, repels psychic attacks, grounds hyperactive minds.',
        whenToUse: 'Place near entryways, electronic devices, or on your office desk.',
        howToUse: 'Keep stationary. Cleanse weekly by putting it on a Selenite plate.',
        purpose: 'Protection & Grounding',
        problems: 'Anxiety, stress from toxic environments, EMF radiation.',
        care: 'Extremely fragile. Keep out of direct sunlight and damp environments.',
        price_inr: 1500,
        price_usd: 35,
        featured: true
    },
    {
        id: 'p3',
        name: 'Rashi Bracelet: Leo Sun Alignment',
        category: 'Rashi Bracelets',
        image: 'https://images.unsplash.com/photo-1611085583191-a3b1a40ffd50?q=80&w=600&auto=format&fit=crop',
        description: 'Bespoke combination of Tiger\'s Eye, Golden Quartz, and Pyrite tailored for individuals born under Leo.',
        chakra: 'Solar Plexus, Sacral',
        benefits: 'Amplifies leadership traits, unlocks raw personal power, brings solar warmth and wealth.',
        whenToUse: 'Wear on your active hand daily.',
        howToUse: 'Activate by holding in your palms and stating your daily affirmations.',
        purpose: 'Leo Astrological Harmony',
        problems: 'Indecisiveness, low energy, self-doubt.',
        care: 'Wipe down after sweating. Roll off gently, do not pull.',
        price_inr: 2500,
        price_usd: 55,
        featured: false
    },
    {
        id: 'p4',
        name: 'Numerology Path 8 Wealth Magnet',
        category: 'Numerology Bracelets',
        image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600&auto=format&fit=crop',
        description: 'Specially calculated crystal arrangement for Life Path or Destiny Number 8 individuals to harness material mastery.',
        chakra: 'Root, Solar Plexus',
        benefits: 'Balances material and spiritual success, strengthens decision making under pressure.',
        whenToUse: 'Wear when handling financial transactions, starting investments, or attending interviews.',
        howToUse: 'Chant financial success mantras while holding the bracelet.',
        purpose: 'Life Path 8 Alignment',
        problems: 'Struggles with financial control, heavy karmic blocks, career instability.',
        care: 'Keep clean of cosmetic applications or perfume spray.',
        price_inr: 2700,
        price_usd: 60,
        featured: true
    },
    {
        id: 'p5',
        name: 'Sacred Amethyst Divine Cluster',
        category: 'Healing Crystals',
        image: 'https://images.unsplash.com/photo-1599707367072-cd6ada2bc375?q=80&w=600&auto=format&fit=crop',
        description: 'Deep violet, premium grade Amethyst cluster direct from Uruguay to open channels of divine wisdom.',
        chakra: 'Third Eye, Crown',
        benefits: 'Induces deep sleep, clears nightmares, stabilizes mood swings, amplifies spiritual visions.',
        whenToUse: 'Place on your bedside table or in your meditation sanctuary.',
        howToUse: 'Meditate near the cluster or hold raw points during breathwork.',
        purpose: 'Spiritual Peace & Sleep',
        problems: 'Insomnia, overthinking, emotional trauma, brain fog.',
        care: 'Do not place in harsh direct sunlight, as the beautiful violet color can fade over time.',
        price_inr: 1800,
        price_usd: 40,
        featured: false
    },
    {
        id: 'p6',
        name: 'Custom Intentions Bracelet (Bespoke)',
        category: 'Customized Bracelets',
        image: 'assets/custom_bracelet.png',
        description: 'Made-to-order crystal bracelet customized entirely by our founder based on your unique spiritual intention or problems.',
        chakra: 'Calculated upon order',
        benefits: 'Directly targets your specific life challenges and astrological chart needs.',
        whenToUse: 'Designed for everyday wear.',
        howToUse: 'Intention is infused during spell casting. Simply wear with clear thoughts.',
        purpose: 'Bespoke Personalized Healing',
        problems: 'Tailored specifically to the problems submitted in your intake form.',
        care: 'Varies by selected crystals. Care card included in physical box.',
        price_inr: 3200,
        price_usd: 75,
        featured: true
    }
];

// Default Testimonials
const defaultTestimonials = [
    { id: 't1', name: 'Ritika Sharma', role: 'Healed & Aligned', text: 'The customized combination bracelet that Kriss suggested literally changed my energy field. I got a job offer within 12 days after wearing it! Infinite gratitude.', stars: 5 },
    { id: 't2', name: 'Michael Thorne', role: 'Tarot Client', text: 'My voice chat tarot reading was scary accurate. It felt like she knew my soul’s struggles. The advice on spell casting was beautiful.', stars: 5 },
    { id: 't3', name: 'Aarav Mehta', role: 'Spiritual Business Owner', text: 'The raw pyrite and tourmaline shield cluster have completely cleared the office blockages. Sales are up 40% and team arguments have ceased.', stars: 5 }
];

// Default Services Config
const services = {
    tarot_voice: {
        id: 'tarot_voice',
        name: 'Tarot Reading — Voice Chat',
        type: 'Tarot Readings',
        desc: 'Delivered via WhatsApp voice notes. Receive detailed, highly personalized audio responses to your burning questions within 24–48 hours of your booked date.',
        inclusions: ['No live timer pressure', 'Submit questions 24-48 hours before', 'Audio recorded directly by the founder', 'Lifetime re-listen access'],
        price_inr_30: 1200,
        price_inr_60: 2000,
        price_usd_30: 30,
        price_usd_60: 50
    },
    tarot_live: {
        id: 'tarot_live',
        name: 'Live Tarot Reading — Video Call',
        type: 'Tarot Readings',
        desc: 'Conducted face-to-face via Zoom or WhatsApp Video. Directly connect with the founder for real-time card pull reveals, instant clarifications, and immediate spiritual guidance.',
        inclusions: ['Live face-to-face interaction', 'Instant card-pull explanations', 'Zoom or WhatsApp video options', 'Live energetic connection'],
        price_inr_30: 2500,
        price_inr_60: 4500,
        price_usd_30: 60,
        price_usd_60: 100
    },
    spell_casting: {
        id: 'spell_casting',
        name: 'Bespoke Spell Casting Ritual',
        type: 'Spell Casting Services',
        desc: 'Custom spell jars, cleansing rituals, or wealth attunement circles performed on your behalf by our founder. Session details and proof of altar magic shared via WhatsApp/email.',
        inclusions: ['Personalized intention crafting', 'Herb, crystal, and candle magic', 'Full altar activation by the founder', 'Photo & video proof of the ritual'],
        price_inr_30: 5000, // Acts as flat fee (duration doesn't strictly apply, treated as standard ritual booking)
        price_inr_60: 8500,
        price_usd_30: 120,
        price_usd_60: 200
    },
    numerology: {
        id: 'numerology',
        name: 'Complete Numerology & Soul Chart',
        type: 'Numerology Sessions',
        desc: 'A comprehensive reading of your core destiny, life path, and karmic lesson numbers. Includes a beautifully crafted PDF report + 15-minute voice consulting session over WhatsApp.',
        inclusions: ['Personalized PDF Blueprint Report', 'Karmic cycle calculations', 'Rashi & numerology alignment', 'WhatsApp voice wrap-up consulting'],
        price_inr_30: 3500,
        price_inr_60: 6000,
        price_usd_30: 80,
        price_usd_60: 140
    }
};

// Geolocation Detection (Detect Country & Currency)
async function detectLocation() {
    const geoTag = document.getElementById('detected-country');
    const currencyTag = document.getElementById('detected-currency');
    
    try {
        const response = await fetch('https://ipapi.co/json/');
        if (!response.ok) throw new Error('API blocked or offline');
        
        const data = await response.json();
        state.country = data.country_name || 'India';
        
        if (data.country_code === 'IN') {
            state.currency = 'INR';
            state.currencySymbol = '₹';
        } else {
            state.currency = 'USD';
            state.currencySymbol = '$';
        }
    } catch (e) {
        console.warn('Geolocation lookup failed, trying timezone fallback:', e.message);
        // Fallback using browser timezone
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
        if (tz && (tz.includes('Calcutta') || tz.includes('Kolkata') || tz.includes('Asia/India'))) {
            state.country = 'India';
            state.currency = 'INR';
            state.currencySymbol = '₹';
        } else {
            state.country = 'International';
            state.currency = 'USD';
            state.currencySymbol = '$';
        }
    }

    // Update UI elements displaying detected country and currency
    if (geoTag) geoTag.textContent = state.country;
    if (currencyTag) currencyTag.textContent = `${state.currency} Mode`;
    
    // Rerender products and prices
    renderAllProducts();
    renderBookingPricing();
}

// State Initializers (Read LocalStorage)
function initStorage() {
    const storedProds = localStorage.getItem('products');
    // Force reset if no products exist, or if they contain old placeholders (e.g., Captain America, green leaves, or broken links)
    if (!storedProds || 
        storedProds.includes('https://images.unsplash.com/photo-1611591437281-460bfbe1220a') ||
        storedProds.includes('https://images.unsplash.com/photo-1569003339405-ea396a5a8a90') ||
        storedProds.includes('https://images.unsplash.com/photo-1535632066927-ab7c9ab60908') ||
        storedProds.includes('https://images.unsplash.com/photo-1596942509397-235227449a0d')) {
        localStorage.setItem('products', JSON.stringify(defaultProducts));
    }
    state.products = JSON.parse(localStorage.getItem('products'));

    if (!localStorage.getItem('testimonials')) {
        localStorage.setItem('testimonials', JSON.stringify(defaultTestimonials));
    }
    state.testimonials = JSON.parse(localStorage.getItem('testimonials'));

    if (!localStorage.getItem('bookings')) {
        localStorage.setItem('bookings', JSON.stringify([]));
    }
    state.bookings = JSON.parse(localStorage.getItem('bookings'));

    if (!localStorage.getItem('blocked_dates')) {
        localStorage.setItem('blocked_dates', JSON.stringify([]));
    }
}

// Render Products Grid on Home Page
function renderAllProducts() {
    const shopContainer = document.getElementById('shop-grid');
    if (!shopContainer) return;

    shopContainer.innerHTML = '';
    const selectedCategory = document.querySelector('.category-tab.active')?.getAttribute('data-cat') || 'All';
    
    const filtered = state.products.filter(p => {
        if (selectedCategory === 'All') return true;
        return p.category === selectedCategory;
    });

    if (filtered.length === 0) {
        shopContainer.innerHTML = `<div class="no-products">No mystical items found in this category. Custom items are always available via our Forms!</div>`;
        return;
    }

    filtered.forEach(p => {
        const price = state.currency === 'INR' ? `₹${p.price_inr}` : `$${p.price_usd}`;
        const card = document.createElement('div');
        card.className = 'product-card animate-on-scroll';
        card.innerHTML = `
            <div class="prod-img-wrapper">
                <img src="${p.image}" alt="${p.name}" loading="lazy">
                <div class="prod-tag">${p.purpose || 'Spiritual Alignment'}</div>
            </div>
            <div class="prod-info">
                <h3 class="prod-name">${p.name}</h3>
                <p class="prod-short">${p.description.substring(0, 70)}...</p>
                <div class="prod-meta">
                    <span class="prod-price">${price}</span>
                    <button class="btn-buy-now" onclick="openProductModal('${p.id}')">Explore Energy</button>
                </div>
            </div>
        `;
        shopContainer.appendChild(card);
    });
}

// Open Product Detail Modal
window.openProductModal = function(id) {
    const product = state.products.find(p => p.id === id);
    if (!product) return;

    const modal = document.getElementById('product-modal');
    if (!modal) return;

    const price = state.currency === 'INR' ? `₹${product.price_inr}` : `$${product.price_usd}`;
    
    document.getElementById('modal-title').textContent = product.name;
    document.getElementById('modal-img').src = product.image;
    document.getElementById('modal-price').textContent = price;
    document.getElementById('modal-desc').textContent = product.description;
    
    document.getElementById('modal-chakra').textContent = product.chakra || 'All Major Chakras';
    document.getElementById('modal-benefits').textContent = product.benefits || 'Cleansing, amplifying vibrational alignment.';
    document.getElementById('modal-whentouse').textContent = product.whenToUse || 'Wear daily or hold during sacred breathing.';
    document.getElementById('modal-howtouse').textContent = product.howToUse || 'Cleanse in moon or sage and wear with clear intentions.';
    document.getElementById('modal-purpose').textContent = product.purpose || 'Alignment';
    document.getElementById('modal-problems').textContent = product.problems || 'General cleansing';
    document.getElementById('modal-care').textContent = product.care || 'Handle with respect and keep dry.';

    // Set Add to Cart button action
    const cartBtn = document.getElementById('modal-add-cart-btn');
    cartBtn.onclick = () => {
        addToCart(product.id);
        closeProductModal();
    };

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
};

window.closeProductModal = function() {
    const modal = document.getElementById('product-modal');
    if (modal) modal.classList.remove('active');
    document.body.style.overflow = '';
};

// Cart Actions
window.addToCart = function(productId) {
    const product = state.products.find(p => p.id === productId);
    if (!product) return;

    const existing = state.cart.find(item => item.product.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        state.cart.push({ product, quantity: 1 });
    }

    updateCartUI();
    openCartSidebar();
};

window.removeFromCart = function(productId) {
    state.cart = state.cart.filter(item => item.product.id !== productId);
    updateCartUI();
};

window.changeCartQty = function(productId, delta) {
    const item = state.cart.find(item => item.product.id === productId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCartUI();
    }
};

function updateCartUI() {
    const cartList = document.getElementById('cart-items-list');
    const totalCountTags = document.querySelectorAll('.cart-count');
    const totalPriceTag = document.getElementById('cart-total-price');

    if (!cartList) return;

    cartList.innerHTML = '';
    let totalItems = 0;
    let totalPrice = 0;

    state.cart.forEach(item => {
        totalItems += item.quantity;
        const p = item.product;
        const unitPrice = state.currency === 'INR' ? p.price_inr : p.price_usd;
        const itemTotal = unitPrice * item.quantity;
        totalPrice += itemTotal;

        const li = document.createElement('div');
        li.className = 'cart-item';
        li.innerHTML = `
            <img src="${p.image}" alt="${p.name}">
            <div class="cart-item-info">
                <h4>${p.name}</h4>
                <p class="price-line">${state.currencySymbol}${unitPrice} each</p>
                <div class="qty-control">
                    <button onclick="changeCartQty('${p.id}', -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeCartQty('${p.id}', 1)">+</button>
                </div>
            </div>
            <button class="cart-remove-btn" onclick="removeFromCart('${p.id}')">×</button>
        `;
        cartList.appendChild(li);
    });

    totalCountTags.forEach(tag => tag.textContent = totalItems);
    totalPriceTag.textContent = `${state.currencySymbol}${totalPrice}`;

    if (state.cart.length === 0) {
        cartList.innerHTML = `<div class="empty-cart-message">Your cosmic cart is empty. Crystals are waiting to align with you!</div>`;
    }
}

window.openCartSidebar = function() {
    const sidebar = document.getElementById('cart-sidebar');
    if (sidebar) sidebar.classList.add('active');
};

window.closeCartSidebar = function() {
    const sidebar = document.getElementById('cart-sidebar');
    if (sidebar) sidebar.classList.remove('active');
};

// Checkout & WhatsApp Integration
window.triggerCartCheckout = function() {
    if (state.cart.length === 0) {
        alert('Your cart is empty. Please select crystals first!');
        return;
    }

    let totalPrice = 0;
    let text = `🔮 *NEW ORDER: KRISS MAAGIIC CRYSTALS* 🔮\n\n`;
    text += `Hello! I would like to purchase the following healing items:\n`;
    text += `━━━━━━━━━━━━━━━━━━━━\n`;

    state.cart.forEach((item, index) => {
        const p = item.product;
        const price = state.currency === 'INR' ? p.price_inr : p.price_usd;
        const itemTotal = price * item.quantity;
        totalPrice += itemTotal;
        text += `${index + 1}. *${p.name}* (Qty: ${item.quantity}) - ${state.currencySymbol}${itemTotal}\n`;
    });

    text += `━━━━━━━━━━━━━━━━━━━━\n`;
    text += `*Total Order Value:* ${state.currencySymbol}${totalPrice} (${state.currency})\n`;
    text += `*Detected Location:* ${state.country}\n\n`;
    text += `Please share payment details (UPI/Card) and shipping details so we can manifest my package! ✨`;

    const encoded = encodeURIComponent(text);
    // WhatsApp redirect link (WhatsApp Business link from client chat)
    const waLink = `https://wa.me/918897109023?text=${encoded}`;
    window.open(waLink, '_blank');
};

// Interactive Booking & Calendar Logic
function renderBookingPricing() {
    const serviceGrid = document.getElementById('services-grid');
    if (!serviceGrid) return;

    serviceGrid.innerHTML = '';

    const pathsList = ['✦ Path I ✦', '✦ Path II ✦', '✦ Path III ✦', '✦ Path IV ✦'];

    Object.values(services).forEach((s, idx) => {
        const price30 = state.currency === 'INR' ? `₹${s.price_inr_30}` : `$${s.price_usd_30}`;
        const price60 = state.currency === 'INR' ? `₹${s.price_inr_60}` : `$${s.price_usd_60}`;
        const pathNum = pathsList[idx] || `✦ Path 0${idx + 1} ✦`;
        
        const card = document.createElement('div');
        card.className = 'service-card animate-on-scroll';
        card.innerHTML = `
            <span class="service-step-num">${pathNum}</span>
            <h3>${s.name}</h3>
            <span class="service-cat-badge">${s.type}</span>
            <p>${s.desc}</p>
            <div class="service-inclusions">
                ${s.inclusions.map(inc => `<span>✦ ${inc}</span>`).join('')}
            </div>
            <div class="service-prices">
                <div class="price-opt">
                    <span>30 Minutes</span>
                    <strong>${price30}</strong>
                </div>
                <div class="price-opt">
                    <span>1 Hour</span>
                    <strong>${price60}</strong>
                </div>
            </div>
            <button class="btn-book-service" onclick="initiateBooking('${s.id}')">Select Service</button>
        `;
        serviceGrid.appendChild(card);
    });
}

window.initiateBooking = function(serviceId) {
    state.selectedService = services[serviceId];
    
    // Update booking modal details
    document.getElementById('booking-service-title').textContent = state.selectedService.name;
    const price30 = state.currency === 'INR' ? `₹${state.selectedService.price_inr_30}` : `$${state.selectedService.price_usd_30}`;
    const price60 = state.currency === 'INR' ? `₹${state.selectedService.price_inr_60}` : `$${state.selectedService.price_usd_60}`;
    
    document.getElementById('duration-30-lbl').textContent = `30 Mins (${price30})`;
    document.getElementById('duration-60-lbl').textContent = `1 Hour (${price60})`;

    // Reset date/slots
    state.selectedDate = null;
    state.selectedSlot = null;
    
    renderCalendar();
    renderTimeSlots();

    // Show booking modal
    const modal = document.getElementById('booking-modal');
    if (modal) modal.classList.add('active');
    document.body.style.overflow = 'hidden';
};

window.closeBookingModal = function() {
    const modal = document.getElementById('booking-modal');
    if (modal) modal.classList.remove('active');
    document.body.style.overflow = '';
};

// Simple Calendar Builder
function renderCalendar() {
    const grid = document.getElementById('calendar-grid');
    if (!grid) return;

    grid.innerHTML = '';
    const now = new Date();
    
    // Build calendar for current + next 14 days
    for (let i = 1; i <= 15; i++) {
        const futureDate = new Date();
        futureDate.setDate(now.getDate() + i);

        const dateStr = futureDate.toISOString().split('T')[0];
        const dayName = futureDate.toLocaleDateString('en-US', { weekday: 'short' });
        const dayNum = futureDate.getDate();
        const monthName = futureDate.toLocaleDateString('en-US', { month: 'short' });

        // Check if date is blocked by admin
        const blockedDates = JSON.parse(localStorage.getItem('blocked_dates') || '[]');
        const isBlocked = blockedDates.includes(dateStr);

        const dayCard = document.createElement('div');
        dayCard.className = `calendar-day ${isBlocked ? 'blocked' : ''} ${state.selectedDate === dateStr ? 'selected' : ''}`;
        dayCard.innerHTML = `
            <span class="cal-day">${dayName}</span>
            <span class="cal-num">${dayNum}</span>
            <span class="cal-mon">${monthName}</span>
        `;

        if (!isBlocked) {
            dayCard.onclick = () => {
                document.querySelectorAll('.calendar-day').forEach(d => d.classList.remove('selected'));
                dayCard.classList.add('selected');
                state.selectedDate = dateStr;
                renderTimeSlots();
            };
        } else {
            dayCard.innerHTML += `<span class="blocked-tag">Closed</span>`;
        }

        grid.appendChild(dayCard);
    }
}

// Render available time slots based on selected date and duration
function renderTimeSlots() {
    const container = document.getElementById('slots-grid');
    if (!container) return;

    container.innerHTML = '';
    
    if (!state.selectedDate) {
        container.innerHTML = `<div class="select-date-alert">Please select a sacred calendar date first.</div>`;
        return;
    }

    // Default business hours slots
    const standardSlots = [
        '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', 
        '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM', '07:00 PM'
    ];

    // Filter already booked or blocked slots
    const approvedBookings = state.bookings.filter(b => b.date === state.selectedDate && b.status === 'Approved');
    const blockedSlots = JSON.parse(localStorage.getItem('blocked_slots_' + state.selectedDate) || '[]');

    standardSlots.forEach(slot => {
        const isBooked = approvedBookings.some(b => b.time === slot);
        const isBlocked = blockedSlots.includes(slot);
        const isUnavailable = isBooked || isBlocked;

        const btn = document.createElement('button');
        btn.className = `slot-btn ${isUnavailable ? 'unavailable' : ''} ${state.selectedSlot === slot ? 'selected' : ''}`;
        btn.textContent = slot;
        
        if (!isUnavailable) {
            btn.onclick = () => {
                document.querySelectorAll('.slot-btn').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                state.selectedSlot = slot;
            };
        } else {
            btn.disabled = true;
            btn.innerHTML += ` <span style="font-size:8px; opacity:0.6;">(Full)</span>`;
        }

        container.appendChild(btn);
    });
}

// Duration toggle action
window.setDuration = function(duration) {
    state.selectedDuration = duration;
    // Highlight correct label
    document.querySelectorAll('.radio-lbl').forEach(lbl => lbl.classList.remove('active'));
    document.getElementById(`duration-${duration.replace('min', '')}-lbl`).classList.add('active');
    renderTimeSlots();
};

// Form booking Submission
window.submitBookingRequest = function(event) {
    event.preventDefault();

    if (!state.selectedService) {
        alert('Please select a service first.');
        return;
    }
    if (!state.selectedDate) {
        alert('Please choose a date from our calendar.');
        return;
    }
    if (!state.selectedSlot) {
        alert('Please choose an available time slot.');
        return;
    }

    const name = document.getElementById('book-name').value.trim();
    const phone = document.getElementById('book-phone').value.trim();
    const email = document.getElementById('book-email').value.trim();
    const details = document.getElementById('book-details').value.trim();

    if (!name || !phone || !email) {
        alert('Please fill out Name, WhatsApp/Phone, and Email to complete booking.');
        return;
    }

    const price = state.selectedDuration === '30min' 
        ? (state.currency === 'INR' ? state.selectedService.price_inr_30 : state.selectedService.price_usd_30)
        : (state.currency === 'INR' ? state.selectedService.price_inr_60 : state.selectedService.price_usd_60);

    const bookingId = 'bk_' + Date.now();
    const newBooking = {
        id: bookingId,
        service: state.selectedService.name,
        serviceId: state.selectedService.id,
        date: state.selectedDate,
        time: state.selectedSlot,
        duration: state.selectedDuration === '30min' ? '30 Minutes' : '1 Hour',
        customerName: name,
        customerPhone: phone,
        customerEmail: email,
        notes: details,
        price: `${state.currencySymbol}${price}`,
        status: 'Pending', // Manually approved by admin
        timestamp: new Date().toISOString()
    };

    // Save to State and LocalStorage
    state.bookings.push(newBooking);
    localStorage.setItem('bookings', JSON.stringify(state.bookings));

    // Compile WhatsApp Confirmation Direct Link
    let text = `✨ *HEALING SESSION BOOKING REQUEST* ✨\n\n`;
    text += `Dear Kriss Maagiic, I have submitted a booking request:\n`;
    text += `━━━━━━━━━━━━━━━━━━━━\n`;
    text += `*Service:* ${newBooking.service}\n`;
    text += `*Date:* ${newBooking.date}\n`;
    text += `*Time Slot:* ${newBooking.time} (${newBooking.duration})\n`;
    text += `*My Name:* ${newBooking.customerName}\n`;
    text += `*WhatsApp/Phone:* ${newBooking.customerPhone}\n`;
    text += `*Consultation Notes:* ${newBooking.notes || 'None'}\n`;
    text += `*Price Quote:* ${newBooking.price}\n`;
    text += `━━━━━━━━━━━━━━━━━━━━\n\n`;
    text += `*Note:* I understand bookings are NOT auto-confirmed and require manual approval. Please let me know once you approve so I can complete payment! 🙏🔮`;

    const encoded = encodeURIComponent(text);
    const waLink = `https://wa.me/918897109023?text=${encoded}`;

    // Show booking receipt page inside modal or alert
    alert(`Your booking request has been submitted to the high-priestess! We have saved it locally, and we will now redirect you to WhatsApp so she can approve and schedule your session.`);
    
    // Reset form & close modal
    document.getElementById('booking-form').reset();
    closeBookingModal();
    
    // Redirect
    window.open(waLink, '_blank');
};

// Combined Smart Suggestion & Customization Form
window.submitSmartIntakeForm = function(event) {
    event.preventDefault();

    const name = document.getElementById('smart-name').value.trim();
    const contact = document.getElementById('smart-contact').value.trim();
    const problems = document.getElementById('smart-problems').value.trim();
    const goals = document.getElementById('smart-goals').value.trim();
    const pref = document.getElementById('smart-crystals').value.trim();
    const budget = document.getElementById('smart-budget').value.trim();

    if (!name || !contact || !problems || !goals) {
        alert('Please fill out Name, Contact, Problems, and Intentions to send the suggestion request.');
        return;
    }

    let text = `🌟 *SACRED INSIGHT & CUSTOM BRACELET INTAKE* 🌟\n\n`;
    text += `Hello Kriss! I would like your personal recommendation for a custom crystal or bracelet setup:\n`;
    text += `━━━━━━━━━━━━━━━━━━━━\n`;
    text += `*Name:* ${name}\n`;
    text += `*Contact (WA/Email):* ${contact}\n`;
    text += `*Issues/Problems Faced:* ${problems}\n`;
    text += `*Core Goals/Intention:* ${goals}\n`;
    text += `*Crystal/Bracelet Preferences:* ${pref || 'Left for founder selection'}\n`;
    text += `*Estimated Budget:* ${budget || 'Not specified'}\n`;
    text += `━━━━━━━━━━━━━━━━━━━━\n\n`;
    text += `Please suggest which crystals would align with me and how we can proceed with a customized bracelet layout! Spark my aura! ✨`;

    const encoded = encodeURIComponent(text);
    const waLink = `https://wa.me/918897109023?text=${encoded}`;
    
    alert('Thank you for sharing your spiritual details! We will now connect you with Kriss via WhatsApp so she can analyze your intentions and suggest the perfect alignment.');
    window.open(waLink, '_blank');
    document.getElementById('smart-form').reset();
};

// Category Tabs Action
function setupCategoryTabs() {
    const tabs = document.querySelectorAll('.category-tab');
    tabs.forEach(tab => {
        tab.onclick = () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderAllProducts();
        };
    });
}

// Initial Loading Renders
document.addEventListener('DOMContentLoaded', () => {
    initStorage();
    detectLocation();
    setupCategoryTabs();
    
    // Custom trailing cursor lag logic (Desktop)
    const cursor = document.getElementById('custom-cursor');
    const follower = document.getElementById('custom-cursor-follower');

    if (cursor && follower) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            
            // Subtle smoothing delay for follower
            setTimeout(() => {
                follower.style.left = e.clientX + 'px';
                follower.style.top = e.clientY + 'px';
            }, 60);
        });

        // Hover expansions
        document.querySelectorAll('button, a, .calendar-day, .product-card').forEach(item => {
            item.addEventListener('mouseenter', () => {
                cursor.style.transform = 'translate(-50%, -50%) scale(2.5)';
                cursor.style.backgroundColor = 'transparent';
                cursor.style.border = '1px solid var(--gold)';
                follower.style.transform = 'translate(-50%, -50%) scale(1.5)';
                follower.style.borderColor = 'var(--amethyst)';
            });
            item.addEventListener('mouseleave', () => {
                cursor.style.transform = 'translate(-50%, -50%) scale(1)';
                cursor.style.backgroundColor = 'var(--gold)';
                cursor.style.border = 'none';
                follower.style.transform = 'translate(-50%, -50%) scale(1)';
                follower.style.borderColor = 'var(--gold-border)';
            });
        });
    }

    // Scroll trigger background scroll indicator navbar
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.sacred-header');
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile navigation toggler
    const toggle = document.getElementById('menu-toggle');
    const links = document.getElementById('nav-links');
    if (toggle && links) {
        toggle.onclick = () => {
            links.classList.toggle('active');
            toggle.classList.toggle('open');
        };
    }
});
