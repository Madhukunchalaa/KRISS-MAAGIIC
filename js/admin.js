/**
 * Kriss Maagiic Crystals — Admin Dashboard Logic
 * Handles: LocalStorage CRUD, Booking approval flows with WhatsApp integrations, calendar blocking, and stats.
 */

const adminState = {
    bookings: [],
    products: [],
    testimonials: [],
    blockedDates: []
};

// Toggle forms visibility
window.toggleAddProductForm = function() {
    const el = document.getElementById('add-product-form-container');
    el.style.display = el.style.display === 'none' ? 'block' : 'none';
};

window.toggleTestimonialForm = function() {
    const el = document.getElementById('add-testimonial-form-container');
    el.style.display = el.style.display === 'none' ? 'block' : 'none';
};

// Switch Tabs Panel
window.switchPanel = function(tabBtn, panelId) {
    // Reset active tabs
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    tabBtn.classList.add('active');

    // Reset active panels
    document.querySelectorAll('.admin-panel').forEach(panel => panel.classList.remove('active'));
    document.getElementById(panelId).classList.add('active');
};

// Load All Elements on start
function loadAdminState() {
    adminState.bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    adminState.products = JSON.parse(localStorage.getItem('products') || '[]');
    adminState.testimonials = JSON.parse(localStorage.getItem('testimonials') || '[]');
    adminState.blockedDates = JSON.parse(localStorage.getItem('blocked_dates') || '[]');

    updateStats();
    renderBookingsTable();
    renderProductsTable();
    renderBlockedLists();
    renderTestimonialsTable();
}

// Update stats header cards
function updateStats() {
    const pendingCount = adminState.bookings.filter(b => b.status === 'Pending').length;
    const approvedCount = adminState.bookings.filter(b => b.status === 'Approved').length;
    
    document.getElementById('stat-pending-count').textContent = pendingCount;
    document.getElementById('stat-products-count').textContent = adminState.products.length;
    document.getElementById('stat-approved-count').textContent = approvedCount;
    document.getElementById('stat-testimonials-count').textContent = adminState.testimonials.length;
}

// RENDER BOOKINGS TABLE
function renderBookingsTable() {
    const tbody = document.getElementById('bookings-table-body');
    if (!tbody) return;

    tbody.innerHTML = '';
    
    if (adminState.bookings.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;">No session booking requests recorded in our temple archives yet.</td></tr>`;
        return;
    }

    // Sort by timestamp descending
    const sorted = [...adminState.bookings].sort((a,b) => new Date(b.timestamp) - new Date(a.timestamp));

    sorted.forEach(b => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>
                <div style="font-weight:600; color:var(--text-light);">${b.customerName}</div>
                <div style="font-size:11px; opacity:0.7;">WA: ${b.customerPhone}</div>
                <div style="font-size:11px; opacity:0.7;">Email: ${b.customerEmail}</div>
            </td>
            <td>
                <div style="font-weight:500; color:var(--gold);">${b.service}</div>
                <div style="font-size:11px;">Intake Notes: "${b.notes || 'None'}"</div>
            </td>
            <td>
                <div style="color:var(--text-light);">${b.date}</div>
                <div style="font-size:11px;">Hour Slot: ${b.time} (${b.duration})</div>
            </td>
            <td><strong style="color:var(--text-light);">${b.price}</strong></td>
            <td><span class="status-pill ${b.status.toLowerCase()}">${b.status}</span></td>
            <td style="text-align:right;">
                ${b.status === 'Pending' ? `
                    <button class="action-btn approve-btn" onclick="approveBooking('${b.id}')" title="Approve Booking & Open WhatsApp Notification"><i data-lucide="check"></i> Approve</button>
                    <button class="action-btn reject-btn" onclick="rejectBooking('${b.id}')" title="Reject Booking & Open WhatsApp Notification"><i data-lucide="x"></i> Reject</button>
                ` : `
                    <button class="action-btn delete-btn" onclick="deleteBooking('${b.id}')" title="Wipe Booking Records"><i data-lucide="trash-2"></i> Wipe</button>
                `}
            </td>
        `;
        tbody.appendChild(tr);
    });
    lucide.createIcons();
}

// APPROVE BOOKING FLOW
window.approveBooking = function(id) {
    const booking = adminState.bookings.find(b => b.id === id);
    if (!booking) return;

    booking.status = 'Approved';
    localStorage.setItem('bookings', JSON.stringify(adminState.bookings));
    
    // Compile WhatsApp Confirmation Direct Link to Client
    let text = `🔮 *KRISS MAAGIIC CRYSTALS — BOOKING APPROVED* 🔮\n\n`;
    text += `Dear *${booking.customerName}*,\n`;
    text += `We are delighted to inform you that your request for *${booking.service}* has been successfully APPROVED! ✨\n\n`;
    text += `*Sacred Schedule:* ${booking.date} at ${booking.time} (${booking.duration})\n`;
    text += `*Exchange Fee:* ${booking.price}\n`;
    text += `━━━━━━━━━━━━━━━━━━━━\n\n`;
    text += `*To Finalize and Lock Your Slot:*\n`;
    text += `Please complete the payment exchange of *${booking.price}* to our official UPI ID: *upi@krissmaagiic* (or click your checkout link) and send a screenshot of the receipt here.\n\n`;
    text += `Once received, we will send over your Zoom Link or instructions for Voice Chat readings. Infinite blessings! 🙏`;

    const cleanPhone = booking.customerPhone.replace(/[^0-9]/g, '');
    const encoded = encodeURIComponent(text);
    const waLink = `https://wa.me/${cleanPhone}?text=${encoded}`;
    
    alert(`Booking Approved! We will now open WhatsApp to send the payment and confirmation instructions directly to ${booking.customerName}.`);
    window.open(waLink, '_blank');
    
    loadAdminState();
};

// REJECT BOOKING FLOW
window.rejectBooking = function(id) {
    const booking = adminState.bookings.find(b => b.id === id);
    if (!booking) return;

    booking.status = 'Rejected';
    localStorage.setItem('bookings', JSON.stringify(adminState.bookings));

    // WhatsApp Direct Link for rejection / schedule rearrange
    let text = `🙏 *KRISS MAAGIIC CRYSTALS — SCHEDULE ADJUSTMENT* 🙏\n\n`;
    text += `Dear *${booking.customerName}*,\n`;
    text += `Thank you for your booking request for *${booking.service}*.\n\n`;
    text += `Unfortunately, our founder is unavailable on *${booking.date}* at *${booking.time}* due to pending long-spell casting or traveling constraints.\n\n`;
    text += `We would love to rearrange your session to another convenient slot. Let us know what date and time works best for you! ✨`;

    const cleanPhone = booking.customerPhone.replace(/[^0-9]/g, '');
    const encoded = encodeURIComponent(text);
    const waLink = `https://wa.me/${cleanPhone}?text=${encoded}`;

    alert(`Booking rejected/marked for reschedule. Direct WhatsApp channel opened to coordinate alternative slot with ${booking.customerName}.`);
    window.open(waLink, '_blank');

    loadAdminState();
};

window.deleteBooking = function(id) {
    if (!confirm('Are you sure you want to permanently clear this booking from your temple archives?')) return;
    adminState.bookings = adminState.bookings.filter(b => b.id !== id);
    localStorage.setItem('bookings', JSON.stringify(adminState.bookings));
    loadAdminState();
};

// RENDER PRODUCTS TABLE
function renderProductsTable() {
    const tbody = document.getElementById('products-table-body');
    if (!tbody) return;

    tbody.innerHTML = '';

    adminState.products.forEach(p => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><img src="${p.image}" alt="${p.name}" style="width:40px; height:40px; object-fit:cover; border-radius:4px; border:1px solid var(--gold-border);"></td>
            <td><strong style="color:var(--text-light);">${p.name}</strong></td>
            <td><span class="status-pill pending" style="background:rgba(156,95,228,0.1); border-color:rgba(156,95,228,0.25); color:var(--lavender);">${p.category}</span></td>
            <td>₹${p.price_inr}</td>
            <td>$${p.price_usd}</td>
            <td style="text-align:right;">
                <button class="action-btn delete-btn" onclick="deleteProduct('${p.id}')" title="Delete Product"><i data-lucide="trash-2"></i> Delete</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
    lucide.createIcons();
}

// SAVE NEW PRODUCT
window.saveNewProduct = function(event) {
    event.preventDefault();

    const name = document.getElementById('prod-name').value.trim();
    const category = document.getElementById('prod-category').value;
    const desc = document.getElementById('prod-desc').value.trim();
    const chakra = document.getElementById('prod-chakra').value.trim();
    const purpose = document.getElementById('prod-purpose').value.trim();
    const benefits = document.getElementById('prod-benefits').value.trim();
    const problems = document.getElementById('prod-problems').value.trim();
    const price_inr = parseInt(document.getElementById('prod-price-inr').value);
    const price_usd = parseInt(document.getElementById('prod-price-usd').value);
    const image = document.getElementById('prod-image').value.trim();
    const care = document.getElementById('prod-care').value.trim();

    const newProd = {
        id: 'p_' + Date.now(),
        name, category, description: desc, chakra, purpose, benefits, problems,
        price_inr, price_usd, image, care, featured: false
    };

    adminState.products.push(newProd);
    localStorage.setItem('products', JSON.stringify(adminState.products));
    
    alert(`Great success! ${name} has been infused and placed on your boutique shelves!`);
    
    document.getElementById('product-form').reset();
    toggleAddProductForm();
    loadAdminState();
};

window.deleteProduct = function(id) {
    if (!confirm('Are you sure you want to remove this healing crystal from the boutique store?')) return;
    adminState.products = adminState.products.filter(p => p.id !== id);
    localStorage.setItem('products', JSON.stringify(adminState.products));
    loadAdminState();
};

// DATE & HOUR BLOCKING SYSTEM
window.blockDate = function() {
    const input = document.getElementById('block-date-input');
    const dateVal = input.value;
    if (!dateVal) {
        alert('Please choose a valid date first.');
        return;
    }

    if (adminState.blockedDates.includes(dateVal)) {
        alert('This calendar date is already blocked.');
        return;
    }

    adminState.blockedDates.push(dateVal);
    localStorage.setItem('blocked_dates', JSON.stringify(adminState.blockedDates));
    
    input.value = '';
    loadAdminState();
};

window.unblockDate = function(dateStr) {
    adminState.blockedDates = adminState.blockedDates.filter(d => d !== dateStr);
    localStorage.setItem('blocked_dates', JSON.stringify(adminState.blockedDates));
    loadAdminState();
};

window.blockTimeSlot = function() {
    const dateInput = document.getElementById('block-time-date');
    const dateVal = dateInput.value;
    const slot = document.getElementById('block-time-slot').value;

    if (!dateVal) {
        alert('Please select a date to block slots for.');
        return;
    }

    const key = 'blocked_slots_' + dateVal;
    const currentBlocks = JSON.parse(localStorage.getItem(key) || '[]');
    
    if (currentBlocks.includes(slot)) {
        alert('This time slot is already blocked on that day.');
        return;
    }

    currentBlocks.push(slot);
    localStorage.setItem(key, JSON.stringify(currentBlocks));
    
    dateInput.value = '';
    loadAdminState();
};

window.unblockTimeSlot = function(dateStr, slot) {
    const key = 'blocked_slots_' + dateStr;
    let currentBlocks = JSON.parse(localStorage.getItem(key) || '[]');
    currentBlocks = currentBlocks.filter(s => s !== slot);
    
    if (currentBlocks.length === 0) {
        localStorage.removeItem(key);
    } else {
        localStorage.setItem(key, JSON.stringify(currentBlocks));
    }
    loadAdminState();
};

function renderBlockedLists() {
    const datesContainer = document.getElementById('blocked-dates-list');
    const hoursContainer = document.getElementById('blocked-hours-list');

    if (!datesContainer || !hoursContainer) return;

    datesContainer.innerHTML = '';
    hoursContainer.innerHTML = '';

    // Blocked Days rendering
    if (adminState.blockedDates.length === 0) {
        datesContainer.innerHTML = `<span style="font-size:12px; opacity:0.6; font-style:italic;">No days are closed. Your calendar is wide open!</span>`;
    } else {
        adminState.blockedDates.forEach(d => {
            const badge = document.createElement('span');
            badge.className = 'blocked-badge';
            badge.innerHTML = `${d} <button onclick="unblockDate('${d}')">×</button>`;
            datesContainer.appendChild(badge);
        });
    }

    // Blocked Slots rendering
    let hasSlots = false;
    // Iterate over all keys in localstorage looking for blocked hours
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key.startsWith('blocked_slots_')) {
            const dateStr = key.replace('blocked_slots_', '');
            const slots = JSON.parse(localStorage.getItem(key) || '[]');
            
            slots.forEach(slot => {
                hasSlots = true;
                const badge = document.createElement('span');
                badge.className = 'blocked-badge';
                badge.style.borderColor = 'rgba(156,95,228,0.25)';
                badge.style.color = 'var(--lavender)';
                badge.innerHTML = `${dateStr} @ ${slot} <button onclick="unblockTimeSlot('${dateStr}', '${slot}')" style="color:var(--lavender)">×</button>`;
                hoursContainer.appendChild(badge);
            });
        }
    }

    if (!hasSlots) {
        hoursContainer.innerHTML = `<span style="font-size:12px; opacity:0.6; font-style:italic;">No specific hours are blocked.</span>`;
    }
}

// RENDER TESTIMONIALS TABLE
function renderTestimonialsTable() {
    const tbody = document.getElementById('testimonials-table-body');
    if (!tbody) return;

    tbody.innerHTML = '';

    adminState.testimonials.forEach(t => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong style="color:var(--text-light);">${t.name}</strong></td>
            <td><span class="status-pill approved" style="font-size:10px;">${t.role}</span></td>
            <td><strong style="color:var(--gold);">${'★'.repeat(t.stars)}</strong></td>
            <td style="max-width:300px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">"${t.text}"</td>
            <td style="text-align:right;">
                <button class="action-btn delete-btn" onclick="deleteTestimonial('${t.id}')" title="Delete Review"><i data-lucide="trash-2"></i> Delete</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
    lucide.createIcons();
}

// SAVE TESTIMONIAL
window.saveNewTestimonial = function(event) {
    event.preventDefault();

    const name = document.getElementById('test-author-name').value.trim();
    const role = document.getElementById('test-author-role').value.trim();
    const stars = parseInt(document.getElementById('test-author-stars').value);
    const text = document.getElementById('test-author-text').value.trim();

    const newTest = {
        id: 't_' + Date.now(),
        name, role, stars, text
    };

    adminState.testimonials.push(newTest);
    localStorage.setItem('testimonials', JSON.stringify(adminState.testimonials));
    
    alert(`Review from ${name} saved successfully! It will instantly show on the temple homepage.`);
    
    document.getElementById('testimonial-form').reset();
    toggleTestimonialForm();
    loadAdminState();
};

window.deleteTestimonial = function(id) {
    if (!confirm('Are you sure you want to remove this review testimonial from your website?')) return;
    adminState.testimonials = adminState.testimonials.filter(t => t.id !== id);
    localStorage.setItem('testimonials', JSON.stringify(adminState.testimonials));
    loadAdminState();
};

// Launch Dashboard on DOM Load
document.addEventListener('DOMContentLoaded', loadAdminState);
