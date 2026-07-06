// ========== COMPLETE JAVASCRIPT - WITH BOOKING DETAILS PAGE ==========

// ---------- PHONES DATABASE (12 Mobiles with Prices in Rupees) ----------
const phonesCatalog = [
    { id: 1, name: "iPhone 16 Pro Max", price: "₹1,08,000", priceNum: 108000, specs: "A18 Pro, 256GB, 48MP cam", brand: "Apple", img: "https://m.media-amazon.com/images/I/81Os1SDWpcL._SL1500_.jpg", badge: "Flagship" },
    { id: 2, name: "Samsung Galaxy S25 Ultra", price: "₹99,000", priceNum: 99000, specs: "Snapdragon 8 Gen 4, 256GB, 200MP", brand: "Samsung", img: "https://m.media-amazon.com/images/I/71o8VehMHXL._SL1500_.jpg", badge: "Edge" },
    { id: 3, name: "Google Pixel 9 Pro", price: "₹83,000", priceNum: 83000, specs: "Tensor G4, 128GB, AI Camera", brand: "Google", img: "https://m.media-amazon.com/images/I/71C9H12VjXL._SL1500_.jpg", badge: "AI+" },
    { id: 4, name: "OnePlus 13", price: "₹66,000", priceNum: 66000, specs: "16GB RAM, 512GB, 100W Charge", brand: "OnePlus", img: "https://m.media-amazon.com/images/I/61amb0CfMGL._SL1500_.jpg", badge: "Fast" },
    { id: 5, name: "Xiaomi 14 Ultra", price: "₹91,000", priceNum: 91000, specs: "Leica Optics, 1TB Storage", brand: "Xiaomi", img: "https://m.media-amazon.com/images/I/71lD7eGdW-L._SL1500_.jpg", badge: "Pro" },
    { id: 6, name: "Honor Magic V3", price: "₹1,25,000", priceNum: 125000, specs: "Foldable, 7.9 inch", brand: "Honor", img: "https://m.media-amazon.com/images/I/61nPiOO2HXL._SL1500_.jpg", badge: "Fold" },
    { id: 7, name: "iPhone 15 Pro", price: "₹75,000", priceNum: 75000, specs: "A17 Pro, 128GB, 48MP", brand: "Apple", img: "https://m.media-amazon.com/images/I/71k8M7nP7LL._SL1500_.jpg", badge: "Popular" },
    { id: 8, name: "Samsung Galaxy Z Fold 6", price: "₹1,55,000", priceNum: 155000, specs: "Foldable, 7.6 inch, Snapdragon", brand: "Samsung", img: "https://m.media-amazon.com/images/I/61hKj7t5LNL._SL1500_.jpg", badge: "Fold" },
    { id: 9, name: "Nothing Phone 3", price: "₹45,000", priceNum: 45000, specs: "Glyph Interface, 12GB RAM", brand: "Nothing", img: "https://m.media-amazon.com/images/I/61ZqJqKqLqL._SL1500_.jpg", badge: "Unique" },
    { id: 10, name: "Vivo X100 Pro", price: "₹89,000", priceNum: 89000, specs: "Zeiss Camera, Dimensity 9300", brand: "Vivo", img: "https://m.media-amazon.com/images/I/71cXqKqLqL._SL1500_.jpg", badge: "Camera" },
    { id: 11, name: "Oppo Find X8 Pro", price: "₹79,000", priceNum: 79000, specs: "MediaTek Dimensity, 50MP Camera", brand: "Oppo", img: "https://m.media-amazon.com/images/I/71dQqKqLqL._SL1500_.jpg", badge: "Pro" },
    { id: 12, name: "Motorola Edge 50 Ultra", price: "₹59,000", priceNum: 59000, specs: "200MP Camera, 125W Charging", brand: "Motorola", img: "https://m.media-amazon.com/images/I/71eRqKqLqL._SL1500_.jpg", badge: "Edge" }
];

// ---------- STORAGE KEYS ----------
const USERS_KEY = "prestige_users";
const SESSION_KEY = "prestige_session";
const BOOKINGS_KEY = "prestige_bookings";

// Initialize users storage if empty
if (!localStorage.getItem(USERS_KEY)) {
    localStorage.setItem(USERS_KEY, JSON.stringify([]));
}

// Get current logged in user
function getCurrentUser() {
    const session = localStorage.getItem(SESSION_KEY);
    if (!session) return null;
    const users = JSON.parse(localStorage.getItem(USERS_KEY));
    return users.find(u => u.email === session) || null;
}

// Update navbar with auth buttons and profile link visibility
function updateNavbarUI() {
    const navContainer = document.getElementById("navAuthButtons");
    const profileNavItem = document.getElementById("profileNavItem");
    if (!navContainer) return;
    const user = getCurrentUser();
    if (user) {
        if (profileNavItem) profileNavItem.style.display = "block";
        navContainer.innerHTML = `
      <div class="dropdown">
        <button class="btn btn-outline-gold dropdown-toggle" type="button" data-bs-toggle="dropdown" style="border-color:#6c3bc9; color:#6c3bc9; border-radius:40px;">
          <i class="fas fa-user-circle me-1"></i> ${user.name.split(' ')[0]}
        </button>
        <ul class="dropdown-menu dropdown-menu-end">
          <li><a class="dropdown-item" href="profile.html"><i class="fas fa-id-card me-2"></i>My Profile</a></li>
          <li><hr class="dropdown-divider"></li>
          <li><a class="dropdown-item text-danger" href="#" id="logoutBtn"><i class="fas fa-sign-out-alt me-2"></i>Logout</a></li>
        </ul>
      </div>
    `;
        const logoutBtn = document.getElementById("logoutBtn");
        if (logoutBtn) {
            logoutBtn.addEventListener("click", (e) => {
                e.preventDefault();
                localStorage.removeItem(SESSION_KEY);
                updateNavbarUI();
                if (window.location.pathname.includes("profile.html")) window.location.href = "index.html";
                else showAlert("Logged out successfully", "success");
                window.dispatchEvent(new Event("storage"));
                if (typeof loadProfileData === 'function') loadProfileData();
            });
        }
    } else {
        if (profileNavItem) profileNavItem.style.display = "none";
        navContainer.innerHTML = `
      <button class="btn btn-outline-light btn-sm" data-bs-toggle="modal" data-bs-target="#loginModal"><i class="fas fa-sign-in-alt"></i> Login</button>
      <button class="btn btn-premium btn-sm" data-bs-toggle="modal" data-bs-target="#signupModal">Sign Up</button>
    `;
    }
}

// Show alert message
function showAlert(message, type = "info") {
    const alertDiv = document.createElement("div");
    alertDiv.className = `alert alert-${type === "success" ? "success" : type === "error" ? "danger" : "info"} alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x mt-3 shadow-lg`;
    alertDiv.style.zIndex = "9999";
    alertDiv.style.minWidth = "280px";
    alertDiv.style.maxWidth = "90%";
    alertDiv.style.textAlign = "center";
    alertDiv.innerHTML = `${message} <button type="button" class="btn-close" data-bs-dismiss="alert"></button>`;
    document.body.appendChild(alertDiv);
    setTimeout(() => alertDiv.remove(), 3000);
}

// Render phones grid
function renderPhones(containerId, limit = 0, sortBy = "default", searchTerm = "") {
    const container = document.getElementById(containerId);
    if (!container) return;
    let phonesToShow = limit ? phonesCatalog.slice(0, limit) : [...phonesCatalog];

    if (searchTerm && searchTerm.trim() !== "") {
        phonesToShow = phonesToShow.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.brand.toLowerCase().includes(searchTerm.toLowerCase()));
    }
    if (sortBy === "price-low") phonesToShow.sort((a, b) => a.priceNum - b.priceNum);
    else if (sortBy === "price-high") phonesToShow.sort((a, b) => b.priceNum - a.priceNum);
    else if (sortBy === "name") phonesToShow.sort((a, b) => a.name.localeCompare(b.name));

    const phoneCountSpan = document.getElementById("phoneCount");
    if (phoneCountSpan) {
        phoneCountSpan.innerText = `Showing ${phonesToShow.length} products`;
    }

    container.innerHTML = phonesToShow.map(phone => `
    <div class="col-md-6 col-lg-4">
      <div class="card phone-card h-100">
        <div class="phone-img"><img src="${phone.img}" style="max-height:130px; object-fit:contain;" alt="${phone.name}" loading="lazy" onerror="this.src='https://placehold.co/400x300?text=${encodeURIComponent(phone.name)}'"></div>
        <div class="card-body">
          <div class="badge bg-gold mb-2">${phone.badge}</div>
          <h5 class="card-title">${phone.name}</h5>
          <p class="card-text text-muted small">${phone.specs}</p>
          <div class="d-flex justify-content-between align-items-center">
            <span class="price">${phone.price}</span>
            <button class="btn btn-premium book-now-btn" data-id="${phone.id}" data-name="${phone.name}" data-price="${phone.price}">Book Now</button>
          </div>
        </div>
      </div>
    </div>
  `).join('');

    document.querySelectorAll('.book-now-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const phoneId = parseInt(btn.dataset.id);
            const phoneName = btn.dataset.name;
            const phonePrice = btn.dataset.price;
            redirectToBooking(phoneId, phoneName, phonePrice);
        });
    });

    if (window.AOS) AOS.refresh();
}

// Redirect to booking page with phone details
function redirectToBooking(phoneId, phoneName, phonePrice) {
    const user = getCurrentUser();
    if (!user) {
        showAlert("Please login to book a phone", "error");
        const loginModal = new bootstrap.Modal(document.getElementById('loginModal'));
        loginModal.show();
        return;
    }
    // Store selected phone in sessionStorage for booking page
    sessionStorage.setItem('bookingPhone', JSON.stringify({
        id: phoneId,
        name: phoneName,
        price: phonePrice
    }));
    window.location.href = 'booking.html';
}

// Handle booking form submission from booking.html
function setupBookingForm() {
    const form = document.getElementById("bookingForm");
    if (!form) return;

    // Load phone details from sessionStorage
    const bookingPhone = JSON.parse(sessionStorage.getItem('bookingPhone'));
    if (bookingPhone) {
        document.getElementById("bookingPhoneName").innerText = bookingPhone.name;
        document.getElementById("bookingPhonePrice").innerHTML = `<strong>Price:</strong> ${bookingPhone.price} (Pay at store)`;
    } else {
        // Redirect back if no phone selected
        window.location.href = "phones.html";
    }

    // Set default pickup date (tomorrow)
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dateInput = document.getElementById("bookingDate");
    if (dateInput) {
        dateInput.value = tomorrow.toISOString().split('T')[0];
        dateInput.min = tomorrow.toISOString().split('T')[0];
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const user = getCurrentUser();
        if (!user) {
            showAlert("Session expired. Please login again.", "error");
            window.location.href = "index.html";
            return;
        }

        const bookingPhone = JSON.parse(sessionStorage.getItem('bookingPhone'));
        if (!bookingPhone) {
            showAlert("No phone selected. Please try again.", "error");
            window.location.href = "phones.html";
            return;
        }

        const fullName = document.getElementById("bookingFullName").value.trim();
        const email = document.getElementById("bookingEmail").value.trim();
        const phone = document.getElementById("bookingPhone").value.trim();
        const altPhone = document.getElementById("bookingAltPhone").value.trim();
        const store = document.getElementById("bookingStore").value;
        const pickupDate = document.getElementById("bookingDate").value;
        const pickupTime = document.getElementById("bookingTime").value;
        const instructions = document.getElementById("bookingInstructions").value;

        if (!fullName || !email || !phone || !store || !pickupDate || !pickupTime) {
            showAlert("Please fill all required fields", "error");
            return;
        }

        if (!email.includes("@") || !email.includes(".")) {
            showAlert("Please enter a valid email address", "error");
            return;
        }

        // Check if already booked
        let bookings = JSON.parse(localStorage.getItem(BOOKINGS_KEY)) || [];
        const alreadyBooked = bookings.some(b => b.userEmail === user.email && b.phoneId === bookingPhone.id);
        if (alreadyBooked) {
            showAlert(`You already booked ${bookingPhone.name}`, "info");
            window.location.href = "profile.html";
            return;
        }

        // Generate booking ID
        const bookingId = 'BKG' + Date.now() + Math.floor(Math.random() * 1000);

        // Save booking with full details
        const newBooking = {
            bookingId: bookingId,
            userEmail: user.email,
            phoneId: bookingPhone.id,
            phoneName: bookingPhone.name,
            phonePrice: bookingPhone.price,
            customerName: fullName,
            customerEmail: email,
            customerPhone: phone,
            customerAltPhone: altPhone,
            storeLocation: store,
            pickupDate: pickupDate,
            pickupTime: pickupTime,
            specialInstructions: instructions,
            bookedAt: new Date().toISOString(),
            status: "pending"
        };

        bookings.push(newBooking);
        localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));

        // Clear session storage
        sessionStorage.removeItem('bookingPhone');

        // Show success modal
        document.getElementById("successBookingId").innerText = bookingId;
        const successModal = new bootstrap.Modal(document.getElementById('successModal'));
        successModal.show();

        // Reset form
        form.reset();
    });
}

// Load profile data for profile page
function loadProfileData() {
    const user = getCurrentUser();
    const profileName = document.getElementById("profileName");
    const profileEmail = document.getElementById("profileEmail");
    const profileLogoutBtn = document.getElementById("profileLogoutBtn");

    if (!profileName) return;

    if (!user) {
        profileName.innerText = "Guest User";
        profileEmail.innerText = "Not logged in";
        if (profileLogoutBtn) profileLogoutBtn.classList.add("d-none");
        const bookedContainer = document.getElementById("bookedPhonesList");
        if (bookedContainer) bookedContainer.innerHTML = '<p class="text-muted">Please login to see your bookings.</p>';
        if (document.getElementById("bookingCount")) document.getElementById("bookingCount").innerText = "0";
        const recommendationsSection = document.getElementById("recommendationsSection");
        if (recommendationsSection) recommendationsSection.style.display = "none";
        return;
    }

    profileName.innerText = user.name;
    profileEmail.innerText = user.email;
    if (profileLogoutBtn) profileLogoutBtn.classList.remove("d-none");

    const bookings = JSON.parse(localStorage.getItem(BOOKINGS_KEY)) || [];
    const userBookings = bookings.filter(b => b.userEmail === user.email);
    const bookedContainer = document.getElementById("bookedPhonesList");
    if (document.getElementById("bookingCount")) document.getElementById("bookingCount").innerText = userBookings.length;

    if (userBookings.length === 0) {
        if (bookedContainer) bookedContainer.innerHTML = '<p class="text-muted">No bookings yet. Browse phones and book your favourite.</p>';
    } else {
        if (bookedContainer) bookedContainer.innerHTML = `<ul class="list-group">${userBookings.map(b => `
      <li class="list-group-item">
        <div class="d-flex justify-content-between align-items-center flex-wrap">
          <div>
            <i class="fas fa-mobile-alt me-2 text-gold"></i>
            <strong>${b.phoneName}</strong>
          </div>
          <span class="badge bg-warning text-dark">pending pickup</span>
        </div>
        <div class="mt-2 small text-muted">
          <div><i class="fas fa-store me-1"></i> Store: ${b.storeLocation}</div>
          <div><i class="fas fa-calendar me-1"></i> Pickup: ${b.pickupDate} at ${b.pickupTime}</div>
          <div><i class="fas fa-hashtag me-1"></i> Booking ID: ${b.bookingId}</div>
        </div>
      </li>
    `).join('')}</ul><div class="alert alert-warning mt-3"><i class="fas fa-store me-2"></i> Visit our store to complete payment and collect your phone.</div>`;
    }

    // Recommendations
    const bookedIds = userBookings.map(b => b.phoneId);
    const recommendations = phonesCatalog.filter(p => !bookedIds.includes(p.id)).slice(0, 3);
    const recommendationsSection = document.getElementById("recommendationsSection");
    const recommendedGrid = document.getElementById("recommendedGrid");
    if (recommendations.length > 0 && recommendedGrid) {
        if (recommendationsSection) recommendationsSection.style.display = "block";
        recommendedGrid.innerHTML = recommendations.map(phone => `
      <div class="col-md-4">
        <div class="card phone-card h-100">
          <div class="phone-img"><img src="${phone.img}" style="max-height:100px; object-fit:contain;" alt="${phone.name}" onerror="this.src='https://placehold.co/400x300?text=${encodeURIComponent(phone.name)}'"></div>
          <div class="card-body text-center">
            <h6>${phone.name}</h6>
            <p class="price small">${phone.price}</p>
            <button class="btn btn-premium btn-sm book-now-btn" data-id="${phone.id}" data-name="${phone.name}" data-price="${phone.price}">Book Now</button>
          </div>
        </div>
      </div>
    `).join('');
        document.querySelectorAll('#recommendedGrid .book-now-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const phoneId = parseInt(btn.dataset.id);
                const phoneName = btn.dataset.name;
                const phonePrice = btn.dataset.price;
                redirectToBooking(phoneId, phoneName, phonePrice);
            });
        });
    } else if (recommendationsSection) {
        recommendationsSection.style.display = "none";
    }
}

// Signup handler
function signupHandler(e) {
    e.preventDefault();
    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const pwd = document.getElementById("signupPassword").value;
    if (!name || !email || !pwd) return showAlert("All fields required", "error");
    if (pwd.length < 6) return showAlert("Password must be at least 6 characters", "error");
    let users = JSON.parse(localStorage.getItem(USERS_KEY));
    if (users.find(u => u.email === email)) return showAlert("Email already registered", "error");
    users.push({ name, email, password: pwd });
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    showAlert("Signup successful! Please login", "success");
    const signupModalEl = document.getElementById('signupModal');
    const signupModal = bootstrap.Modal.getInstance(signupModalEl);
    if (signupModal) signupModal.hide();
    document.getElementById("signupForm").reset();
    const loginModal = new bootstrap.Modal(document.getElementById('loginModal'));
    loginModal.show();
}

// Login handler
function loginHandler(e) {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const pwd = document.getElementById("loginPassword").value;
    const users = JSON.parse(localStorage.getItem(USERS_KEY));
    const user = users.find(u => u.email === email && u.password === pwd);
    if (!user) return showAlert("Invalid email or password", "error");
    localStorage.setItem(SESSION_KEY, user.email);
    updateNavbarUI();
    const loginModalEl = document.getElementById('loginModal');
    const loginModal = bootstrap.Modal.getInstance(loginModalEl);
    if (loginModal) loginModal.hide();
    showAlert(`Welcome back ${user.name}!`, "success");
    document.getElementById("loginForm").reset();
    if (window.location.pathname.includes("profile.html")) loadProfileData();
    window.dispatchEvent(new Event("authChange"));
}

// Setup contact form
function setupContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("contactName")?.value.trim();
        const email = document.getElementById("contactEmail")?.value.trim();
        const msg = document.getElementById("contactMessage")?.value.trim();
        if (!name || !email || !msg) {
            const feedback = document.getElementById("formFeedback");
            if (feedback) feedback.innerHTML = '<div class="alert alert-danger">Please fill all required fields</div>';
            return;
        }
        if (!email.includes("@") || !email.includes(".")) {
            const feedback = document.getElementById("formFeedback");
            if (feedback) feedback.innerHTML = '<div class="alert alert-danger">Please enter a valid email address</div>';
            return;
        }
        const feedback = document.getElementById("formFeedback");
        if (feedback) feedback.innerHTML = '<div class="alert alert-success">✓ Message sent! Our team will contact you within 24 hours.</div>';
        form.reset();
        setTimeout(() => { if (feedback) feedback.innerHTML = ""; }, 5000);
    });
}

// Setup phone filters on phones page
function setupPhoneFilters() {
    const searchInput = document.getElementById("searchPhone");
    const sortSelect = document.getElementById("sortPhones");
    if (!searchInput || !sortSelect) return;

    function filterAndSort() {
        renderPhones("allPhonesGrid", 0, sortSelect.value, searchInput.value);
    }
    searchInput.addEventListener("input", filterAndSort);
    sortSelect.addEventListener("change", filterAndSort);
}

// Payment modal handler
function setupPaymentModal() {
    const payNowBtn = document.getElementById("payNowBtn");
    if (payNowBtn) {
        payNowBtn.addEventListener("click", () => {
            showAlert("🎉 Booking confirmed! Please visit our store to complete payment and collect your phone.", "success");
            const paymentModal = bootstrap.Modal.getInstance(document.getElementById('paymentModal'));
            if (paymentModal) paymentModal.hide();
        });
    }
}

// Profile logout button handler
function setupProfileLogout() {
    const logoutBtn = document.getElementById("profileLogoutBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            localStorage.removeItem(SESSION_KEY);
            updateNavbarUI();
            window.location.href = "index.html";
            showAlert("Logged out successfully", "success");
        });
    }
}

// Initialize AOS
function initAOS() {
    if (typeof AOS !== 'undefined') {
        AOS.init({ duration: 800, once: true, offset: 50 });
    }
}

// Initialize all
function init() {
    updateNavbarUI();

    // Setup booking form on booking page
    if (window.location.pathname.includes("booking.html")) {
        setupBookingForm();
    }

    // Render featured phones on homepage (6 phones)
    if (document.getElementById("featuredPhonesGrid")) {
        renderPhones("featuredPhonesGrid", 6);
    }

    // Render all phones on phones page
    if (document.getElementById("allPhonesGrid")) {
        renderPhones("allPhonesGrid", 0);
        setupPhoneFilters();
    }

    // Load profile data on profile page
    if (window.location.pathname.includes("profile.html")) {
        loadProfileData();
        setupProfileLogout();
    }

    // Setup forms
    setupContactForm();
    setupPaymentModal();

    // Auth form handlers
    const signupForm = document.getElementById("signupForm");
    const loginForm = document.getElementById("loginForm");
    if (signupForm) signupForm.addEventListener("submit", signupHandler);
    if (loginForm) loginForm.addEventListener("submit", loginHandler);

    // Listen for storage events (multi-tab sync)
    window.addEventListener("storage", () => {
        updateNavbarUI();
        if (window.location.pathname.includes("profile.html")) loadProfileData();
        if (document.getElementById("allPhonesGrid")) renderPhones("allPhonesGrid", 0);
    });

    // Initialize AOS
    initAOS();
}

// Hide loader when page fully loaded
window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    if (loader) loader.style.display = "none";
    initAOS();
});

// Start everything when DOM is ready
document.addEventListener("DOMContentLoaded", init);