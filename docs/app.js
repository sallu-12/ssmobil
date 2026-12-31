/* =====================================================================
   SS MOBILE SHOP — 6 CORE KILLER FEATURES ENGINE
   1. Scratch Card & 3D Spin-to-Win (7-day coupon + real wheel labels + confetti)
   2. Counter QR Capture (?qr=1 → auto saves Name + Phone + @InstaID to Admin)
   3. Refer-a-Friend Chain (unique code + friend claim + tracker table)
   4. Birthday & Festival ₹500 Voucher (auto today birthday detect + 1-click WA)
   5. Happy Buyer Video & Insta Tag Hub (permission + Drive photo + ready caption)
   6. Monthly "Tag & Win" Lucky Draw (leaderboard + live random winner + confetti)
   ===================================================================== */

(function () {
  // FINAL PRODUCTION CONFIG
  const TRIAL_MODE = true;           // Allows Admin to pick winner anytime while testing
  const SCRATCH_DEMO_RESET = false;  // Keep Hero card Winner Locked on refresh until Admin picks!
  const ADMIN_PASS = "1234";         // Admin Panel password
  const ADMIN_AUTH_KEY = "ss_admin_unlocked_v1";

  const PRIZES = [
    { label: "₹50 Cash Off", color: "#0ea5e9" },
    { label: "₹40 Cover Off", color: "#f59e0b" },
    { label: "₹30 Cash Off", color: "#8b5cf6" },
    { label: "Free Stand", color: "#10b981" },
    { label: "₹20 Glass Off", color: "#ec4899" },
    { label: "Free Cleaning", color: "#6366f1" }
  ];

  const DEFAULT_STATE = {
    config: {
      SHOP_NAME: "SS Mobile Shop — Bharat Nagar",
      CITY: "Bharat Nagar, Nagpur",
      PHONE: "919876543210",
      INSTAGRAM_HANDLE: "ssmobile_official",
      INSTAGRAM_URL: "https://www.instagram.com/ssmobile_official/",
      MAPS_URL: "https://www.google.com/maps/search/?api=1&query=SS+Mobile+Plot+No+403%2F404+Kalamna+Market+Road+Bharat+Nagar+Nagpur",
      REFERRAL_REWARD: "Special In-Store Gift",
      REPOST_BONUS: "Special Surprise Gift"
    },
    qrLeads: [],
    qrScanCount: 18,
    coupons: [
      { Code: "SS-9K42P", Name: "Rahul Deshmukh", Phone: "9876501111", Prize: "Free 11D Glass", ExpiresAt: isoDate(addDays(new Date(), 7)), Status: "Active" },
      { Code: "SS-4M81T", Name: "Sneha Patil", Phone: "9876502222", Prize: "₹50 Cash Off", ExpiresAt: isoDate(addDays(new Date(), 6)), Status: "Active" },
      { Code: "SS-7P29K", Name: "Aakash Verma", Phone: "9876503333", Prize: "₹40 Cover Off", ExpiresAt: isoDate(addDays(new Date(), 5)), Status: "Active" },
      { Code: "SS-2X64N", Name: "Priya Kale", Phone: "9876504444", Prize: "Free Stand", ExpiresAt: isoDate(addDays(new Date(), 6)), Status: "Active" },
      { Code: "SS-8R15V", Name: "Rohan Joshi", Phone: "9876509988", Prize: "₹30 Cash Off", ExpiresAt: isoDate(addDays(new Date(), 4)), Status: "Used" },
      { Code: "SS-5D90B", Name: "Neha Pawar", Phone: "9876505555", Prize: "Free Cleaning", ExpiresAt: isoDate(addDays(new Date(), 5)), Status: "Active" },
      { Code: "SS-3J77W", Name: "Vikas Sharma", Phone: "9876506666", Prize: "₹20 Glass Off", ExpiresAt: isoDate(addDays(new Date(), 3)), Status: "Active" },
      { Code: "SS-6C38H", Name: "Karan Mehta", Phone: "9876507777", Prize: "₹50 Cash Off", ExpiresAt: isoDate(addDays(new Date(), 2)), Status: "Used" },
      { Code: "SS-1L52Q", Name: "Pooja Jadhav", Phone: "9876508888", Prize: "₹40 Cover Off", ExpiresAt: isoDate(addDays(new Date(), 7)), Status: "Active" },
      { Code: "SS-9A63Z", Name: "Sagar Gaikwad", Phone: "9876510011", Prize: "Free Stand", ExpiresAt: isoDate(addDays(new Date(), 4)), Status: "Active" },
      { Code: "SS-4F27M", Name: "Riya Shinde", Phone: "9876510022", Prize: "₹30 Cash Off", ExpiresAt: isoDate(addDays(new Date(), 1)), Status: "Used" },
      { Code: "SS-8T49P", Name: "Omkar Bhosale", Phone: "9876510033", Prize: "Free Cleaning", ExpiresAt: isoDate(addDays(new Date(), 6)), Status: "Active" },
      { Code: "SS-2H84L", Name: "Ananya More", Phone: "9876510044", Prize: "₹50 Cash Off", ExpiresAt: isoDate(addDays(new Date(), 7)), Status: "Active" },
      { Code: "SS-6V19D", Name: "Nikhil Chavan", Phone: "9876510055", Prize: "₹40 Cover Off", ExpiresAt: isoDate(addDays(new Date(), 5)), Status: "Active" },
      { Code: "SS-3K72G", Name: "Kavya Iyer", Phone: "9876510066", Prize: "Free Stand", ExpiresAt: isoDate(addDays(new Date(), 4)), Status: "Used" },
      { Code: "SS-5N31S", Name: "Pranav Deshpande", Phone: "9876510077", Prize: "₹30 Cash Off", ExpiresAt: isoDate(addDays(new Date(), 6)), Status: "Active" },
      { Code: "SS-7B58R", Name: "Meera Sawant", Phone: "9876510088", Prize: "₹20 Glass Off", ExpiresAt: isoDate(addDays(new Date(), 3)), Status: "Active" },
      { Code: "SS-1W96J", Name: "Deepak Yadav", Phone: "9876510099", Prize: "Free Cleaning", ExpiresAt: isoDate(addDays(new Date(), 2)), Status: "Used" }
    ],
    referrals: [
      { ID: "REF-101", OwnerName: "Rahul Deshmukh", OwnerPhone: "9876501111", Code: "RAHU111", FriendName: "Rohan Joshi", FriendPhone: "9876509988", Date: isoDate(new Date()), Status: "Redeemed", PointsGiven: true },
      { ID: "REF-102", OwnerName: "Sneha Patil", OwnerPhone: "9876502222", Code: "SNEH222", FriendName: "Pooja Jadhav", FriendPhone: "9876508888", Date: isoDate(new Date()), Status: "Pending Approval", PointsGiven: false },
      { ID: "REF-103", OwnerName: "Aakash Verma", OwnerPhone: "9876503333", Code: "AAKA333", FriendName: "Karan Mehta", FriendPhone: "9876507777", Date: isoDate(addDays(new Date(), -2)), Status: "Redeemed", PointsGiven: true },
      { ID: "REF-104", OwnerName: "Priya Kale", OwnerPhone: "9876504444", Code: "PRIY444", FriendName: "Ananya More", FriendPhone: "9876510044", Date: isoDate(addDays(new Date(), -1)), Status: "Redeemed", PointsGiven: true },
      { ID: "REF-105", OwnerName: "Vikas Sharma", OwnerPhone: "9876506666", Code: "VIKA666", FriendName: "Nikhil Chavan", FriendPhone: "9876510055", Date: isoDate(new Date()), Status: "Pending Approval", PointsGiven: false },
      { ID: "REF-106", OwnerName: "Sagar Gaikwad", OwnerPhone: "9876510011", Code: "SAGA011", FriendName: "Deepak Yadav", FriendPhone: "9876510099", Date: isoDate(addDays(new Date(), -3)), Status: "Redeemed", PointsGiven: true },
      { ID: "REF-107", OwnerName: "Omkar Bhosale", OwnerPhone: "9876510033", Code: "OMKA033", FriendName: "Pranav Deshpande", FriendPhone: "9876510077", Date: isoDate(new Date()), Status: "Pending Approval", PointsGiven: false },
      { ID: "REF-108", OwnerName: "Neha Pawar", OwnerPhone: "9876505555", Code: "NEHA555", FriendName: "Meera Sawant", FriendPhone: "9876510088", Date: isoDate(addDays(new Date(), -4)), Status: "Redeemed", PointsGiven: true }
    ],
    refOwners: [
      { Code: "RAHU111", Name: "Rahul Deshmukh", Phone: "9876501111" },
      { Code: "SNEH222", Name: "Sneha Patil", Phone: "9876502222" },
      { Code: "AAKA333", Name: "Aakash Verma", Phone: "9876503333" },
      { Code: "PRIY444", Name: "Priya Kale", Phone: "9876504444" },
      { Code: "VIKA666", Name: "Vikas Sharma", Phone: "9876506666" },
      { Code: "SAGA011", Name: "Sagar Gaikwad", Phone: "9876510011" },
      { Code: "OMKA033", Name: "Omkar Bhosale", Phone: "9876510033" },
      { Code: "NEHA555", Name: "Neha Pawar", Phone: "9876505555" }
    ],
    birthdays: [
      { ID: "BD-101", Name: "Rahul Deshmukh", Phone: "9876501111", DOB: isoDate(new Date()), InstaID: "@rahul_d07" },
      { ID: "BD-102", Name: "Aakash Verma", Phone: "9876503333", DOB: "2002-09-02", InstaID: "@aakash_v22" },
      { ID: "BD-103", Name: "Priya Kale", Phone: "9876504444", DOB: "2000-04-18", InstaID: "@priya_kale" },
      { ID: "BD-104", Name: "Neha Pawar", Phone: "9876505555", DOB: "1999-11-25", InstaID: "@neha.pawar" },
      { ID: "BD-105", Name: "Ananya More", Phone: "9876510044", DOB: isoDate(new Date()), InstaID: "@ananya.more" },
      { ID: "BD-106", Name: "Nikhil Chavan", Phone: "9876510055", DOB: "2001-06-14", InstaID: "@nikhil_c55" },
      { ID: "BD-107", Name: "Kavya Iyer", Phone: "9876510066", DOB: "2003-02-28", InstaID: "@kavya_iyer" },
      { ID: "BD-108", Name: "Pranav Deshpande", Phone: "9876510077", DOB: "1998-08-10", InstaID: "@pranav_d77" },
      { ID: "BD-109", Name: "Meera Sawant", Phone: "9876510088", DOB: "2000-12-03", InstaID: "@meera.sawant" }
    ],
    videos: [
      { ID: "VID-101", CreatedAt: isoDate(new Date()), Name: "Rahul Deshmukh", Phone: "9876501111", Model: "iPhone 15 128GB", InstaID: "@rahul_d07", Permission: "Yes", PhotoURL: "", Status: "Shared", PointsGiven: true },
      { ID: "VID-102", CreatedAt: isoDate(new Date()), Name: "Vikas Sharma", Phone: "9876506666", Model: "Vivo V40 Pro", InstaID: "@vikas_sharma99", Permission: "Yes", PhotoURL: "", Status: "Pending Post", PointsGiven: false },
      { ID: "VID-103", CreatedAt: isoDate(addDays(new Date(), -1)), Name: "Sneha Patil", Phone: "9876502222", Model: "Samsung S24 FE", InstaID: "@sneha.clicks", Permission: "Yes", PhotoURL: "", Status: "Posted", PointsGiven: false },
      { ID: "VID-104", CreatedAt: isoDate(addDays(new Date(), -2)), Name: "Karan Mehta", Phone: "9876507777", Model: "OnePlus Nord 4", InstaID: "@karan_m77", Permission: "Yes", PhotoURL: "", Status: "Shared", PointsGiven: true },
      { ID: "VID-105", CreatedAt: isoDate(new Date()), Name: "Ananya More", Phone: "9876510044", Model: "iPhone 16 128GB", InstaID: "@ananya.more", Permission: "Yes", PhotoURL: "", Status: "Pending Post", PointsGiven: false },
      { ID: "VID-106", CreatedAt: isoDate(addDays(new Date(), -1)), Name: "Omkar Bhosale", Phone: "9876510033", Model: "Realme GT 6T", InstaID: "@omkar_b33", Permission: "Yes", PhotoURL: "", Status: "Posted", PointsGiven: false },
      { ID: "VID-107", CreatedAt: isoDate(addDays(new Date(), -3)), Name: "Sagar Gaikwad", Phone: "9876510011", Model: "Redmi Note 14 Pro", InstaID: "@sagar_g11", Permission: "Yes", PhotoURL: "", Status: "Shared", PointsGiven: true },
      { ID: "VID-108", CreatedAt: isoDate(new Date()), Name: "Riya Shinde", Phone: "9876510022", Model: "Oppo Reno 12", InstaID: "@riya_s22", Permission: "Yes", PhotoURL: "", Status: "Pending Post", PointsGiven: false },
      { ID: "VID-109", CreatedAt: isoDate(addDays(new Date(), -2)), Name: "Nikhil Chavan", Phone: "9876510055", Model: "Nothing Phone 2a", InstaID: "@nikhil_c55", Permission: "Yes", PhotoURL: "", Status: "Shared", PointsGiven: true }
    ],
    lucky: [
      { ID: "LD-1", Name: "Rahul Deshmukh", Phone: "9876501111", InstaID: "@rahul_d07", Reason: "Unboxing Reel + Tag", Points: 4, Winner: "No" },
      { ID: "LD-2", Name: "Sneha Patil", Phone: "9876502222", InstaID: "@sneha.clicks", Reason: "Friend Referral", Points: 3, Winner: "No" },
      { ID: "LD-3", Name: "Aakash Verma", Phone: "9876503333", InstaID: "@aakash_v22", Reason: "Friend Referral", Points: 2, Winner: "No" },
      { ID: "LD-4", Name: "Karan Mehta", Phone: "9876507777", InstaID: "@karan_m77", Reason: "Verified Insta Tag", Points: 2, Winner: "No" },
      { ID: "LD-5", Name: "Vikas Sharma", Phone: "9876506666", InstaID: "@vikas_sharma99", Reason: "Story Repost", Points: 1, Winner: "No" },
      { ID: "LD-6", Name: "Priya Kale", Phone: "9876504444", InstaID: "@priya_kale", Reason: "Friend Referral", Points: 2, Winner: "No" },
      { ID: "LD-7", Name: "Sagar Gaikwad", Phone: "9876510011", InstaID: "@sagar_g11", Reason: "Unboxing Reel + Tag", Points: 2, Winner: "No" },
      { ID: "LD-8", Name: "Nikhil Chavan", Phone: "9876510055", InstaID: "@nikhil_c55", Reason: "Verified Insta Tag", Points: 2, Winner: "No" },
      { ID: "LD-9", Name: "Neha Pawar", Phone: "9876505555", InstaID: "@neha.pawar", Reason: "Friend Referral", Points: 2, Winner: "No" },
      { ID: "LD-10", Name: "Omkar Bhosale", Phone: "9876510033", InstaID: "@omkar_b33", Reason: "Story Repost", Points: 1, Winner: "No" }
    ],
    monthlyWinner: null,
    manualTop3: null,
    loyaltyCards: [
      { Phone: "9876501111", Name: "Rahul Deshmukh", Month: isoDate(new Date()).slice(0, 7), Stamps: [isoDate(addDays(new Date(), -9)), isoDate(addDays(new Date(), -6)), isoDate(addDays(new Date(), -3)), isoDate(addDays(new Date(), -1))], ClaimCode: "", Claimed: false },
      { Phone: "9876502222", Name: "Sneha Patil", Month: isoDate(new Date()).slice(0, 7), Stamps: [isoDate(addDays(new Date(), -12)), isoDate(addDays(new Date(), -9)), isoDate(addDays(new Date(), -6)), isoDate(addDays(new Date(), -2)), isoDate(new Date())], ClaimCode: "LOY-SN22", Claimed: false },
      { Phone: "9876503333", Name: "Aakash Verma", Month: isoDate(new Date()).slice(0, 7), Stamps: [isoDate(addDays(new Date(), -7)), isoDate(addDays(new Date(), -3))], ClaimCode: "", Claimed: false },
      { Phone: "9876504444", Name: "Priya Kale", Month: isoDate(new Date()).slice(0, 7), Stamps: [isoDate(addDays(new Date(), -8)), isoDate(addDays(new Date(), -5)), isoDate(addDays(new Date(), -2))], ClaimCode: "", Claimed: false },
      { Phone: "9876505555", Name: "Neha Pawar", Month: isoDate(new Date()).slice(0, 7), Stamps: [isoDate(addDays(new Date(), -14)), isoDate(addDays(new Date(), -10)), isoDate(addDays(new Date(), -7)), isoDate(addDays(new Date(), -4)), isoDate(addDays(new Date(), -1))], ClaimCode: "LOY-NH55", Claimed: true },
      { Phone: "9876506666", Name: "Vikas Sharma", Month: isoDate(new Date()).slice(0, 7), Stamps: [isoDate(addDays(new Date(), -4))], ClaimCode: "", Claimed: false },
      { Phone: "9876507777", Name: "Karan Mehta", Month: isoDate(new Date()).slice(0, 7), Stamps: [isoDate(addDays(new Date(), -11)), isoDate(addDays(new Date(), -8)), isoDate(addDays(new Date(), -5)), isoDate(addDays(new Date(), -2))], ClaimCode: "", Claimed: false },
      { Phone: "9876510011", Name: "Sagar Gaikwad", Month: isoDate(new Date()).slice(0, 7), Stamps: [isoDate(addDays(new Date(), -6)), isoDate(addDays(new Date(), -3)), isoDate(addDays(new Date(), -1))], ClaimCode: "", Claimed: false }
    ]
  };

  const STORE_KEY = "ss_mobile_6feat_v9";
  const isGAS = typeof google !== "undefined" && google.script && google.script.run;
  let state = loadState();
  let currentPrize = PRIZES[0].label;
  let wheelDeg = 0;

  // =================================================================
  // STORAGE & GOOGLE APPS SCRIPT BRIDGE
  // =================================================================

  function loadState() {
    try {
      const r = localStorage.getItem(STORE_KEY);
      if (r) {
        const parsed = JSON.parse(r);
        // On refresh, always show Hero card as "🔒 Winner Locked" until Admin picks again!
        parsed.monthlyWinner = null;
        return parsed;
      }
    } catch (e) {}
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }
  function saveState() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch (e) {
      // Fallback if mobile photo exceeds localStorage quota: strip heavy base64 images & retry
      try {
        const slim = JSON.parse(JSON.stringify(state));
        if (Array.isArray(slim.videos)) {
          slim.videos.forEach(v => { if (v.PhotoURL && v.PhotoURL.length > 40000) v.PhotoURL = ""; });
        }
        localStorage.setItem(STORE_KEY, JSON.stringify(slim));
      } catch (err) {}
    }
  }

  function callGAS(action, payload) {
    if (!isGAS) return Promise.resolve(null);
    return new Promise((res, rej) => {
      google.script.run
        .withSuccessHandler(r => (r && r.ok) ? res(r.data) : rej(new Error(r?.error || "GAS error")))
        .withFailureHandler(rej)
        .apiCall(action, payload);
    });
  }
  const PENDING_SYNC_KEY = "ss_mobile_pending_sync_v1";
  function loadPendingSync() {
    try { const r = JSON.parse(localStorage.getItem(PENDING_SYNC_KEY) || "[]"); return Array.isArray(r) ? r : []; } catch (e) { return []; }
  }
  function savePendingSync(q) {
    try { localStorage.setItem(PENDING_SYNC_KEY, JSON.stringify((q || []).slice(-200))); } catch (e) {}
  }
  function syncGAS(action, payload) {
    if (!isGAS) return;
    callGAS(action, payload).catch(err => {
      console.error("[Sync Queued]", action, err);
      const q = loadPendingSync();
      q.push({ action, payload, at: new Date().toISOString() });
      savePendingSync(q);
      toast(`⏳ Saved offline — net aate hi auto-sync hoga (${q.length} queued)`);
    });
  }
  let _flushingSync = false;
  async function flushPendingSync() {
    if (!isGAS || _flushingSync) return;
    const q = loadPendingSync();
    if (!q.length) return;
    _flushingSync = true;
    const remaining = [];
    let synced = 0;
    for (const item of q) {
      try {
        await callGAS(item.action, item.payload);
        synced++;
      } catch (e) {
        remaining.push(item);
      }
    }
    savePendingSync(remaining);
    _flushingSync = false;
    if (synced > 0) toast(`✅ ${synced} offline ${synced === 1 ? "entry" : "entries"} auto-synced!`);
  }
  window.addEventListener("online", flushPendingSync);
  setTimeout(flushPendingSync, 2500);

  // Global error safety net (logs + friendly toast, avoids silent crashes)
  let _lastGlobalErrAt = 0;
  function notifyGlobalError(err) {
    const now = Date.now();
    if (now - _lastGlobalErrAt < 2500) return;
    _lastGlobalErrAt = now;
    console.error("[App Error]", err);
    if (typeof toast === "function") {
      toast("⚠️ Kuch error aaya — page refresh karke try karein");
    }
  }
  window.addEventListener("error", e => {
    if (e && e.message && !/ResizeObserver/i.test(e.message)) notifyGlobalError(e.error || e.message);
  });
  window.addEventListener("unhandledrejection", e => {
    notifyGlobalError(e.reason || "Unhandled promise rejection");
  });

  // =================================================================
  // NAVIGATION (HOME GRID <-> OPENED FEATURE PANEL)
  // =================================================================

  let currentMode = "customer";
  let currentSection = "home";

  const CUST_MENU = [
    { id: "home", ico: "🏠", label: "Home" },
    { id: "scratch", ico: "🎁", label: "Scratch & Spin Gift" },
    { id: "video", ico: "📸", label: "Buyer Video & Insta Hub" },
    { id: "refer", ico: "🤝", label: "Refer-a-Friend Chain" },
    { id: "bday", ico: "🎂", label: "Birthday Special Gift" },
    { id: "loyalty", ico: "💳", label: "5-Visit Loyalty Card" },
    { id: "lucky", ico: "🏆", label: "Monthly Lucky Draw" }
  ];

  const ADMIN_MENU = [
    { id: "home", ico: "🏠", label: "Admin Dashboard" },
    { id: "__directory__", ico: "👥", label: "All Customers" },
    { id: "__pending__", ico: "⏳", label: "Action Queue" },
    { id: "__summary__", ico: "📊", label: "Monthly Summary" },
    { id: "__csv__", ico: "⬇", label: "Export Reports" }
  ];

  function setupScrollTopBtn() {
    if (document.getElementById("scrollTopBtn")) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "scrollTopBtn";
    btn.className = "scroll-top-btn";
    btn.setAttribute("aria-label", "Scroll to top");
    btn.innerHTML = "↑";
    btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    document.body.appendChild(btn);
    let scrollTicking = false;
    window.addEventListener("scroll", () => {
      if (scrollTicking) return;
      scrollTicking = true;
      requestAnimationFrame(() => {
        btn.classList.toggle("show", window.scrollY > 220);
        scrollTicking = false;
      });
    }, { passive: true });
  }

  function setupAppMenu() {
    setupScrollTopBtn();
    const topbar = document.querySelector(".topbar");
    const modeSwitch = topbar?.querySelector(".mode-switch");

    if (topbar && !topbar.querySelector(".menu-dot-btn")) {
      const dotBtn = document.createElement("button");
      dotBtn.type = "button";
      dotBtn.className = "menu-dot-btn";
      dotBtn.setAttribute("aria-label", "Open Menu");
      dotBtn.innerHTML = "&#8942;";
      dotBtn.addEventListener("click", openDrawer);
      topbar.appendChild(dotBtn);
    }

    if (!document.getElementById("appDrawer")) {
      const backdrop = document.createElement("div");
      backdrop.id = "drawerBackdrop";
      backdrop.className = "drawer-backdrop";
      backdrop.addEventListener("click", closeDrawer);

      const drawer = document.createElement("aside");
      drawer.id = "appDrawer";
      drawer.className = "app-drawer";
      drawer.innerHTML = `
        <div class="drawer-head">
          <strong id="drawerTitle">SS Mobile Menu</strong>
          <button type="button" class="drawer-close" aria-label="Close">✕</button>
        </div>
        <div id="drawerModeSlot" class="drawer-mode-slot"></div>
        <div id="drawerList" class="drawer-list"></div>
        <div class="drawer-foot">
          <div class="drawer-themes" id="drawerThemesWrap">
            <button type="button" class="drawer-theme-toggle" id="drawerThemeToggle" aria-expanded="false">
              <span>🎨 Switch Theme</span>
              <span class="dt-arrow">▾</span>
            </button>
            <div class="drawer-theme-row" id="drawerThemeRow"></div>
          </div>
        </div>`;
      document.body.appendChild(backdrop);
      document.body.appendChild(drawer);
      drawer.querySelector(".drawer-close")?.addEventListener("click", closeDrawer);
      drawer.querySelector("#drawerThemeToggle")?.addEventListener("click", e => {
        const wrap = document.getElementById("drawerThemesWrap");
        const isOpen = wrap?.classList.toggle("open");
        e.currentTarget.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
    }

    // Move the existing [Customer | Admin] pill switcher into the 3-dot drawer!
    const slot = document.getElementById("drawerModeSlot");
    if (modeSwitch && slot && modeSwitch.parentElement !== slot) {
      slot.appendChild(modeSwitch);
    }

    renderDrawerItems();
  }

  const THEME_PREVIEW_KEY = "ss_mobile_theme_preview_v1";
  const THEME_LIST = [
    { id: "aurora",   name: "Aurora",     swatch: "linear-gradient(135deg,#6366f1,#ec4899)" },
    { id: "sapphire", name: "Sapphire",   swatch: "linear-gradient(135deg,#2563eb,#06b6d4)" },
    { id: "royal",    name: "Royal Gold", swatch: "linear-gradient(135deg,#eab308,#78350f)" },
    { id: "obsidian", name: "Obsidian",   swatch: "linear-gradient(135deg,#38bdf8,#8b5cf6)" },
    { id: "emerald",  name: "Emerald",    swatch: "linear-gradient(135deg,#10b981,#f59e0b)" },
    { id: "crimson",  name: "Crimson",    swatch: "linear-gradient(135deg,#f43f5e,#a855f7)" }
  ];
  let _showMoreThemes = false;
  function detectDefaultTheme() {
    return "aurora";
  }
  function getActiveTheme() {
    try {
      const saved = localStorage.getItem(THEME_PREVIEW_KEY);
      if (saved && THEME_LIST.some(x => x.id === saved)) return saved;
    } catch (e) {}
    return detectDefaultTheme();
  }
  function applyTheme(id) {
    if (!THEME_LIST.some(x => x.id === id)) id = "aurora";
    document.documentElement.setAttribute("data-theme", id);
    try { localStorage.setItem(THEME_PREVIEW_KEY, id); } catch (e) {}
    updateThemeLinks();
    const label = THEME_LIST.find(x => x.id === id)?.name || id;
    toast(`🎨 Theme: ${label}`);
  }
  // Apply saved theme immediately on boot (default: Aurora!)
  document.documentElement.setAttribute("data-theme", getActiveTheme());

  function updateThemeLinks() {
    const themeRow = document.getElementById("drawerThemeRow");
    if (!themeRow) return;
    const active = getActiveTheme();
    const extraActive = THEME_LIST.slice(3).some(t => t.id === active);
    const expanded = _showMoreThemes || extraActive;
    const visible = expanded ? THEME_LIST : THEME_LIST.slice(0, 3);
    themeRow.innerHTML =
      `<div class="dt-grid">${visible.map(t =>
        `<button type="button" class="dt-chip ${active === t.id ? 'active' : ''}" data-set-theme="${t.id}"><span class="dt-swatch" style="background:${t.swatch}"></span>${t.name}</button>`
      ).join("")}</div>` +
      `<button type="button" class="dt-more-btn" id="dtMoreBtn">${expanded ? "Show Less ▴" : "Show More (+3) ▾"}</button>`;
    themeRow.querySelectorAll("[data-set-theme]").forEach(btn => {
      btn.addEventListener("click", () => applyTheme(btn.dataset.setTheme));
    });
    themeRow.querySelector("#dtMoreBtn")?.addEventListener("click", () => {
      _showMoreThemes = !expanded;
      updateThemeLinks();
    });
  }

  function renderDrawerItems() {
    updateThemeLinks();
    const list = document.getElementById("drawerList");
    const title = document.getElementById("drawerTitle");
    if (!list) return;
    const items = currentMode === "admin" ? ADMIN_MENU : CUST_MENU;
    if (title) title.textContent = currentMode === "admin" ? "Admin Features" : "Customer Features";

    list.innerHTML = items.map(it => `
      <button type="button" class="drawer-item ${currentSection === it.id ? 'active' : ''}" data-drawer-go="${it.id}">
        <span class="di-ico">${it.ico}</span>
        <span>${it.label}</span>
      </button>`).join("") + (currentMode === "customer" ? `
      <a href="${esc(state.config.INSTAGRAM_URL)}" target="_blank" rel="noopener" class="drawer-item" style="text-decoration:none;border-top:1px solid var(--border);margin-top:6px;padding-top:14px;">
        <span class="di-ico">📸</span>
        <span>Follow @${esc(state.config.INSTAGRAM_HANDLE)} ↗</span>
      </a>` : "");

    list.querySelectorAll("[data-drawer-go]").forEach(btn => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.drawerGo;
        if (target === "__directory__") {
          closeDrawer();
          openAllCustomersModal();
          return;
        }
        if (target === "__pending__") {
          closeDrawer();
          openAdminPendingModal();
          return;
        }
        if (target === "__summary__") {
          closeDrawer();
          openMonthlySummaryModal();
          return;
        }
        if (target === "__modify__") {
          closeDrawer();
          openModifyDataModal();
          return;
        }
        if (target === "__csv__") {
          closeDrawer();
          openExportCenterModal("excel");
          return;
        }
        if (currentMode === "admin") openAdmin(target);
        else openCust(target);
        closeDrawer();
      });
    });
  }

  function openDrawer() {
    renderDrawerItems();
    document.getElementById("drawerBackdrop")?.classList.add("open");
    document.getElementById("appDrawer")?.classList.add("open");
    pushOverlayHistory("drawer");
  }
  function closeDrawer() {
    document.getElementById("drawerBackdrop")?.classList.remove("open");
    document.getElementById("appDrawer")?.classList.remove("open");
  }

  function isAdminAuthed() {
    try { return localStorage.getItem(ADMIN_AUTH_KEY) === "1"; } catch (e) { return false; }
  }

  function showAdminLoginModal() {
    let bd = document.getElementById("adminAuthBackdrop");
    if (!bd) {
      bd = document.createElement("div");
      bd.id = "adminAuthBackdrop";
      bd.className = "top5-backdrop";
      bd.innerHTML = `
        <div class="top5-modal" style="max-width:360px;">
          <div class="top5-head">
            <h3>🔒 Admin Login</h3>
            <button type="button" class="drawer-close" id="adminAuthClose" aria-label="Close">✕</button>
          </div>
          <p style="font-size:13px;color:var(--muted);margin-bottom:14px;">Shopkeeper Admin Panel kholne ke liye password daalo.</p>
          <form id="adminAuthForm">
            <div class="field">
              <label>Admin Password</label>
              <input id="adminPassInput" type="password" placeholder="Enter password" autocomplete="current-password" required>
            </div>
            <div id="adminAuthErr" style="font-size:12.5px;color:var(--red);min-height:18px;margin-bottom:8px;"></div>
            <button type="submit" class="btn btn-primary" style="width:100%;">Unlock Admin Panel</button>
          </form>
        </div>`;
      document.body.appendChild(bd);
      bd.querySelector("#adminAuthClose")?.addEventListener("click", () => {
        bd.classList.remove("open");
        if (currentMode !== "admin") setMode("customer", true);
      });
      bd.addEventListener("click", e => {
        if (e.target === bd) {
          bd.classList.remove("open");
          if (currentMode !== "admin") setMode("customer", true);
        }
      });
      bd.querySelector("#adminAuthForm")?.addEventListener("submit", e => {
        e.preventDefault();
        const entered = (document.getElementById("adminPassInput")?.value || "").trim();
        if (entered === ADMIN_PASS) {
          try { localStorage.setItem(ADMIN_AUTH_KEY, "1"); } catch (err) {}
          bd.classList.remove("open");
          document.getElementById("adminAuthErr").textContent = "";
          document.getElementById("adminPassInput").value = "";
          setMode("admin", true);
          toast("✅ Admin Panel Unlocked!");
        } else {
          document.getElementById("adminAuthErr").textContent = "❌ Galat password! Try again.";
        }
      });
    }
    bd.classList.add("open");
    setTimeout(() => document.getElementById("adminPassInput")?.focus(), 100);
  }

  function setMode(mode, skipAuth) {
    const m = mode === "admin" ? "admin" : "customer";
    if (m === "admin" && !skipAuth) {
      closeDrawer();
      showAdminLoginModal();
      return;
    }
    currentMode = m;
    document.querySelectorAll("[data-mode-btn]").forEach(b => b.classList.toggle("active", b.dataset.modeBtn === m));
    document.getElementById("customerApp")?.classList.toggle("hidden", m !== "customer");
    document.getElementById("adminApp")?.classList.toggle("hidden", m !== "admin");
    if (m === "customer") openCust("home");
    else openAdmin("home");
    renderAll();
    try {
      const u = new URL(window.location.href);
      u.searchParams.set("panel", m);
      u.searchParams.delete("qr");
      if (m === "admin" && !_fromPopState) {
        window.history.pushState({ ssMode: m, ssSection: "home" }, "", u.toString());
      } else {
        window.history.replaceState({ ssMode: m, ssSection: "home" }, "", u.toString());
      }
    } catch (e) {}
  }

  const NAV_KEY = "ss_last_nav_v1";

  function saveNav() {
    try { localStorage.setItem(NAV_KEY, JSON.stringify({ mode: currentMode, section: currentSection })); } catch (e) {}
  }

  function loadNav() {
    try {
      const raw = localStorage.getItem(NAV_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return { mode: "customer", section: "home" };
  }

  let _fromPopState = false;
  function pushOverlayHistory(tag) {
    if (_fromPopState) return;
    try {
      window.history.pushState({ ssOverlay: tag || "modal", ssMode: currentMode, ssSection: currentSection }, "", window.location.href);
    } catch (e) {}
  }
  function pushNavHistory(mode, section) {
    if (_fromPopState) return;
    try {
      const st = window.history.state || {};
      if (st.ssMode === mode && st.ssSection === section && !st.ssOverlay) return;
      window.history.pushState({ ssGuard: "app", ssMode: mode, ssSection: section }, "", window.location.href);
    } catch (e) {}
  }

  function closeTopOverlayIfOpen() {
    const openModals = Array.from(document.querySelectorAll(".top5-backdrop.open"));
    if (openModals.length) {
      openModals[openModals.length - 1].classList.remove("open");
      return true;
    }
    const drawer = document.getElementById("appDrawer");
    if (drawer && drawer.classList.contains("open")) {
      closeDrawer();
      return true;
    }
    return false;
  }

  window.addEventListener("popstate", () => {
    _fromPopState = true;
    try {
      // 1. Always close any open modal or 3-dot drawer first
      if (closeTopOverlayIfOpen()) {
        window.history.pushState({ ssGuard: "app", ssMode: currentMode, ssSection: currentSection }, "", window.location.href);
        return;
      }
      // 2. If inside a Customer sub-panel -> return smoothly to Customer Home & stay inside app
      if (currentMode === "customer" && currentSection !== "home") {
        openCust("home");
        window.history.pushState({ ssGuard: "app", ssMode: "customer", ssSection: "home" }, "", window.location.href);
        return;
      }
      // 3. If in Admin mode -> return smoothly to Customer Home & stay inside app
      if (currentMode === "admin") {
        setMode("customer", true);
        window.history.pushState({ ssGuard: "app", ssMode: "customer", ssSection: "home" }, "", window.location.href);
        return;
      }
      // 4. Already on Customer Home with nothing open -> allow normal browser Back exit
    } finally {
      _fromPopState = false;
    }
  });

  function openCust(id, skipScroll) {
    const prev = currentSection;
    currentSection = id;
    document.getElementById("custHome")?.classList.toggle("hidden", id !== "home");
    document.querySelectorAll("[data-c-panel]").forEach(p => p.classList.toggle("hidden", p.dataset.cPanel !== id));
    if (id === "scratch") {
      setTimeout(() => { initScratch(); drawWheel(); }, 60);
    }
    if (id === "qr") {
      state.qrScanCount = Number(state.qrScanCount || 0) + 1;
      saveState();
      setupQR();
    }
    if (id !== "home" && prev !== id) pushNavHistory("customer", id);
    saveNav();
    renderDrawerItems();
    if (!skipScroll) window.scrollTo({ top: 0, behavior: "smooth" });
  }

  let activeAllTab = "coupons";

  function openAdmin(id, skipScroll) {
    const tabId = (id === "home" || id === "all" || !id) ? activeAllTab : id;
    currentSection = "home";
    activeAllTab = tabId;
    const adminApp = document.getElementById("adminApp");
    adminApp?.classList.add("all-mode");
    document.getElementById("adminHome")?.classList.remove("hidden");
    ensureAdminAllBar(true);
    bindAdminKpiClicks();
    showAllTab(activeAllTab, true);
    renderAll();
    applyAdminSearch();
    saveNav();
    renderDrawerItems();
    if (!skipScroll) window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function bindAdminKpiClicks() {
    const map = [
      ["stQr", "__customers__"],
      ["stCoupons", "coupons"],
      ["stReels", "videos"],
      ["stBday", "bday"]
    ];
    map.forEach(([elId, tab]) => {
      const card = document.getElementById(elId)?.closest(".card.stat");
      if (card && !card.dataset.kpiBound) {
        card.dataset.kpiBound = "1";
        card.addEventListener("click", () => tab === "__customers__" ? openAllCustomersModal() : showAllTab(tab, true));
      }
    });
  }

  const ADMIN_TAB_META = {
    coupons: { title: "🎁 Scratch & Spin Coupons", color: "#8b5cf6" },
    videos:  { title: "📸 Happy Buyer Video & Insta Hub", color: "#f97316" },
    refs:    { title: "🤝 Referral Tracker", color: "#0ea5e9" },
    loyalty: { title: "💳 Loyalty Stamp Manager", color: "#10b981" },
    lucky:   { title: "🏆 Lucky Draw Winner", color: "#eab308" },
    bday:    { title: "🎂 Birthdays & Festival Blast", color: "#ec4899" },
    qr:      { title: "📱 QR Scan Counter", color: "#6366f1" }
  };

  function showAllTab(tabId, skipScroll) {
    activeAllTab = tabId || "coupons";
    document.querySelectorAll("[data-a-panel]").forEach(p => {
      p.classList.toggle("hidden", p.dataset.aPanel !== activeAllTab);
      const backBtn = p.querySelector(".back-btn");
      if (backBtn) backBtn.classList.add("hidden");
    });
    const bar = document.getElementById("adminAllBar");
    bar?.querySelectorAll(".admin-pill").forEach(pill => {
      pill.classList.toggle("active", pill.dataset.jump === activeAllTab);
    });
    const meta = ADMIN_TAB_META[activeAllTab];
    setTimeout(applyAdminSort, 0);
    const lbl = document.getElementById("adminPlainHeadingText");
    const hd = document.getElementById("adminPlainHeading");
    if (meta && lbl) lbl.textContent = meta.title;
    if (meta && hd) hd.style.setProperty("--sec-color", meta.color);
    applyAdminSearch();
    if (!skipScroll) window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function syncTopbarHeight() {
    const tb = document.querySelector(".topbar");
    if (tb) document.documentElement.style.setProperty("--topbar-h", Math.floor(tb.getBoundingClientRect().height) + "px");
    const ab = document.getElementById("adminAllBar");
    if (ab && !ab.classList.contains("hidden")) {
      document.documentElement.style.setProperty("--allbar-h", Math.ceil(ab.getBoundingClientRect().height) + "px");
    }
  }

  function ensureAdminAllBar(show) {
    syncTopbarHeight();
    const adminApp = document.getElementById("adminApp");
    if (!adminApp) return;
    let bar = document.getElementById("adminAllBar");
    if (!bar) {
      window.addEventListener("resize", syncTopbarHeight, { passive: true });
      bar = document.createElement("div");
      bar.id = "adminAllBar";
      bar.className = "admin-all-bar hidden";
      const tabs = [
        { id: "coupons", label: "🎁 Coupons" },
        { id: "videos", label: "📸 Reels" },
        { id: "refs", label: "🤝 Referrals" },
        { id: "loyalty", label: "💳 Loyalty" },
        { id: "lucky", label: "🏆 Winner" },
        { id: "bday", label: "🎂 Birthdays" },
        { id: "qr", label: "📱 QR" }
      ];
      bar.innerHTML = `
        <div class="admin-search-row">
          <div class="admin-top-slot">
            <div class="admin-search-wrap">
              <span class="s-ico">🔍</span>
              <input id="adminGlobalSearch" type="text" inputmode="search" placeholder="Search name, phone, @insta, code..." autocomplete="off">
              <button type="button" class="admin-search-clear" id="adminSearchClear" aria-label="Clear search">✕</button>
            </div>
            <div class="admin-plain-heading" id="adminPlainHeading" title="Tap to search">
              <span id="adminPlainHeadingText">${ADMIN_TAB_META.coupons.title}</span>
            </div>
          </div>
          <span class="admin-match-pill" id="adminMatchPill">0 matches</span>
          <select id="adminSortSelect" class="admin-sort-sel" aria-label="Sort rows" title="Sort current table">
            <option value="default">Sort</option>
            <option value="az">A → Z</option>
            <option value="za">Z → A</option>
            <option value="status">Pending First</option>
          </select>
          <button type="button" class="btn btn-ghost btn-sm" id="adminExportCsvBtn" title="Download all customers Excel CSV">⬇ CSV</button>
          <button type="button" class="btn btn-ghost btn-sm" id="adminBarBackBtn">← Admin</button>
        </div>
        <div class="admin-jump-pills">
          ${tabs.map((t, i) => `<button type="button" class="admin-pill${i === 0 ? " active" : ""}" data-jump="${t.id}" data-label="${t.label}">${t.label}</button>`).join("")}
        </div>`;
      const firstPanel = adminApp.querySelector("[data-a-panel]");
      if (firstPanel) adminApp.insertBefore(bar, firstPanel);
      else adminApp.appendChild(bar);

      bar.querySelector("#adminPlainHeading")?.addEventListener("click", () => {
        setTimeout(() => document.getElementById("adminGlobalSearch")?.focus(), 80);
      });

      const input = bar.querySelector("#adminGlobalSearch");
      const clearBtn = bar.querySelector("#adminSearchClear");
      let adminSearchTimer;
      input?.addEventListener("input", () => {
        clearTimeout(adminSearchTimer);
        adminSearchTimer = setTimeout(applyAdminSearch, 110);
      });
      clearBtn?.addEventListener("click", () => {
        if (input) { input.value = ""; input.focus(); }
        applyAdminSearch();
      });
      bar.querySelector("#adminSortSelect")?.addEventListener("change", () => applyAdminSort());
      bar.querySelector("#adminExportCsvBtn")?.addEventListener("click", () => openExportCenterModal("excel"));
      bar.querySelector("#adminBarBackBtn")?.addEventListener("click", () => openAdmin("home"));
      bar.querySelectorAll("[data-jump]").forEach(btn => {
        btn.addEventListener("click", () => {
          showAllTab(btn.dataset.jump, true);
          applyAdminSort();
        });
      });
    }
    bar.classList.toggle("hidden", !show);
    if (show) syncTopbarHeight();
  }

  function applyAdminSort() {
    const mode = document.getElementById("adminSortSelect")?.value || "default";
    const panel = document.querySelector(`[data-a-panel="${activeAllTab}"]`);
    if (!panel) return;
    const tb = panel.querySelector("tbody");
    if (!tb) return;
    const rows = Array.from(tb.querySelectorAll("tr")).filter(r => !r.classList.contains("search-empty-row"));
    if (!rows.length) return;
    rows.forEach((r, i) => { if (!r.dataset.origIdx) r.dataset.origIdx = String(i); });
    const getSortName = r => (r.querySelector(".c360-name-btn")?.textContent || r.cells?.[1]?.textContent || r.cells?.[0]?.textContent || "").trim().toLowerCase();
    const isPending = r => /pending|active|posted|mark used|approve|verify/i.test(r.textContent || "");
    rows.sort((a, b) => {
      if (mode === "az") return getSortName(a).localeCompare(getSortName(b));
      if (mode === "za") return getSortName(b).localeCompare(getSortName(a));
      if (mode === "status") {
        const pa = isPending(a) ? 0 : 1;
        const pb = isPending(b) ? 0 : 1;
        return pa !== pb ? pa - pb : Number(a.dataset.origIdx) - Number(b.dataset.origIdx);
      }
      return Number(a.dataset.origIdx) - Number(b.dataset.origIdx);
    });
    const frag = document.createDocumentFragment();
    rows.forEach(r => frag.appendChild(r));
    tb.appendChild(frag);
  }

  function applyAdminSearch() {
    const input = document.getElementById("adminGlobalSearch");
    const clearBtn = document.getElementById("adminSearchClear");
    const pill = document.getElementById("adminMatchPill");
    const q = String(input?.value || "").trim().toLowerCase();
    clearBtn?.classList.toggle("show", q.length > 0);

    // Filter rows & compute per-tab live match counts
    const tabCounts = {};
    document.querySelectorAll("#adminApp [data-a-panel]").forEach(panel => {
      const pid = panel.dataset.aPanel;
      const rows = panel.querySelectorAll("tbody tr:not(.empty-search-row)");
      let cnt = 0;
      rows.forEach(tr => {
        if (!q) { tr.classList.remove("search-hidden"); cnt++; return; }
        const hit = tr.textContent.toLowerCase().includes(q);
        tr.classList.toggle("search-hidden", !hit);
        if (hit) cnt++;
      });
      tabCounts[pid] = cnt;

      // Empty state row when searching with 0 hits in a table
      panel.querySelectorAll("tbody").forEach(tb => {
        tb.querySelector(".empty-search-row")?.remove();
        if (q && cnt === 0 && rows.length > 0) {
          const cols = tb.closest("table")?.querySelectorAll("thead th").length || 4;
          const er = document.createElement("tr");
          er.className = "empty-search-row";
          er.innerHTML = `<td colspan="${cols}" style="text-align:center;color:var(--muted);padding:18px;font-size:13px;">No matches for "<b>${esc(q)}</b>" in this tab.</td>`;
          tb.appendChild(er);
        }
      });
    });

    // Update live match count badges on every Tab Pill
    document.querySelectorAll("#adminAllBar .admin-pill").forEach(btn => {
      const base = btn.dataset.label || btn.textContent;
      const cnt = tabCounts[btn.dataset.jump];
      if (q && typeof cnt === "number") {
        btn.innerHTML = `${base} <span class="pill-cnt${cnt ? " has-hit" : ""}">${cnt}</span>`;
      } else {
        btn.textContent = base;
      }
    });

    const activeMatches = tabCounts[activeAllTab] || 0;
    if (pill) {
      pill.classList.toggle("show", q.length > 0);
      pill.textContent = activeMatches === 1 ? "1 match" : `${activeMatches} matches`;
    }
  }

  function exportCustomersCSV() {
    const curMonth = isoDate(new Date()).slice(0, 7);
    const map = {};
    const touch = (phone, name, insta, dob) => {
      const p = cleanPhone(phone);
      const key = p || String(name || "").trim().toLowerCase();
      if (!key) return null;
      if (!map[key]) {
        map[key] = { Name: name || "Customer", Phone: p, InstaID: "", DOB: "", Coupons: 0, ActiveCoupons: 0, Reels: 0, Referrals: 0, Visits: 0, Points: 0 };
      }
      if (name && (!map[key].Name || map[key].Name === "Customer")) map[key].Name = name;
      if (insta && !map[key].InstaID) map[key].InstaID = insta;
      if (dob && !map[key].DOB) map[key].DOB = dob;
      return map[key];
    };
    state.coupons.forEach(c => {
      const r = touch(c.Phone, c.Name);
      if (r) { r.Coupons++; if (c.Status === "Active") r.ActiveCoupons++; }
    });
    state.videos.forEach(v => { const r = touch(v.Phone, v.Name, v.InstaID); if (r) r.Reels++; });
    state.referrals.forEach(rf => { const r = touch(rf.OwnerPhone, rf.OwnerName); if (r) r.Referrals++; });
    state.birthdays.forEach(b => touch(b.Phone, b.Name, b.InstaID, b.DOB));
    state.lucky.forEach(l => { const r = touch(l.Phone, l.Name, l.InstaID); if (r) r.Points += Number(l.Points || 0); });
    (state.loyaltyCards || []).filter(c => c.Month === curMonth).forEach(c => {
      const r = touch(c.Phone, c.Name);
      if (r) r.Visits = Math.max(r.Visits, Array.isArray(c.Stamps) ? c.Stamps.length : Number(c.Stamps || 0));
    });

    const rows = Object.values(map).sort((a, b) => a.Name.localeCompare(b.Name));
    // Styled Excel (.xls) workbook with explicit wide columns, borders & zero cut-off text!
    const colWidths = [55, 175, 125, 145, 105, 95, 95, 95, 85, 115, 85];
    const headers = [
      "Sr No",
      "Customer Name",
      "WhatsApp Phone",
      "Instagram ID",
      "Date of Birth",
      "Total Coupons",
      "Active Coupons",
      "Reels",
      "Referrals",
      "Loyalty (" + curMonth + ")",
      "Lucky Pts"
    ];
    const bodyRows = rows.map((r, i) => {
      const bg = i % 2 === 1 ? "#f8fafc" : "#ffffff";
      return `<tr style="background:${bg};">
        <td style="border:1px solid #cbd5e1;padding:6px;text-align:center;">${i + 1}</td>
        <td style="border:1px solid #cbd5e1;padding:6px;font-weight:bold;">${esc(r.Name)}</td>
        <td style="border:1px solid #cbd5e1;padding:6px;mso-number-format:'\\@';">${esc(r.Phone || "-")}</td>
        <td style="border:1px solid #cbd5e1;padding:6px;">${esc(r.InstaID || "-")}</td>
        <td style="border:1px solid #cbd5e1;padding:6px;mso-number-format:'\\@';">${esc(r.DOB || "-")}</td>
        <td style="border:1px solid #cbd5e1;padding:6px;text-align:center;">${r.Coupons}</td>
        <td style="border:1px solid #cbd5e1;padding:6px;text-align:center;">${r.ActiveCoupons}</td>
        <td style="border:1px solid #cbd5e1;padding:6px;text-align:center;">${r.Reels}</td>
        <td style="border:1px solid #cbd5e1;padding:6px;text-align:center;">${r.Referrals}</td>
        <td style="border:1px solid #cbd5e1;padding:6px;text-align:center;mso-number-format:'\\@';">${r.Visits}/5</td>
        <td style="border:1px solid #cbd5e1;padding:6px;text-align:center;font-weight:bold;">${r.Points}</td>
      </tr>`;
    }).join("");

    const xls = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
      <head><meta charset="utf-8"><style>table{border-collapse:collapse;font-family:Calibri,Arial,sans-serif;font-size:11pt;}</style></head>
      <body>
        <table>
          <colgroup>${colWidths.map(w => `<col width="${w}" style="width:${w}px;">`).join("")}</colgroup>
          <thead>
            <tr><th colspan="11" style="background:#1e1b4b;color:#ffffff;font-size:14pt;padding:10px;text-align:left;border:1px solid #0f172a;">SS Mobile Shop — Customers Report (${esc(curMonth)})</th></tr>
            <tr>${headers.map(h => `<th style="background:#0f172a;color:#ffffff;padding:8px 6px;border:1px solid #0f172a;font-weight:bold;text-align:left;white-space:nowrap;">${esc(h)}</th>`).join("")}</tr>
          </thead>
          <tbody>${bodyRows}</tbody>
        </table>
      </body></html>`;

    const blob = new Blob(["\uFEFF" + xls], { type: "application/vnd.ms-excel;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `SS-Mobile-Customers-${isoDate(new Date())}.xls`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    toast(`✅ Exported ${rows.length} customers (Excel Formatted)!`);
  }

  function getExportDataset(key) {
    const curMonth = isoDate(new Date()).slice(0, 7);
    if (key === "coupons") {
      return {
        title: "Coupons Report",
        filename: "SS-Mobile-Coupons",
        headers: ["#", "Code", "Name", "Phone", "Prize", "Expiry", "Status"],
        colWidths: [45, 105, 165, 120, 145, 105, 95],
        rows: state.coupons.map((c, i) => [i + 1, c.Code, c.Name, c.Phone, c.Prize, c.ExpiresAt, c.Status])
      };
    }
    if (key === "videos") {
      return {
        title: "Reels / Video Hub Report",
        filename: "SS-Mobile-Reels",
        headers: ["#", "Date", "Name", "Phone", "Model", "@InstaID", "Status"],
        colWidths: [45, 100, 160, 120, 145, 135, 110],
        rows: state.videos.map((v, i) => [i + 1, v.CreatedAt || "-", v.Name, v.Phone, v.Model, v.InstaID || "-", v.Status])
      };
    }
    if (key === "refs") {
      return {
        title: "Referrals Report",
        filename: "SS-Mobile-Referrals",
        headers: ["#", "Date", "Referrer", "Code", "Friend", "Friend Phone", "Status"],
        colWidths: [45, 100, 155, 100, 155, 120, 125],
        rows: state.referrals.map((r, i) => [i + 1, r.Date || "-", r.OwnerName, r.Code, r.FriendName, r.FriendPhone, r.Status])
      };
    }
    if (key === "bday") {
      return {
        title: "Birthdays Report",
        filename: "SS-Mobile-Birthdays",
        headers: ["#", "Name", "Phone", "Date of Birth", "@InstaID"],
        colWidths: [45, 175, 125, 115, 145],
        rows: state.birthdays.map((b, i) => [i + 1, b.Name, b.Phone, b.DOB || "-", b.InstaID || "-"])
      };
    }
    if (key === "loyalty") {
      return {
        title: `Loyalty Cards (${curMonth})`,
        filename: "SS-Mobile-Loyalty",
        headers: ["#", "Name", "Phone", "Month", "Visits", "Reward Claimed"],
        colWidths: [45, 175, 125, 95, 85, 115],
        rows: (state.loyaltyCards || []).map((c, i) => {
          const st = Array.isArray(c.Stamps) ? c.Stamps.length : Number(c.Stamps || 0);
          return [i + 1, c.Name, c.Phone, c.Month, `${st}/5`, c.RewardClaimed ? "Yes" : "No"];
        })
      };
    }
    if (key === "lucky") {
      return {
        title: "Lucky Draw Entries",
        filename: "SS-Mobile-Lucky-Draw",
        headers: ["#", "Name", "Phone", "@InstaID", "Reason", "Points", "Winner"],
        colWidths: [45, 165, 120, 135, 165, 75, 80],
        rows: state.lucky.map((l, i) => [i + 1, l.Name, l.Phone, l.InstaID || "-", l.Reason, l.Points, l.Winner || "No"])
      };
    }
    // Default: all customers master
    const rows = getAllCustomersList().sort((a, b) => a.Name.localeCompare(b.Name));
    return {
      title: `All Customers Master (${curMonth})`,
      filename: "SS-Mobile-Customers",
      headers: ["#", "Name", "Phone", "@InstaID", "DOB", "Coupons", "Reels", "Refs", "Loyalty", "Pts"],
      colWidths: [45, 175, 125, 140, 105, 80, 75, 70, 85, 70],
      rows: rows.map((r, i) => [i + 1, r.Name, r.Phone || "-", r.InstaID || "-", r.DOB || "-", r.Coupons, r.Reels, r.Referrals, `${r.Visits}/5`, r.Points])
    };
  }

  function runExport(key, format) {
    const ds = getExportDataset(key);
    const stamp = isoDate(new Date());
    if (format === "pdf") {
      const win = window.open("", "_blank");
      if (!win) return toast("⚠️ Popup blocked — allow popups for PDF!");
      const trs = ds.rows.map(r => `<tr>${r.map(c => `<td>${esc(String(c ?? "-"))}</td>`).join("")}</tr>`).join("");
      win.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>SS Mobile Shop — ${esc(ds.title)}</title>
        <style>
          *{box-sizing:border-box;font-family:'Segoe UI',Arial,sans-serif;}
          body{margin:0;padding:22px;color:#0f172a;background:#fff;}
          .hdr{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:2px solid #0f172a;padding-bottom:8px;margin-bottom:14px;}
          .hdr h1{margin:0;font-size:18px;} .hdr small{color:#475569;font-size:11px;}
          table{width:100%;border-collapse:collapse;font-size:11px;}
          th{background:#0f172a;color:#fff;text-align:left;padding:7px 8px;white-space:nowrap;}
          td{padding:6px 8px;border-bottom:1px solid #e2e8f0;white-space:nowrap;}
          tr:nth-child(even) td{background:#f8fafc;}
          .ft{margin-top:14px;font-size:10px;color:#64748b;text-align:center;}
          @media print{body{padding:10px;} @page{size:A4 landscape;margin:10mm;}}
        </style></head><body>
        <div class="hdr"><div><h1>SS Mobile Shop — ${esc(ds.title)}</h1><small>${esc(state.config.CITY || "Bharat Nagar, Nagpur")} • Total Records: ${ds.rows.length}</small></div><small>Date: ${stamp}</small></div>
        <table><thead><tr>${ds.headers.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${trs || `<tr><td colspan="${ds.headers.length}" style="text-align:center;padding:16px;color:#64748b;">No records.</td></tr>`}</tbody></table>
        <div class="ft">SS Mobile Shop Official Rewards • Admin Export</div>
        <script>window.onload=function(){setTimeout(function(){window.print();},250);};</script></body></html>`);
      win.document.close();
      toast(`🖨 Opened ${ds.title} (PDF)`);
      return;
    }
    const bodyRows = ds.rows.map((row, ri) =>
      `<tr style="background:${ri % 2 === 1 ? "#f8fafc" : "#ffffff"};">${row.map((c, ci) =>
        `<td style="border:1px solid #cbd5e1;padding:6px;${ci === 0 ? "text-align:center;" : ""}mso-number-format:'\\@';">${esc(String(c ?? "-"))}</td>`
      ).join("")}</tr>`
    ).join("");
    const xls = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
      <head><meta charset="utf-8"><style>table{border-collapse:collapse;font-family:Calibri,Arial,sans-serif;font-size:11pt;}</style></head>
      <body><table>
        <colgroup>${ds.colWidths.map(w => `<col width="${w}" style="width:${w}px;">`).join("")}</colgroup>
        <thead>
          <tr><th colspan="${ds.headers.length}" style="background:#1e1b4b;color:#fff;font-size:13pt;padding:10px;text-align:left;border:1px solid #0f172a;">SS Mobile Shop — ${esc(ds.title)} (${stamp})</th></tr>
          <tr>${ds.headers.map(h => `<th style="background:#0f172a;color:#fff;padding:8px 6px;border:1px solid #0f172a;font-weight:bold;text-align:left;white-space:nowrap;">${esc(h)}</th>`).join("")}</tr>
        </thead><tbody>${bodyRows}</tbody></table></body></html>`;
    const blob = new Blob(["\uFEFF" + xls], { type: "application/vnd.ms-excel;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${ds.filename}-${stamp}.xls`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    toast(`✅ Downloaded ${ds.title} (Excel)`);
  }

  let _exportFmt = "excel";
  let _exportMoreOpen = false;
  function openExportCenterModal(defaultFmt) {
    _exportFmt = defaultFmt === "pdf" ? "pdf" : "excel";
    let bd = document.getElementById("exportCenterBackdrop");
    if (!bd) {
      bd = document.createElement("div");
      bd.id = "exportCenterBackdrop";
      bd.className = "top5-backdrop";
      bd.innerHTML = `
        <div class="top5-modal" style="max-width:400px;padding:16px 16px 14px;border-radius:20px;">
          <div class="top5-head" style="margin-bottom:10px;">
            <h3 style="font-size:16px;font-weight:800;">⬇ Export Reports</h3>
            <button type="button" class="drawer-close" id="exportCenterClose" aria-label="Close" style="width:30px;height:30px;font-size:14px;">✕</button>
          </div>
          <div id="exportCenterBody"></div>
        </div>`;
      document.body.appendChild(bd);
      bd.addEventListener("click", e => { if (e.target === bd) bd.classList.remove("open"); });
      bd.querySelector("#exportCenterClose")?.addEventListener("click", () => bd.classList.remove("open"));
    }
    renderExportCenterBody();
    bd.classList.add("open");
    pushOverlayHistory("export");
  }

  function renderExportCenterBody() {
    const body = document.getElementById("exportCenterBody");
    if (!body) return;
    const moreItems = [
      { key: "coupons", label: "🎁 Coupons", cnt: state.coupons.length },
      { key: "videos", label: "📸 Reels / Videos", cnt: state.videos.length },
      { key: "refs", label: "🤝 Referrals", cnt: state.referrals.length },
      { key: "bday", label: "🎂 Birthdays", cnt: state.birthdays.length },
      { key: "loyalty", label: "💳 Loyalty Cards", cnt: (state.loyaltyCards || []).length },
      { key: "lucky", label: "🏆 Lucky Draw", cnt: state.lucky.length }
    ];
    body.innerHTML = `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:11px;">
        <button type="button" class="btn ${_exportFmt === "excel" ? "btn-primary" : "btn-ghost"} btn-sm" data-exp-fmt="excel" style="min-height:36px;">📊 Excel (.xls)</button>
        <button type="button" class="btn ${_exportFmt === "pdf" ? "btn-primary" : "btn-ghost"} btn-sm" data-exp-fmt="pdf" style="min-height:36px;">🖨 PDF (Print)</button>
      </div>
      <button type="button" class="btn btn-primary" data-exp-run="all" style="width:100%;min-height:40px;font-size:13px;justify-content:space-between;padding:0 14px;">
        <span>👥 All Customers (Master)</span>
        <span style="opacity:.85;font-size:11.5px;">${getAllCustomersList().length} rows</span>
      </button>
      <button type="button" class="dt-more-btn" id="expMoreToggle" style="margin-top:9px;padding:7px 10px;">
        ${_exportMoreOpen ? "Hide Section Reports ▴" : "More Options (Coupons, Reels, Referrals...) ▾"}
      </button>
      ${_exportMoreOpen ? `<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px;">
        ${moreItems.map(it => `
          <button type="button" class="btn btn-ghost btn-sm" data-exp-run="${it.key}" style="justify-content:space-between;padding:7px 10px;font-size:11.5px;">
            <span>${it.label}</span><b style="color:var(--accent);">${it.cnt}</b>
          </button>`).join("")}
      </div>` : ""}`;
    body.querySelectorAll("[data-exp-fmt]").forEach(btn => {
      btn.addEventListener("click", () => { _exportFmt = btn.dataset.expFmt; renderExportCenterBody(); });
    });
    body.querySelector("#expMoreToggle")?.addEventListener("click", () => {
      _exportMoreOpen = !_exportMoreOpen;
      renderExportCenterBody();
    });
    body.querySelectorAll("[data-exp-run]").forEach(btn => {
      btn.addEventListener("click", () => {
        runExport(btn.dataset.expRun, _exportFmt);
        document.getElementById("exportCenterBackdrop")?.classList.remove("open");
      });
    });
  }

  function exportCustomersPDF() {
    const curMonth = isoDate(new Date()).slice(0, 7);
    const rows = getAllCustomersList().sort((a, b) => a.Name.localeCompare(b.Name));
    const activeCoupons = state.coupons.filter(c => c.Status === "Active").length;
    const pendingReels = state.videos.filter(v => v.Status !== "Shared").length;
    const todayBdays = getTodayBirthdays().length;

    const trs = rows.map((r, i) => `
      <tr>
        <td>${i + 1}</td>
        <td><b>${esc(r.Name)}</b></td>
        <td>${esc(r.Phone || "-")}</td>
        <td>${esc(r.InstaID || "-")}</td>
        <td>${esc(r.DOB || "-")}</td>
        <td>${r.Coupons}</td>
        <td>${r.Reels}</td>
        <td>${r.Referrals}</td>
        <td>${r.Visits}/5</td>
        <td><b>${r.Points}</b></td>
      </tr>`).join("");

    const win = window.open("", "_blank");
    if (!win) return toast("⚠️ Popup blocked — allow popups for PDF export!");
    win.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>SS Mobile Shop — Customer Report</title>
      <style>
        *{box-sizing:border-box;font-family:'Segoe UI',Arial,sans-serif;}
        body{margin:0;padding:24px;color:#0f172a;background:#fff;}
        .hdr{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:2px solid #0f172a;padding-bottom:10px;margin-bottom:16px;}
        .hdr h1{margin:0;font-size:20px;letter-spacing:-0.3px;}
        .hdr small{color:#475569;font-size:11.5px;}
        .kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:16px;}
        .kpi{border:1px solid #cbd5e1;border-radius:10px;padding:10px 12px;background:#f8fafc;}
        .kpi strong{display:block;font-size:20px;color:#0f172a;}
        .kpi span{font-size:10.5px;color:#475569;font-weight:700;text-transform:uppercase;}
        table{width:100%;border-collapse:collapse;font-size:11px;}
        th{background:#0f172a;color:#fff;text-align:left;padding:7px 8px;font-weight:700;white-space:nowrap;}
        td{padding:6px 8px;border-bottom:1px solid #e2e8f0;white-space:nowrap;}
        tr:nth-child(even) td{background:#f8fafc;}
        .ft{margin-top:16px;font-size:10px;color:#64748b;text-align:center;}
        @media print{body{padding:12px;} @page{size:A4 landscape;margin:10mm;}}
      </style></head><body>
      <div class="hdr">
        <div><h1>SS Mobile Shop — Customer Report</h1><small>${esc(state.config.CITY || "Bharat Nagar, Nagpur")} • Month: ${esc(curMonth)}</small></div>
        <small>Generated: ${esc(isoDate(new Date()))}</small>
      </div>
      <div class="kpis">
        <div class="kpi"><strong>${rows.length}</strong><span>Total Customers</span></div>
        <div class="kpi"><strong>${activeCoupons}</strong><span>Active Coupons</span></div>
        <div class="kpi"><strong>${pendingReels}</strong><span>Pending Reels</span></div>
        <div class="kpi"><strong>${todayBdays}</strong><span>Birthdays Today</span></div>
      </div>
      <table>
        <thead><tr><th>#</th><th>Customer Name</th><th>Phone</th><th>@InstaID</th><th>DOB</th><th>Coupons</th><th>Reels</th><th>Refs</th><th>Loyalty</th><th>Pts</th></tr></thead>
        <tbody>${trs || `<tr><td colspan="10" style="text-align:center;padding:18px;color:#64748b;">No customer records yet.</td></tr>`}</tbody>
      </table>
      <div class="ft">SS Mobile Shop Official Rewards • Generated from Admin Console</div>
      <script>window.onload=function(){setTimeout(function(){window.print();},250);};</script>
      </body></html>`);
    win.document.close();
  }

  function c360Link(phone, name) {
    return `<button type="button" class="c360-name-btn" onclick="window.SS.openCustomer360('${escAttr(phone || "")}','${escAttr(name || "")}')">${esc(name || "—")}</button>`;
  }

  function openCustomer360Modal(phone, name) {
    const p = cleanPhone(phone);
    const nLow = String(name || "").trim().toLowerCase();
    const match = (recPhone, recName) => {
      if (p && cleanPhone(recPhone) === p) return true;
      if (!p && nLow && String(recName || "").trim().toLowerCase() === nLow) return true;
      return false;
    };

    const coupons = state.coupons.filter(c => match(c.Phone, c.Name));
    const videos = state.videos.filter(v => match(v.Phone, v.Name));
    const refs = state.referrals.filter(r => match(r.OwnerPhone, r.OwnerName) || match(r.FriendPhone, r.FriendName));
    const bday = state.birthdays.find(b => match(b.Phone, b.Name));
    const curMonth = isoDate(new Date()).slice(0, 7);
    const loy = (state.loyaltyCards || []).find(c => match(c.Phone, c.Name) && c.Month === curMonth);
    const pts = state.lucky.filter(l => match(l.Phone, l.Name)).reduce((s, l) => s + Number(l.Points || 0), 0);
    const insta = bday?.InstaID || videos.find(v => v.InstaID)?.InstaID || state.lucky.find(l => match(l.Phone, l.Name) && l.InstaID)?.InstaID || "";
    const dispName = name || coupons[0]?.Name || videos[0]?.Name || bday?.Name || loy?.Name || "Customer";
    const dispPhone = p || coupons[0]?.Phone || videos[0]?.Phone || bday?.Phone || "";

    let bd = document.getElementById("c360Backdrop");
    if (!bd) {
      bd = document.createElement("div");
      bd.id = "c360Backdrop";
      bd.className = "top5-backdrop";
      bd.innerHTML = `
        <div class="top5-modal" style="max-width:540px;max-height:86vh;overflow-y:auto;">
          <div class="top5-head">
            <h3>👤 Customer 360° Profile</h3>
            <button type="button" class="drawer-close" id="c360Close" aria-label="Close">✕</button>
          </div>
          <div id="c360Body"></div>
        </div>`;
      document.body.appendChild(bd);
      bd.addEventListener("click", e => { if (e.target === bd) bd.classList.remove("open"); });
      bd.querySelector("#c360Close")?.addEventListener("click", () => bd.classList.remove("open"));
    }

    const body = document.getElementById("c360Body");
    const waGreet = `Namaste ${dispName} ji! 🙏 SS Mobile Shop (Bharat Nagar, Nagpur) mein aapka swagat hai.`;
    const bdayMsg = bday ? `Happy Birthday ${dispName} ji! 🎂 SS Mobile Shop ki taraf se Special Birthday Gift!` : "";
    const stampCount = loy ? (Array.isArray(loy.Stamps) ? loy.Stamps.length : Number(loy.Stamps || 0)) : 0;
    const stampPct = Math.min(100, Math.round((stampCount / 5) * 100));

    body.innerHTML = `
      <div class="c360-hero">
        <div class="c360-avatar">${esc(dispName.charAt(0).toUpperCase())}</div>
        <div class="c360-meta">
          <strong>${esc(dispName)}</strong>
          <div><span>${esc(dispPhone || "No phone")}</span>${insta ? `<span class="badge b-pink">${esc(insta)}</span>` : ""}</div>
        </div>
        ${dispPhone ? `<a class="btn btn-wa btn-sm" href="${wa(dispPhone, waGreet)}" target="_blank" rel="noopener">WhatsApp</a>` : ""}
      </div>
      <div class="c360-stats">
        <div><b>${pts}</b><span>Points</span></div>
        <div><b>${coupons.length}</b><span>Coupons</span></div>
        <div><b>${videos.length}</b><span>Reels</span></div>
        <div><b>${refs.length}</b><span>Referrals</span></div>
        <div><b>${stampCount}/5</b><span>Visits</span></div>
      </div>

      <div class="c360-sec">🎁 Coupons (${coupons.length})</div>
      ${coupons.length ? coupons.map(c => {
        const used = c.Status === "Used";
        return `<div class="c360-item">
          <div><b>${esc(c.Code)}</b> • ${esc(c.Prize)}<div class="c360-sub">Exp: ${esc(c.ExpiresAt || "—")} • <span style="font-weight:700;color:${used ? "var(--muted)" : "var(--green)"};">${used ? "Used" : "Active"}</span></div></div>
          <div class="c360-acts">
            ${used
              ? `<span class="badge b-info">✓ Used</span><button type="button" class="btn btn-ghost btn-sm" onclick="window.SS.reactivateCoupon('${escAttr(c.Code)}');window.SS.openCustomer360('${escAttr(dispPhone)}','${escAttr(dispName)}');">Undo</button>`
              : `<button type="button" class="btn btn-primary btn-sm" onclick="window.SS.markCouponUsed('${escAttr(c.Code)}');window.SS.openCustomer360('${escAttr(dispPhone)}','${escAttr(dispName)}');">Mark Used</button>`}
          </div>
        </div>`;
      }).join("") : `<div class="c360-empty">No spin coupons yet.</div>`}

      <div class="c360-sec">📸 Reels / Insta Tags (${videos.length})</div>
      ${videos.length ? videos.map(v => {
        const done = v.Status === "Shared";
        const canUndo = v.Status !== "Pending Post";
        const lbl = v.Status === "Pending Post" ? "Mark Posted" : "Verify +2";
        return `<div class="c360-item">
          <div><b>${esc(v.Model)}</b> • <span class="badge b-pink">${esc(v.InstaID)}</span><div class="c360-sub">Status: <b>${esc(v.Status)}</b></div></div>
          <div class="c360-acts">
            ${canUndo ? `<button type="button" class="btn btn-ghost btn-sm" onclick="window.SS.undoVideo('${escAttr(v.ID)}');window.SS.openCustomer360('${escAttr(dispPhone)}','${escAttr(dispName)}');">Undo</button>` : ""}
            ${done ? `<span class="badge b-ok">✓ +2</span>` : `<button type="button" class="btn btn-primary btn-sm" onclick="window.SS.nextVideo('${escAttr(v.ID)}');window.SS.openCustomer360('${escAttr(dispPhone)}','${escAttr(dispName)}');">${lbl}</button>`}
          </div>
        </div>`;
      }).join("") : `<div class="c360-empty">No reels submitted yet.</div>`}

      <div class="c360-sec">🤝 Referrals (${refs.length})</div>
      ${refs.length ? refs.map(r => {
        const done = r.Status === "Redeemed";
        return `<div class="c360-item">
          <div><b>${esc(r.OwnerName)}</b> → ${esc(r.FriendName)}<div class="c360-sub">Code: <b>${esc(r.Code)}</b> • ${esc(r.FriendPhone)}</div></div>
          <div class="c360-acts">
            ${done
              ? `<span class="badge b-ok">✓ Done</span><button type="button" class="btn btn-ghost btn-sm" onclick="window.SS.undoReferral('${escAttr(r.ID)}');window.SS.openCustomer360('${escAttr(dispPhone)}','${escAttr(dispName)}');">Undo</button>`
              : `<button type="button" class="btn btn-primary btn-sm" onclick="window.SS.approveReferral('${escAttr(r.ID)}');window.SS.openCustomer360('${escAttr(dispPhone)}','${escAttr(dispName)}');">Approve +2</button>`}
          </div>
        </div>`;
      }).join("") : `<div class="c360-empty">No referrals yet.</div>`}

      <div class="c360-sec">🎂 Birthday &amp; 💳 Loyalty</div>
      <div class="c360-item">
        <div><b>Birthday:</b> ${bday ? esc(bday.DOB) : "Not saved"}</div>
        <div class="c360-acts">${bday && dispPhone ? `<a class="btn btn-wa btn-sm" href="${wa(dispPhone, bdayMsg)}" target="_blank" rel="noopener">Wish WA</a>` : `<span class="badge b-info">—</span>`}</div>
      </div>
      <div class="c360-item">
        <div style="flex:1;min-width:0;">
          <b>Loyalty (${curMonth}):</b> ${stampCount}/5 Visits${loy?.ClaimCode ? ` • <span class="badge b-ok">${esc(loy.ClaimCode)}</span>` : ""}
          <div style="height:5px;border-radius:999px;background:rgba(148,163,184,0.25);margin-top:5px;overflow:hidden;max-width:190px;"><div style="height:100%;width:${stampPct}%;background:linear-gradient(90deg,var(--accent),var(--accent-2));border-radius:999px;"></div></div>
        </div>
        <div class="c360-acts">
          ${dispPhone ? `<button type="button" class="btn btn-ghost btn-sm" onclick="window.SS.undoStamp('${escAttr(dispPhone)}');window.SS.openCustomer360('${escAttr(dispPhone)}','${escAttr(dispName)}');">-1</button>
          <button type="button" class="btn btn-primary btn-sm" onclick="window.SS.stampLoyalty('${escAttr(dispPhone)}');window.SS.openCustomer360('${escAttr(dispPhone)}','${escAttr(dispName)}');">+1</button>` : `<span class="badge b-info">—</span>`}
        </div>
      </div>`;

    bd.classList.add("open");
    pushOverlayHistory("c360");
  }

  function clearAdminSearch() {
    const input = document.getElementById("adminGlobalSearch");
    if (input) input.value = "";
    applyAdminSearch();
  }

  function injectAdminAllButton() {
    const adminHome = document.getElementById("adminHome");
    if (!adminHome || document.getElementById("adminPendingBtn")) return;
    const head = adminHome.querySelector(".section-label");
    if (!head) return;
    const wrap = document.createElement("div");
    wrap.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;align-items:center;";

    const pBtn = document.createElement("button");
    pBtn.type = "button";
    pBtn.id = "adminPendingBtn";
    pBtn.className = "btn btn-sm admin-queue-btn";
    pBtn.innerHTML = `<span class="aq-dot"></span><span>Action Queue</span><span class="aq-count">0</span>`;
    pBtn.addEventListener("click", openAdminPendingModal);

    wrap.appendChild(pBtn);
    head.appendChild(wrap);
    updatePendingBadge();
  }

  function getAdminPendingData() {
    const today = new Date();
    const curYear = String(today.getFullYear());
    const curMonth = isoDate(today).slice(0, 7);
    const tMD = isoDate(today).slice(5);

    const pendingBdays = state.birthdays.filter(b => b.DOB && String(b.DOB).slice(5) === tMD && String(b.WishedYear || "") !== curYear);
    const pendingRefs = state.referrals.filter(r => r.Status !== "Redeemed");
    const pendingVideos = state.videos.filter(v => v.Status !== "Shared");
    const pendingLoyalty = (state.loyaltyCards || []).filter(c => c.Month === curMonth && (c.Stamps || []).length >= 5 && !c.Claimed);
    const mw = (state.monthlyWinner && state.monthlyWinner.month === curMonth) ? state.monthlyWinner : null;
    const winnerPending = !mw
      ? { type: "pick", label: "Is mahine ka Monthly Lucky Winner abhi select nahi hua!" }
      : (cleanPhone(mw.Phone).length !== 10
          ? { type: "phone", label: `Winner "${mw.Name}" ka 10-digit WhatsApp number missing hai!` }
          : null);

    const total = pendingBdays.length + pendingRefs.length + pendingVideos.length + pendingLoyalty.length + (winnerPending ? 1 : 0);
    return { pendingBdays, pendingRefs, pendingVideos, pendingLoyalty, winnerPending, total };
  }

  function updatePendingBadge() {
    const btn = document.getElementById("adminPendingBtn");
    if (!btn) return;
    const { total } = getAdminPendingData();
    btn.classList.toggle("is-clear", total === 0);
    btn.innerHTML = total > 0
      ? `<span class="aq-dot"></span><span>Action Queue</span><span class="aq-count">${total}</span>`
      : `<span class="aq-dot"></span><span>All Clear</span><span class="aq-count">0</span>`;
  }

  function renderAdminPendingModal() {
    const body = document.getElementById("adminPendingBody");
    if (!body) return;
    const { pendingBdays, pendingRefs, pendingVideos, pendingLoyalty, winnerPending, total } = getAdminPendingData();
    if (total === 0) {
      body.innerHTML = `<div style="text-align:center;padding:24px 12px;">
        <div style="font-size:44px;margin-bottom:8px;">🎉</div>
        <h4 style="font-size:17px;margin-bottom:4px;">Sab Kaam Complete Hai!</h4>
        <p style="font-size:13px;color:var(--muted);">Aaj koi pending birthday, referral, reel, loyalty reward ya winner nahi bacha.</p>
      </div>`;
      return;
    }

    const secHead = (ico, title, cnt) => `<div class="pending-sec-head"><span>${ico} ${title}</span><span class="pending-sec-count">${cnt}</span></div>`;
    let html = "";

    if (winnerPending) {
      html += secHead("🏆", "Lucky Draw", 1);
      html += `<div class="pending-row p-lucky">
        <div class="pending-info">
          <div class="pending-title">Monthly Winner Pending</div>
          <div class="pending-sub">${esc(winnerPending.label)}</div>
        </div>
        <div class="pending-actions">
          <button type="button" class="btn btn-primary btn-sm" onclick="document.getElementById('adminPendingBackdrop')?.classList.remove('open');window.SS.openAdmin('lucky');">Pick Winner →</button>
        </div>
      </div>`;
    }

    if (pendingBdays.length) {
      html += secHead("🎂", "Birthdays Today", pendingBdays.length);
      html += pendingBdays.map(b => {
        const code = "BDAY-" + String(b.Name || "SS").slice(0, 3).toUpperCase() + "GIFT";
        const msg = `Happy Birthday ${b.Name} ji! 🎂 SS Mobile Shop ki taraf se aapko ek Special Birthday Gift (Code: ${code}) — agle 10 din mein dukaan pe aake claim karein!`;
        return `<div class="pending-row p-bday">
          <div class="pending-info">
            <div class="pending-title">${esc(b.Name)}</div>
            <div class="pending-sub">${esc(b.Phone)} • Code: <b>${code}</b></div>
          </div>
          <div class="pending-actions dual">
            <a class="btn btn-wa btn-sm" href="${wa(b.Phone, msg)}" target="_blank" rel="noopener">Wish WA</a>
            <button type="button" class="btn btn-ghost btn-sm" onclick="window.SS.markBdayWished('${esc(b.ID)}')">Done ✓</button>
          </div>
        </div>`;
      }).join("");
    }

    if (pendingRefs.length) {
      html += secHead("🤝", "Pending Referrals", pendingRefs.length);
      html += pendingRefs.map(r => `<div class="pending-row p-ref">
        <div class="pending-info">
          <div class="pending-title">${esc(r.OwnerName)} → ${esc(r.FriendName)}</div>
          <div class="pending-sub">Code: <b>${esc(r.Code)}</b> • ${esc(r.FriendPhone)}</div>
        </div>
        <div class="pending-actions">
          <button type="button" class="btn btn-primary btn-sm" onclick="window.SS.approveReferral('${esc(r.ID)}')">Approve (+2 Pts)</button>
        </div>
      </div>`).join("");
    }

    if (pendingVideos.length) {
      html += secHead("📸", "Reels / Insta Tags", pendingVideos.length);
      html += pendingVideos.map(v => {
        const btnLabel = v.Status === "Pending Post" ? "Mark Posted" : "Verify (+2 Pts)";
        return `<div class="pending-row p-video">
          <div class="pending-info">
            <div class="pending-title">${esc(v.Name)} <span class="badge b-pink">${esc(v.InstaID)}</span></div>
            <div class="pending-sub">${esc(v.Model)} • ${esc(v.Status)}</div>
          </div>
          <div class="pending-actions">
            <button type="button" class="btn btn-primary btn-sm" onclick="window.SS.nextVideo('${esc(v.ID)}')">${btnLabel}</button>
          </div>
        </div>`;
      }).join("");
    }

    if (pendingLoyalty.length) {
      html += secHead("💳", "Loyalty Rewards (5/5)", pendingLoyalty.length);
      html += pendingLoyalty.map(c => `<div class="pending-row p-loyalty">
        <div class="pending-info">
          <div class="pending-title">${esc(c.Name)}</div>
          <div class="pending-sub">${esc(c.Phone)} • Code: <b>${esc(c.ClaimCode || "VIP")}</b></div>
        </div>
        <div class="pending-actions">
          <button type="button" class="btn btn-primary btn-sm" onclick="window.SS.claimLoyalty('${esc(c.Phone)}')">Mark Claimed</button>
        </div>
      </div>`).join("");
    }

    body.innerHTML = html;
  }

  function getAllCustomersList() {
    const map = {};
    const curMonth = isoDate(new Date()).slice(0, 7);
    const touch = (phone, name, insta, dob) => {
      const p = cleanPhone(phone);
      const key = p || String(name || "").trim().toLowerCase();
      if (!key) return null;
      if (!map[key]) map[key] = { Name: name || "Customer", Phone: p, InstaID: "", DOB: "", Coupons: 0, Reels: 0, Referrals: 0, Visits: 0, Points: 0 };
      if (name && (!map[key].Name || map[key].Name === "Customer")) map[key].Name = name;
      if (insta && !map[key].InstaID) map[key].InstaID = insta;
      if (dob && !map[key].DOB) map[key].DOB = dob;
      return map[key];
    };
    state.coupons.forEach(c => { const r = touch(c.Phone, c.Name); if (r) r.Coupons++; });
    state.videos.forEach(v => { const r = touch(v.Phone, v.Name, v.InstaID); if (r) r.Reels++; });
    state.referrals.forEach(rf => { const r = touch(rf.OwnerPhone, rf.OwnerName); if (r) r.Referrals++; });
    state.birthdays.forEach(b => touch(b.Phone, b.Name, b.InstaID, b.DOB));
    (state.loyaltyCards || []).filter(c => c.Month === curMonth).forEach(c => {
      const r = touch(c.Phone, c.Name);
      if (r) r.Visits = Math.max(r.Visits, (c.Stamps || []).length);
    });
    state.lucky.forEach(l => { const r = touch(l.Phone, l.Name, l.InstaID); if (r) r.Points += Number(l.Points || 0); });
    return Object.values(map).sort((a, b) => (b.Points - a.Points) || (b.Coupons - a.Coupons) || a.Name.localeCompare(b.Name));
  }

  function openAllCustomersModal() {
    let bd = document.getElementById("allCustBackdrop");
    if (!bd) {
      bd = document.createElement("div");
      bd.id = "allCustBackdrop";
      bd.className = "top5-backdrop";
      bd.innerHTML = `
        <div class="top5-modal" style="max-width:720px;max-height:88vh;display:flex;flex-direction:column;">
          <div class="top5-head">
            <h3>👥 All Customers <span id="allCustCount" class="badge b-info" style="margin-left:6px;">0</span></h3>
            <button type="button" class="drawer-close" id="allCustClose" aria-label="Close">✕</button>
          </div>
          <div style="display:flex;gap:8px;align-items:center;margin-bottom:10px;">
            <input id="allCustSearch" type="text" inputmode="search" placeholder="Search name, phone, @insta..." style="flex:1;min-width:0;padding:8px 12px;border-radius:10px;border:1.5px solid var(--border);background:var(--input-bg);color:var(--text);font:inherit;font-size:12.5px;outline:none;">
            <button type="button" class="btn btn-ghost btn-sm" style="height:34px;min-height:34px;white-space:nowrap;" onclick="window.SS.exportCSV()">⬇ CSV</button>
          </div>
          <div class="card table-wrap" style="overflow:auto;flex:1;">
            <table>
              <thead><tr><th>Customer</th><th>Phone</th><th>@Insta</th><th>Pts</th><th>Coup</th><th>Reels</th><th>Ref</th><th>Visits</th><th>WA</th></tr></thead>
              <tbody id="tbAllCustomers"></tbody>
            </table>
          </div>
        </div>`;
      document.body.appendChild(bd);
      bd.addEventListener("click", e => { if (e.target === bd) bd.classList.remove("open"); });
      bd.querySelector("#allCustClose")?.addEventListener("click", () => bd.classList.remove("open"));
      let allCustTimer;
      bd.querySelector("#allCustSearch")?.addEventListener("input", () => {
        clearTimeout(allCustTimer);
        allCustTimer = setTimeout(renderAllCustomersTable, 110);
      });
    }
    const s = document.getElementById("allCustSearch");
    if (s) s.value = "";
    renderAllCustomersTable();
    bd.classList.add("open");
  }

  function renderAllCustomersTable() {
    const q = String(document.getElementById("allCustSearch")?.value || "").trim().toLowerCase();
    const list = getAllCustomersList().filter(c => !q || `${c.Name} ${c.Phone} ${c.InstaID}`.toLowerCase().includes(q));
    const cnt = document.getElementById("allCustCount");
    if (cnt) cnt.textContent = list.length;
    const tb = document.getElementById("tbAllCustomers");
    if (!tb) return;
    tb.innerHTML = list.length ? list.map(c => `
      <tr>
        <td>${c360Link(c.Phone, c.Name)}</td>
        <td>${esc(c.Phone || "—")}</td>
        <td>${c.InstaID ? `<span class="badge b-pink">${esc(c.InstaID)}</span>` : "—"}</td>
        <td><b>${c.Points}</b></td>
        <td>${c.Coupons}</td>
        <td>${c.Reels}</td>
        <td>${c.Referrals}</td>
        <td>${c.Visits}/5</td>
        <td>${c.Phone ? `<a class="btn btn-wa btn-sm" style="min-width:44px;height:24px;min-height:24px;padding:0 7px;font-size:10.5px;" href="${wa(c.Phone, `Namaste ${c.Name} ji! 🙏 SS Mobile Shop (Bharat Nagar, Nagpur) mein aapka swagat hai.`)}" target="_blank" rel="noopener">WA</a>` : "—"}</td>
      </tr>`).join("") : `<tr><td colspan="9" style="text-align:center;color:var(--muted);padding:16px;">No matching customers.</td></tr>`;
  }

  function openMonthlySummaryModal() {
    const curMonth = isoDate(new Date()).slice(0, 7);
    const monthLabel = formatMonth(curMonth);

    const totalCoupons = state.coupons.length;
    const usedCoupons = state.coupons.filter(c => c.Status === "Used").length;
    const activeCoupons = totalCoupons - usedCoupons;
    const couponPct = totalCoupons ? Math.round((usedCoupons / totalCoupons) * 100) : 0;

    const totalReels = state.videos.length;
    const sharedReels = state.videos.filter(v => v.Status === "Shared").length;
    const postedReels = state.videos.filter(v => v.Status === "Posted").length;
    const reelPct = totalReels ? Math.round((sharedReels / totalReels) * 100) : 0;

    const totalRefs = state.referrals.length;
    const doneRefs = state.referrals.filter(r => r.Status === "Redeemed").length;
    const refPct = totalRefs ? Math.round((doneRefs / totalRefs) * 100) : 0;

    const loyCards = (state.loyaltyCards || []).filter(c => c.Month === curMonth);
    const loyUnlocked = loyCards.filter(c => (Array.isArray(c.Stamps) ? c.Stamps.length : Number(c.Stamps || 0)) >= 5).length;
    const loyPct = loyCards.length ? Math.round((loyUnlocked / loyCards.length) * 100) : 0;

    const mw = (state.monthlyWinner && state.monthlyWinner.month === curMonth) ? state.monthlyWinner : null;
    const waText = [
      `📊 *SS Mobile Shop — ${monthLabel} Report*`,
      `🎁 Coupons Claimed: ${usedCoupons}/${totalCoupons} (${couponPct}%)`,
      `📸 Reels Verified: ${sharedReels}/${totalReels} (${reelPct}%)`,
      `🤝 Referrals Approved: ${doneRefs}/${totalRefs} (${refPct}%)`,
      `💳 Loyalty Completed (5/5): ${loyUnlocked}/${loyCards.length}`,
      `🎂 Birthdays Saved: ${state.birthdays.length}`,
      `📱 QR Scans: ${Number(state.qrScanCount || 0)}`,
      `🏆 Winner: ${mw ? mw.Name : "Pending Draw"}`
    ].join("\n");

    let bd = document.getElementById("monthlySumBackdrop");
    if (!bd) {
      bd = document.createElement("div");
      bd.id = "monthlySumBackdrop";
      bd.className = "top5-backdrop";
      bd.innerHTML = `
        <div class="top5-modal" style="max-width:460px;max-height:86vh;overflow-y:auto;">
          <div class="top5-head">
            <h3>📊 Monthly Summary</h3>
            <button type="button" class="drawer-close" id="monthlySumClose" aria-label="Close">✕</button>
          </div>
          <div id="monthlySumBody"></div>
        </div>`;
      document.body.appendChild(bd);
      bd.addEventListener("click", e => { if (e.target === bd) bd.classList.remove("open"); });
      bd.querySelector("#monthlySumClose")?.addEventListener("click", () => bd.classList.remove("open"));
    }

    const kpiCard = (ico, title, main, sub, pct, color) => `
      <div style="padding:12px;border-radius:14px;background:var(--bg-2);border:1px solid var(--border);">
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;font-weight:800;color:var(--muted);text-transform:uppercase;letter-spacing:0.4px;">
          <span>${ico} ${title}</span>
          <span style="color:${color};">${pct}%</span>
        </div>
        <div style="font-size:24px;font-weight:900;margin:4px 0 2px;line-height:1.1;">${main}</div>
        <div style="font-size:11px;color:var(--muted);margin-bottom:7px;">${sub}</div>
        <div style="height:5px;border-radius:999px;background:rgba(148,163,184,0.22);overflow:hidden;">
          <div style="height:100%;width:${pct}%;background:${color};border-radius:999px;transition:width 0.4s ease;"></div>
        </div>
      </div>`;

    const body = document.getElementById("monthlySumBody");
    if (body) {
      body.innerHTML = `
        <div style="display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;background:rgba(124,58,237,0.1);color:var(--accent);font-size:11px;font-weight:800;margin-bottom:12px;">
          📅 ${esc(monthLabel)}
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px;">
          ${kpiCard("🎁", "Coupons", `${usedCoupons}/${totalCoupons}`, `${usedCoupons} claimed • ${activeCoupons} active`, couponPct, "#8b5cf6")}
          ${kpiCard("📸", "Reels", `${sharedReels}/${totalReels}`, `${sharedReels} verified • ${postedReels} awaiting`, reelPct, "#f97316")}
          ${kpiCard("🤝", "Referrals", `${doneRefs}/${totalRefs}`, `${doneRefs} approved • ${totalRefs - doneRefs} pending`, refPct, "#0ea5e9")}
          ${kpiCard("💳", "Loyalty 5/5", `${loyUnlocked}/${loyCards.length}`, `${loyUnlocked} completed • ${loyCards.length} total`, loyPct, "#10b981")}
        </div>
        <div style="border-top:1px solid var(--border);padding-top:12px;margin-bottom:14px;display:flex;flex-direction:column;gap:6px;font-size:12.5px;">
          <div style="display:flex;justify-content:space-between;"><span style="color:var(--muted);">🎂 Birthdays Saved</span><b>${state.birthdays.length}</b></div>
          <div style="display:flex;justify-content:space-between;"><span style="color:var(--muted);">📱 QR Scans</span><b>${Number(state.qrScanCount || 0)}</b></div>
          <div style="display:flex;justify-content:space-between;"><span style="color:var(--muted);">🏆 Monthly Winner</span><b>${mw ? esc(mw.Name) : "Pending"}</b></div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <button type="button" class="btn btn-ghost btn-sm" style="width:100%;height:36px;" onclick="window.SS.copy('${escAttr(waText)}')">📋 Copy Report</button>
          <a class="btn btn-wa btn-sm" style="width:100%;height:36px;" href="${wa("", waText)}" target="_blank" rel="noopener">Share on WA</a>
        </div>`;
    }
    bd.classList.add("open");
  }

  function openModifyDataModal() {
    let bd = document.getElementById("modifyDataBackdrop");
    if (!bd) {
      bd = document.createElement("div");
      bd.id = "modifyDataBackdrop";
      bd.className = "top5-backdrop";
      bd.innerHTML = `
        <div class="top5-modal" style="max-width:540px;max-height:86vh;overflow-y:auto;">
          <div class="top5-head">
            <h3>✏️ Modify / Undo Data</h3>
            <button type="button" class="drawer-close" id="modifyDataClose" aria-label="Close">✕</button>
          </div>
          <div id="modifyDataBody"></div>
        </div>`;
      document.body.appendChild(bd);
      bd.addEventListener("click", e => { if (e.target === bd) bd.classList.remove("open"); });
      bd.querySelector("#modifyDataClose")?.addEventListener("click", () => bd.classList.remove("open"));
    }
    renderModifyDataModal();
    bd.classList.add("open");
  }

  function renderModifyDataModal() {
    const body = document.getElementById("modifyDataBody");
    if (!body) return;
    const curMonth = isoDate(new Date()).slice(0, 7);
    const loyList = (state.loyaltyCards || []).filter(c => c.Month === curMonth);

    const row = (title, sub, btns, color) => `
      <div class="pending-row" style="--p-color:${color};">
        <div class="pending-info">
          <div class="pending-title" style="font-size:13px;">${title}</div>
          <div class="pending-sub">${sub}</div>
        </div>
        <div class="pending-actions dual">${btns}</div>
      </div>`;

    const sec = (t, c) => `<div class="pending-sec-head"><span>${t}</span><span class="pending-sec-count">${c}</span></div>`;

    let html = sec("💳 Loyalty Stamps (Undo Extra Stamp)", loyList.length);
    html += loyList.length ? loyList.map(c => row(
      esc(c.Name),
      `${esc(c.Phone)} • <b>${(c.Stamps || []).length}/5 Visits</b>`,
      `<button type="button" class="btn btn-ghost btn-sm" onclick="window.SS.undoStamp('${escAttr(c.Phone)}')">-1 Stamp</button>
       <button type="button" class="btn btn-ghost btn-sm" onclick="window.SS.deleteRecord('loyalty','${escAttr(c.Phone)}')">🗑</button>`,
      "#10b981"
    )).join("") : `<div class="c360-empty">No loyalty cards this month.</div>`;

    const usedCoupons = state.coupons.filter(c => c.Status === "Used").slice(0, 12);
    html += sec("🎁 Used Coupons (Re-activate / Delete)", usedCoupons.length);
    html += usedCoupons.length ? usedCoupons.map(c => row(
      `${esc(c.Code)} • ${esc(c.Name)}`,
      `${esc(c.Prize)} • ${esc(c.Phone)}`,
      `<button type="button" class="btn btn-ghost btn-sm" onclick="window.SS.reactivateCoupon('${escAttr(c.Code)}')">Restore</button>
       <button type="button" class="btn btn-ghost btn-sm" onclick="window.SS.deleteRecord('coupon','${escAttr(c.Code)}')">🗑</button>`,
      "#8b5cf6"
    )).join("") : `<div class="c360-empty">No used coupons to restore.</div>`;

    html += sec("🤝 Referrals (Delete Wrong Entry)", state.referrals.length);
    html += state.referrals.length ? state.referrals.map(r => row(
      `${esc(r.OwnerName)} → ${esc(r.FriendName)}`,
      `Code: ${esc(r.Code)} • ${esc(r.Status)}`,
      `<button type="button" class="btn btn-ghost btn-sm" onclick="window.SS.deleteRecord('ref','${escAttr(r.ID)}')">🗑 Delete</button>`,
      "#0ea5e9"
    )).join("") : `<div class="c360-empty">No referrals.</div>`;

    html += sec("📸 Reels / Insta Tags", state.videos.length);
    html += state.videos.length ? state.videos.map(v => row(
      `${esc(v.Name)} <span class="badge b-pink">${esc(v.InstaID)}</span>`,
      `${esc(v.Model)} • ${esc(v.Status)}`,
      `<button type="button" class="btn btn-ghost btn-sm" onclick="window.SS.deleteRecord('video','${escAttr(v.ID)}')">🗑 Delete</button>`,
      "#f97316"
    )).join("") : `<div class="c360-empty">No reels.</div>`;

    html += sec("🎂 Birthdays", state.birthdays.length);
    html += state.birthdays.length ? state.birthdays.map(b => row(
      esc(b.Name),
      `${esc(b.Phone)} • DOB: ${esc(b.DOB || "—")}`,
      `<button type="button" class="btn btn-ghost btn-sm" onclick="window.SS.deleteRecord('bday','${escAttr(b.ID)}')">🗑 Delete</button>`,
      "#ec4899"
    )).join("") : `<div class="c360-empty">No birthdays saved.</div>`;

    body.innerHTML = html;
  }

  function openAdminPendingModal() {
    let bd = document.getElementById("adminPendingBackdrop");
    if (!bd) {
      bd = document.createElement("div");
      bd.id = "adminPendingBackdrop";
      bd.className = "top5-backdrop";
      bd.innerHTML = `
        <div class="top5-modal" style="max-width:540px;max-height:84vh;overflow-y:auto;">
          <div class="top5-head">
            <h3>⏳ Admin Pending Tasks</h3>
            <button type="button" class="drawer-close" id="adminPendingClose" aria-label="Close">✕</button>
          </div>
          <div id="adminPendingBody"></div>
        </div>`;
      document.body.appendChild(bd);
      bd.addEventListener("click", e => { if (e.target === bd) bd.classList.remove("open"); });
      bd.querySelector("#adminPendingClose")?.addEventListener("click", () => bd.classList.remove("open"));
    }
    renderAdminPendingModal();
    bd.classList.add("open");
  }

  // =================================================================
  // INIT
  // =================================================================

  function getTop3Grouped() {
    if (Array.isArray(state.manualTop3) && state.manualTop3.length > 0) {
      return state.manualTop3.slice(0, 3);
    }
    const map = {};
    state.lucky.forEach(l => {
      const key = cleanPhone(l.Phone) || (l.InstaID || l.Name || "").toLowerCase();
      if (!key) return;
      if (!map[key]) {
        map[key] = { Name: l.Name, Phone: l.Phone, InstaID: l.InstaID || "", Points: 0, Reasons: [] };
      }
      map[key].Points += Number(l.Points || 0);
      if (l.InstaID && !map[key].InstaID) map[key].InstaID = l.InstaID;
      if (l.Reason && !map[key].Reasons.includes(l.Reason)) map[key].Reasons.push(l.Reason);
    });
    return Object.values(map).sort((a, b) => b.Points - a.Points).slice(0, 3);
  }

  function refreshTop5Button() {
    const row = document.querySelector(".avatar-row");
    if (!row) return;
    const top3 = getTop3Grouped();
    const initials = (top3.length ? top3 : [{ Name: "R" }, { Name: "S" }, { Name: "A" }])
      .map(x => `<span>${esc((x.Name || "S").charAt(0).toUpperCase())}</span>`).join("") + `<span class="av-more">TOP 3</span>`;

    row.innerHTML = `
      <div class="avatars">${initials}</div>
      <div class="top5-label">
        <div class="top5-title-line">
          <strong>Top 3 Buyers</strong>
          <span class="top5-rating">★ 4.8</span>
        </div>
        <small>Bharat Nagar, Nagpur • <a href="${esc(state.config.INSTAGRAM_URL)}" target="_blank" rel="noopener" onclick="event.stopPropagation()" style="color:var(--accent);text-decoration:none;font-weight:800;">@${esc(state.config.INSTAGRAM_HANDLE)} ↗</a></small>
      </div>
      <span class="top5-arrow" aria-hidden="true">›</span>`;
  }

  function setupTop5Button() {
    const row = document.querySelector(".avatar-row");
    if (!row || row.dataset.top5Ready === "1") return;
    row.dataset.top5Ready = "1";
    row.setAttribute("role", "button");
    row.setAttribute("tabindex", "0");

    refreshTop5Button();
    row.addEventListener("click", openTop5Modal);
    row.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") openTop5Modal(); });

    if (!document.getElementById("top5Backdrop")) {
      const bd = document.createElement("div");
      bd.id = "top5Backdrop";
      bd.className = "top5-backdrop";
      bd.innerHTML = `
        <div class="top5-modal">
          <div class="top5-head">
            <h3>🏆 Top 3 Champions</h3>
            <button type="button" class="drawer-close" id="top5Close" aria-label="Close">✕</button>
          </div>
          <div id="top5List"></div>
          <button type="button" class="btn btn-primary" style="width:100%;margin-top:12px;" id="top5GoLucky">Open Full Lucky Draw →</button>
        </div>`;
      document.body.appendChild(bd);
      bd.addEventListener("click", e => { if (e.target === bd) bd.classList.remove("open"); });
      bd.querySelector("#top5Close")?.addEventListener("click", () => bd.classList.remove("open"));
      bd.querySelector("#top5GoLucky")?.addEventListener("click", () => {
        bd.classList.remove("open");
        setMode("customer");
        openCust("lucky");
      });
    }
  }

  function openTop5Modal() {
    const list = document.getElementById("top5List");
    const bd = document.getElementById("top5Backdrop");
    if (!list || !bd) return;
    const medals = ["🥇", "🥈", "🥉"];
    const tierCls = ["tier-1", "tier-2", "tier-3"];
    const tierName = ["GOLD #1", "SILVER #2", "BRONZE #3"];
    const top3 = getTop3Grouped();
    list.innerHTML = top3.map((u, i) => `
      <div class="top3-card ${tierCls[i] || ''}">
        <div class="top3-avatar">
          ${esc((u.Name || "S").charAt(0).toUpperCase())}
          <span class="top3-medal">${medals[i]}</span>
        </div>
        <div class="top3-info">
          <div class="top3-tier">${tierName[i]}</div>
          <strong>${esc(u.Name)}</strong>
          <small>${esc(u.InstaID || u.Phone)}</small>
        </div>
        <div class="top3-score"><b>${u.Points}</b><span>PTS</span></div>
      </div>`).join("");
    bd.classList.add("open");
  }

  function setupHowItWorks() {
    const actions = document.querySelector(".hero-actions");
    if (actions && !document.getElementById("howItWorksBtn")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = "howItWorksBtn";
      btn.className = "btn btn-ghost";
      btn.innerHTML = "ℹ️ How It Works";
      btn.addEventListener("click", () => document.getElementById("hiwBackdrop")?.classList.add("open"));
      actions.appendChild(btn);
    }

    if (!document.getElementById("hiwBackdrop")) {
      const bd = document.createElement("div");
      bd.id = "hiwBackdrop";
      bd.className = "top5-backdrop";
      bd.innerHTML = `
        <div class="top5-modal hiw-modal" style="max-width:410px;max-height:84vh;overflow-y:auto;padding:15px 15px 13px;border-radius:20px;">
          <div class="top5-head" style="margin-bottom:10px;">
            <h3 style="font-size:16px;font-weight:800;">ℹ️ How It Works</h3>
            <button type="button" class="drawer-close" id="hiwClose" aria-label="Close" style="width:30px;height:30px;font-size:14px;">✕</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:7px;font-size:12px;line-height:1.45;">
            <div class="card" style="padding:10px 12px;border-radius:13px;">
              <b style="font-size:12.5px;">⭐ Points Kya Hote Hain?</b>
              <p style="color:var(--muted);margin:2px 0 0;">Jitne zyada points, utna zyada Top 3 mein aane aur Monthly Winner banne ka chance.</p>
            </div>
            <div class="card" style="padding:10px 12px;border-radius:13px;">
              <b style="font-size:12.5px;">📈 Points Kaise Milte Hain?</b>
              <ul style="margin:4px 0 0 16px;color:var(--muted);line-height:1.5;padding:0;">
                <li>💳 <b>Store Visit:</b> +1 Stamp (5 = VIP Gift)</li>
                <li>🤝 <b>Friend Referral:</b> +2 Pts (dost ko laao)</li>
                <li>📸 <b>Insta Reel / Story:</b> +2 Pts <i>(Admin verify ke baad)</i></li>
              </ul>
            </div>
            <div class="card" style="padding:10px 12px;border-radius:13px;">
              <b style="font-size:12.5px;">🏆 Top 3 &amp; Monthly Winner</b>
              <p style="color:var(--muted);margin:2px 0 0;">Top 3 mein se mahine mein <b>1 Winner</b> chuna jata hai. Admin <b>4-digit Secret Code</b> WhatsApp karega — Hero card pe daal ke Golden Scratch Card unlock karo.</p>
            </div>
            <div class="card" style="padding:10px 12px;border-radius:13px;">
              <b style="font-size:12.5px;">🎡 Spin &amp; Birthday Gifts</b>
              <ul style="margin:4px 0 0 16px;color:var(--muted);line-height:1.5;padding:0;">
                <li>Naam + 10-digit Number daalo &amp; Spin karo (<b>up to ₹50 Off</b> &amp; free gifts — 7 din valid).</li>
                <li>🎂 Birthday save karo aur <b>Special Gift</b> code pao.</li>
              </ul>
            </div>
          </div>
          <button type="button" class="btn btn-primary" style="width:100%;margin-top:11px;min-height:38px;padding:8px 14px;font-size:13px;border-radius:11px;" id="hiwOk">Samajh Aa Gaya ✓</button>
        </div>`;
      document.body.appendChild(bd);
      bd.addEventListener("click", e => { if (e.target === bd) bd.classList.remove("open"); });
      bd.querySelector("#hiwClose")?.addEventListener("click", () => bd.classList.remove("open"));
      bd.querySelector("#hiwOk")?.addEventListener("click", () => bd.classList.remove("open"));
    }
  }

  async function init() {
    if (isGAS) {
      try {
        const remote = await callGAS("getInitialData", {});
        if (remote) state = Object.assign(state, remote);
      } catch (e) {}
    }
    setupAppMenu();
    injectAdminAllButton();
    try {
      // Seed a root guard entry so mobile Back never exits the site from a sub-panel, modal, or drawer!
      window.history.replaceState({ ssGuard: "root" }, "", window.location.href);
      window.history.pushState({ ssGuard: "app", ssMode: currentMode, ssSection: currentSection }, "", window.location.href);
    } catch (e) {}
    setupTop5Button();
    setupHowItWorks();
    bindForms();
    setupQR();
    drawWheel();
    renderAll();

    // Live cross-tab sync: when Admin approves in another tab, Customer tab unlocks immediately!
    window.addEventListener("storage", e => {
      if (e.key === STORE_KEY && e.newValue) {
        try {
          state = JSON.parse(e.newValue);
          renderAll();
        } catch (err) {}
      }
    });

    // Lock Admin logout helper exposed on window.SS
    if (window.SS) {
      window.SS.lockAdmin = () => {
        try { localStorage.removeItem(ADMIN_AUTH_KEY); } catch (err) {}
        setMode("customer", true);
        toast("🔒 Admin Panel Locked");
      };
    }

    document.querySelectorAll("[data-mode-btn]").forEach(b => b.addEventListener("click", () => setMode(b.dataset.modeBtn)));

    const qs = new URLSearchParams(window.location.search);
    if (qs.get("qr") === "1") {
      setMode("customer", true);
      openCust("qr", true);
    } else {
      const savedNav = loadNav();
      if (savedNav.mode === "admin" && isAdminAuthed()) {
        setMode("admin", true);
        openAdmin(savedNav.section || "home", true);
      } else {
        setMode("customer", true);
        openCust(savedNav.mode === "customer" ? (savedNav.section || "home") : "home", true);
      }
    }
  }

  // =================================================================
  // RENDER ALL TABLES & STATS
  // =================================================================

  function renderAll() {
    setTxt("stQr", getAllCustomersList().length);
    setTxt("stCoupons", state.coupons.filter(c => c.Status === "Active").length);
    setTxt("stRefs", state.referrals.length);
    setTxt("stReels", state.videos.filter(v => v.Status !== "Shared").length);
    setTxt("stLucky", state.lucky.length);
    const todayBdays = getTodayBirthdays();
    setTxt("stBday", todayBdays.length);

    // 1. Coupons table (Admin — clickable Customer 360° + 1-click Mark Used!)
    fill("tbCoupons", state.coupons.map(c => {
      const used = c.Status === "Used";
      return `<tr>
        <td><span class="badge b-hot">${esc(c.Code)}</span></td>
        <td>${c360Link(c.Phone, c.Name)}</td>
        <td>${esc(c.Phone)}</td>
        <td>${esc(c.Prize)}</td>
        <td>${esc(c.ExpiresAt)}</td>
        <td>${used ? '<span class="badge b-info">✓ Used</span>' : `<button type="button" class="btn btn-ghost btn-sm" onclick="window.SS.markCouponUsed('${escAttr(c.Code)}')">Mark Used</button>`}</td>
      </tr>`;
    }).join(""));

    // 2. QR Scan Counter (Admin — Stripe/Linear analytics card!)
    const qrPanelBody = document.querySelector('[data-a-panel="qr"] .card');
    if (qrPanelBody) {
      const totalScans = Number(state.qrScanCount || 0);
      qrPanelBody.innerHTML = `
        <div style="text-align:center;padding:22px 14px;">
          <div style="display:inline-flex;align-items:center;gap:6px;padding:4px 12px;border-radius:999px;background:rgba(16,185,129,0.12);border:1px solid rgba(16,185,129,0.3);color:#059669;font-size:10.5px;font-weight:800;letter-spacing:0.6px;text-transform:uppercase;">
            <span style="width:7px;height:7px;border-radius:50%;background:#10b981;display:inline-block;"></span> Live Counter
          </div>
          <div style="width:116px;height:116px;margin:16px auto 12px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,rgba(99,102,241,0.12),rgba(236,72,153,0.12));border:2px solid rgba(99,102,241,0.28);box-shadow:0 12px 28px -12px rgba(99,102,241,0.35);">
            <div>
              <div style="font-size:44px;font-weight:900;line-height:1;background:linear-gradient(135deg,var(--accent),var(--accent-2));-webkit-background-clip:text;background-clip:text;color:transparent;">${totalScans}</div>
              <div style="font-size:10px;font-weight:800;color:var(--muted);letter-spacing:0.8px;margin-top:2px;">SCANS</div>
            </div>
          </div>
          <p style="font-size:12.5px;color:var(--muted);max-width:320px;margin:0 auto 16px;line-height:1.4;">Instagram QR &amp; website opens track karne ke liye live counter (backend connect hone pe sabhi phones sync honge).</p>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;max-width:260px;margin:0 auto;">
            <button type="button" class="btn btn-primary btn-sm" style="width:100%;" onclick="window.SS.addQrScan()">+1 Scan</button>
            <button type="button" class="btn btn-ghost btn-sm" style="width:100%;" onclick="window.SS.resetQrScan()">Reset</button>
          </div>
        </div>`;
    }

    // 3. Referrals table (Admin shows Approve button; Customer shows clean status!)
    fill("tbReferrals", state.referrals.map(r => {
      const done = r.Status === "Redeemed";
      return `<tr>
        <td>${c360Link(r.OwnerPhone, r.OwnerName)}</td>
        <td><span class="badge b-info">${esc(r.Code)}</span></td>
        <td>${esc(r.FriendName)} (${esc(r.FriendPhone)})</td>
        <td>
          ${done
            ? '<span class="badge b-ok">✓ Redeemed</span>'
            : `<div style="display:flex;gap:6px;align-items:center;"><span class="badge b-hot">Pending</span><button class="btn btn-primary btn-sm" onclick="window.SS.approveReferral('${esc(r.ID)}')">Approve (+2 Pts)</button></div>`}
        </td>
      </tr>`;
    }).join(""));
    fill("tbReferralsCust", state.referrals.map(r => `
      <tr>
        <td><b>${esc(r.OwnerName)}</b></td>
        <td><span class="badge b-info">${esc(r.Code)}</span></td>
        <td>${esc(r.FriendName)}</td>
        <td><span class="badge ${r.Status === 'Redeemed' ? 'b-ok' : 'b-hot'}">${esc(r.Status)}</span></td>
      </tr>`).join(""));

    // 4. Birthdays (Admin — show Today's Birthdays + ALL Saved Birthdays table!)
    const bdBox = document.getElementById("adminBdayCards");
    if (bdBox) {
      const todayHtml = todayBdays.length ? todayBdays.map(b => {
        const code = "BDAY-" + b.Name.slice(0, 3).toUpperCase() + "GIFT";
        const msg = `Happy Birthday ${b.Name} ji! 🎂 SS Mobile Shop ki taraf se aapko ek Special Birthday Gift (Code: ${code}) — agle 10 din mein dukaan pe aake claim karein!`;
        return `<div class="card" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:10px;padding:16px;">
          <div><strong>🎉 ${esc(b.Name)}</strong><div style="font-size:12.5px;color:var(--muted);">${esc(b.Phone)} • Code: <b>${code}</b></div></div>
          <a class="btn btn-wa btn-sm" href="${wa(b.Phone, msg)}" target="_blank">Send Gift Msg</a>
        </div>`;
      }).join("") : `<p style="color:var(--muted);font-size:13.5px;margin-bottom:14px;">Aaj kisi ka birthday nahi hai.</p>`;

      const allBdayRows = state.birthdays.map(b => {
        const code = "BDAY-" + String(b.Name || "SS").slice(0, 3).toUpperCase() + "GIFT";
        const msg = `Namaste ${b.Name} ji! 🎂 SS Mobile Shop ki taraf se aapko ek Special Birthday Gift (Code: ${code})!`;
        return `<tr>
          <td><b>${esc(b.Name)}</b></td>
          <td>${esc(b.Phone)}</td>
          <td>${esc(b.DOB || '—')}</td>
          <td><span class="badge b-info">${esc(b.InstaID || '—')}</span></td>
          <td><a class="btn btn-wa btn-sm" href="${wa(b.Phone, msg)}" target="_blank">WhatsApp</a></td>
        </tr>`;
      }).join("") || `<tr><td colspan="5" style="color:var(--muted);">No birthdays saved yet.</td></tr>`;

      bdBox.innerHTML = `
        <h3 style="font-size:13.5px;font-weight:800;margin-bottom:8px;">🎉 Aaj Ke Birthdays (${todayBdays.length})</h3>
        ${todayBdays.length ? todayHtml : `<div style="padding:10px 14px;border-radius:12px;border:1px dashed var(--border);background:var(--card-2);color:var(--muted);font-size:12.5px;">Aaj kisi ka birthday nahi hai.</div>`}
        <div style="border-top:1px solid var(--border);margin:16px 0 12px;"></div>
        <h3 style="font-size:13.5px;font-weight:800;margin-bottom:8px;">📅 All Saved Birthdays (${state.birthdays.length})</h3>
        <div class="card table-wrap">
          <table>
            <thead><tr><th>Name</th><th>Phone</th><th>DOB</th><th>@InstaID</th><th>Msg</th></tr></thead>
            <tbody>${allBdayRows}</tbody>
          </table>
        </div>`;
    }

    // 5. Video & Insta Hub (Admin — Verified +2 Pts ONLY on Shared!)
    fill("tbVideos", state.videos.map(v => {
      const cap = `Congratulations ${v.Name} bhai! 🎉\nNew ${v.Model} from @${state.config.INSTAGRAM_HANDLE}\nTag: ${v.InstaID}\n#SSMobileShop #HappyCustomer`;
      const waMsg = `Bhai ${v.Name}, aapki unboxing reel live ho gayi hai! 🎉 Story pe share karke @${state.config.INSTAGRAM_HANDLE} tag karo aur *+2 Lucky Points + ${state.config.REPOST_BONUS}* unlock karo!`;
      const btnLabel = v.Status === "Pending Post"
        ? "Mark Posted"
        : v.Status === "Posted"
          ? "Verify +2"
          : "✓ Done";
      const isDone = v.Status === "Shared";
      return `<tr>
        <td>${c360Link(v.Phone, v.Name)}<div style="font-size:11.5px;color:var(--muted);margin-top:3px;">${esc(v.Model)}</div></td>
        <td><span class="badge b-pink">${esc(v.InstaID)}</span></td>
        <td>${esc(v.Permission)}</td>
        <td><span class="badge ${isDone ? 'b-ok' : 'b-hot'}">${esc(v.Status)}</span></td>
        <td><div style="display:flex;gap:5px;">
          <button class="btn btn-ghost btn-sm" onclick="window.SS.copy('${escAttr(cap)}')">📋 Copy</button>
          <a class="btn btn-wa btn-sm" href="${wa(v.Phone, waMsg)}" target="_blank" rel="noopener">WA</a>
          <button class="btn ${isDone ? 'btn-ghost' : 'btn-primary'} btn-sm vid-action-btn" ${isDone ? 'disabled' : ''} onclick="window.SS.nextVideo('${esc(v.ID)}')">${btnLabel}</button>
        </div></td>
      </tr>`;
    }).join(""));

    // 6. Lucky Draw Leaderboard (STRICTLY TOP 3 ONLY — uses Admin Manual Top 3 if set!)
    const top3All = getTop3Grouped();
    const curMonth = isoDate(new Date()).slice(0, 7);
    const mw = (state.monthlyWinner && state.monthlyWinner.month === curMonth) ? state.monthlyWinner : null;
    const ldRows = top3All.map((l, i) => {
      const isWin = mw && cleanPhone(mw.Phone) === cleanPhone(l.Phone);
      return `<tr>
        <td><b>#${i + 1}</b></td>
        <td><b>${esc(l.Name)}</b></td>
        <td><span class="badge b-info">${esc(l.InstaID || '—')}</span></td>
        <td>${esc(l.Reasons.join(", "))}</td>
        <td><b>${l.Points}</b></td>
        <td>${isWin ? '<span class="badge b-hot">🏆 MONTH WINNER</span>' : (i === 0 ? '<span class="badge b-ok">#1 TOP</span>' : '<span style="color:var(--muted);">Finalist</span>')}</td>
      </tr>`;
    }).join("");
    fill("tbLucky", ldRows);
    fill("tbLuckyAdmin", ldRows);

    // Admin Winner Banner shows Secret 4-Digit Access Code + 1-click Copy + WA send!
    const monthLabel = mw ? formatMonth(mw.month) : "";
    const wHtmlCust = mw
      ? `<div class="winner-banner"><div style="font-size:12px;font-weight:800;">🏆 ${esc(monthLabel)} OFFICIAL WINNER</div><div style="font-size:26px;font-weight:900;margin:6px 0;">${esc(mw.Name)}</div><div class="badge b-hot">${esc(mw.InstaID || mw.Phone)} • ${mw.Points} pts</div>${mw.Reasons ? `<div style="font-size:12px;color:var(--muted);margin-top:6px;">Work: ${esc(mw.Reasons)}</div>` : ""}</div>`
      : "";
    const waWinMsg = mw ? `Badhai ho ${mw.Name} ji! 🎉 Aap SS Mobile Shop ke ${monthLabel} Lucky Winner hain! Website khol ke apna Secret 4-Digit Code *${mw.accessCode || "----"}* daalo aur Golden Scratch Card unlock karo! 🎁` : "";
    const wHtmlAdmin = mw
      ? `<div class="winner-banner" style="padding:14px 12px;margin-bottom:12px;">
          <div style="font-size:10.5px;font-weight:800;letter-spacing:0.6px;opacity:0.85;">🏆 ${esc(monthLabel)} OFFICIAL WINNER</div>
          <div style="font-size:20px;font-weight:900;margin:4px 0;">${esc(mw.Name)}</div>
          <div class="badge b-hot">${esc(mw.InstaID || mw.Phone)} • ${mw.Points} pts</div>
          <div style="margin-top:10px;padding:10px 12px;border-radius:12px;background:var(--bg-2);border:1.5px dashed var(--accent-2);display:inline-flex;flex-direction:column;gap:6px;align-items:center;max-width:100%;">
            <span style="font-size:10px;font-weight:800;color:var(--muted);letter-spacing:0.6px;">SECRET 4-DIGIT CODE</span>
            <strong style="font-size:22px;font-weight:900;letter-spacing:5px;color:var(--accent-2);">${esc(mw.accessCode || "----")}</strong>
            <div style="display:flex;gap:6px;flex-wrap:nowrap;justify-content:center;align-items:center;">
              <button type="button" class="btn btn-ghost btn-sm" style="height:30px;min-height:30px;padding:0 10px;font-size:11.5px;" onclick="window.SS.copy('${esc(mw.accessCode || "")}')">📋 Copy</button>
              ${cleanPhone(mw.Phone).length === 10
                ? `<a class="btn btn-wa btn-sm" style="height:30px;min-height:30px;padding:0 10px;font-size:11.5px;" href="${wa(mw.Phone, waWinMsg)}" target="_blank" rel="noopener">Send WA</a>`
                : `<span class="badge b-hot">⚠️ No phone</span>`}
              <button type="button" class="btn btn-ghost btn-sm" style="height:30px;min-height:30px;padding:0 10px;font-size:11.5px;" onclick="window.SS.clearWinner()">🗑 Reset</button>
            </div>
          </div>
        </div>`
      : "";
    const manualEditor = `
      <div class="card t3-editor-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
          <h3 style="font-size:13.5px;font-weight:800;margin:0;">✏️ Set Top 3 Champions</h3>
          ${Array.isArray(state.manualTop3) && state.manualTop3.length ? `<button type="button" class="btn btn-ghost btn-sm" style="height:28px;min-height:28px;font-size:11px;" onclick="window.SS.resetTop3()">Auto Reset</button>` : `<span class="badge b-info">Auto Mode</span>`}
        </div>
        <form id="manualTop3Form" onsubmit="window.SS.saveManualTop3(event)">
          ${[0, 1, 2].map(i => {
            const cur = top3All[i] || { Name: "", Phone: "", InstaID: "", Points: 3 - i };
            const curPh = /^987650000[1-3]$/.test(String(cur.Phone || "")) ? "" : cleanPhone(cur.Phone || "");
            const medals = ["🥇 #1 Gold", "🥈 #2 Silver", "🥉 #3 Bronze"];
            return `<div class="t3-mini-box t3-tier-${i + 1}">
              <div class="t3-mini-title">${medals[i]}</div>
              <div class="t3-mini-grid">
                <input id="t3n${i}" value="${esc(cur.Name)}" placeholder="Name *" required>
                <input id="t3ph${i}" value="${esc(curPh)}" placeholder="WhatsApp 10-digit" inputmode="numeric">
                <input id="t3i${i}" value="${esc(cur.InstaID || '')}" placeholder="@InstaID">
                <input id="t3p${i}" type="number" min="0" value="${Number(cur.Points || 0)}" placeholder="Pts">
              </div>
            </div>`;
          }).join("")}
          <button type="submit" class="btn btn-primary btn-sm" style="width:100%;height:36px;min-height:36px;margin-top:4px;">💾 Save Top 3</button>
        </form>
      </div>`;
    fill("winnerCust", wHtmlCust);
    fill("winnerAdmin", wHtmlAdmin + manualEditor);

    refreshTop5Button();
    renderHeroWinnerScratch();
    renderLoyaltyViews();
    updatePendingBadge();
    if (document.getElementById("adminPendingBackdrop")?.classList.contains("open")) {
      renderAdminPendingModal();
    }
    if (currentMode === "admin") {
      applyAdminSearch();
    }
  }

  let activeLoyaltyPhone = "";

  function getOrCreateLoyaltyCard(phone, name) {
    if (!Array.isArray(state.loyaltyCards)) state.loyaltyCards = [];
    const curMonth = isoDate(new Date()).slice(0, 7);
    const p = cleanPhone(phone);
    let card = state.loyaltyCards.find(c => cleanPhone(c.Phone) === p && c.Month === curMonth);
    if (!card) {
      card = {
        Phone: p,
        Name: name || "VIP Member",
        Month: curMonth,
        Stamps: [],
        ClaimCode: "",
        Claimed: false
      };
      state.loyaltyCards.unshift(card);
    } else if (name && (!card.Name || card.Name === "VIP Member")) {
      card.Name = name;
    }
    return card;
  }

  function renderLoyaltyCardHTML(card) {
    const curMonth = isoDate(new Date()).slice(0, 7);
    const monthLabel = formatMonth(card ? card.Month : curMonth);
    const stamps = card ? (card.Stamps || []) : [];
    const count = Math.min(5, stamps.length);
    const pct = (count / 5) * 100;
    const unlocked = count >= 5;

    const slots = [0, 1, 2, 3, 4].map(i => {
      const d = stamps[i];
      if (d) {
        const shortD = String(d).slice(5);
        return `<div class="stamp-slot filled"><b>✓</b><small>${esc(shortD)}</small></div>`;
      }
      return `<div class="stamp-slot">${i + 1}</div>`;
    }).join("");

    const statusLine = unlocked
      ? (card.Claimed
          ? `✅ Reward Claimed • Code: <b>${esc(card.ClaimCode)}</b>`
          : `🎉 UNLOCKED! Code: <b>${esc(card.ClaimCode)}</b>`)
      : `${5 - count} more visit${5 - count === 1 ? "" : "s"} to unlock VIP Gift`;

    return `
      <div class="loyalty-pass">
        <div class="loyalty-pass-head">
          <div>
            <small>SS Mobile • Loyalty Pass</small>
            <strong>${esc(card ? card.Name : "Your Name Here")}</strong>
          </div>
          <span class="loyalty-month-pill">${esc(monthLabel)}</span>
        </div>
        <div class="stamps-row">${slots}</div>
        <div class="loyalty-progress"><span style="width:${pct}%"></span></div>
        <div class="loyalty-foot">
          <span><b>${count} / 5</b> Visits</span>
          <span>${statusLine}</span>
        </div>
      </div>`;
  }

  function renderLoyaltyViews() {
    const custBox = document.getElementById("loyaltyCardView");
    if (custBox) {
      const curMonth = isoDate(new Date()).slice(0, 7);
      const list = Array.isArray(state.loyaltyCards) ? state.loyaltyCards : [];
      const card = activeLoyaltyPhone
        ? list.find(c => cleanPhone(c.Phone) === activeLoyaltyPhone && c.Month === curMonth)
        : null;
      custBox.innerHTML = renderLoyaltyCardHTML(card);
    }

    const tb = document.getElementById("tbLoyaltyAdmin");
    if (tb) {
      const curMonth = isoDate(new Date()).slice(0, 7);
      const list = (Array.isArray(state.loyaltyCards) ? state.loyaltyCards : []).filter(c => c.Month === curMonth);
      tb.innerHTML = list.length ? list.map(c => {
        const cnt = Math.min(5, (c.Stamps || []).length);
        const dots = [0, 1, 2, 3, 4].map(i => `<i class="${i < cnt ? 'on' : ''}"></i>`).join("");
        const isFull = cnt >= 5;
        const badge = c.Claimed
          ? `<span class="badge b-ok">✓ Claimed (${esc(c.ClaimCode)})</span>`
          : isFull
            ? `<span class="badge b-hot">🎉 Ready (${esc(c.ClaimCode)})</span>`
            : `<span class="badge b-info">${cnt}/5 Visits</span>`;
        const actionBtn = c.Claimed
          ? `<span style="color:var(--muted);font-size:12px;">Done</span>`
          : isFull
            ? `<button class="btn btn-primary btn-sm" onclick="window.SS.claimLoyalty('${esc(c.Phone)}')">Mark Claimed</button>`
            : `<button class="btn btn-primary btn-sm" onclick="window.SS.stampLoyalty('${esc(c.Phone)}')">+1 Visit</button>`;
        return `<tr>
          <td><b>${esc(c.Name)}</b></td>
          <td>${esc(c.Phone)}</td>
          <td><span class="stamp-mini-dots">${dots}</span> <b style="margin-left:6px;font-size:12px;">${cnt}/5</b></td>
          <td>${badge}</td>
          <td>${actionBtn}</td>
        </tr>`;
      }).join("") : `<tr><td colspan="5" style="color:var(--muted);">No loyalty cards this month yet. Add a customer above!</td></tr>`;
    }
  }

  const MEGA_PRIZES = [
    "Free Screen Glass",
    "Free Charging Cable",
    "Free Back Cover",
    "₹50 Cash Off",
    "₹40 Accessory Off",
    "₹30 Cash Off"
  ];

  let winnerVerifiedPhone = "";

  function renderHeroWinnerScratch() {
    const screen = document.querySelector(".device-screen");
    if (!screen) return;
    const curMonth = isoDate(new Date()).slice(0, 7);
    const mw = (state.monthlyWinner && state.monthlyWinner.month === curMonth) ? state.monthlyWinner : null;

    if (!mw) {
      screen.style.padding = "";
      screen.innerHTML = `
        <span style="font-size:10.5px;font-weight:900;letter-spacing:1.2px;padding-right:44px;opacity:0.9;">${esc(formatMonth(curMonth))} DRAW</span>
        <div>
          <div style="font-size:clamp(22px,5.5vw,27px);font-weight:900;line-height:1.12;display:flex;align-items:center;gap:8px;">🔒 Winner Locked</div>
          <div style="font-size:12.5px;opacity:0.9;margin-top:6px;">Unlocks exclusively for this month's lucky winner</div>
        </div>
        <div style="font-size:11.5px;font-weight:700;opacity:0.85;">SS Mobile Shop • Official Rewards</div>`;
      return;
    }

    if (!mw.winnerPrize) {
      mw.winnerPrize = MEGA_PRIZES[Math.floor(Math.random() * MEGA_PRIZES.length)];
      saveState();
    }

    const isUnlocked = !!mw.scratchApproved;

    // Customer view: winner enters the 4-digit Secret Access Code given by Admin!
    if (!isUnlocked && !mw.scratched) {
      screen.style.padding = "";
      screen.innerHTML = `
        <span style="font-size:10.5px;font-weight:900;letter-spacing:1px;padding-right:44px;">🏆 ${esc(formatMonth(mw.month))} WINNER</span>
        <div>
          <div style="font-size:clamp(20px,5.2vw,25px);font-weight:900;line-height:1.15;">${esc(mw.Name)}</div>
          <div style="font-size:11.5px;opacity:0.92;margin-top:4px;">Enter 4-digit code to unlock scratch card</div>
        </div>
        <div style="display:flex;gap:8px;align-items:center;width:100%;">
          <input id="winCodeInput" type="text" inputmode="numeric" maxlength="4" placeholder="4-digit code" onkeydown="if(event.key==='Enter')window.SS.unlockWithCode()" style="flex:1;min-width:0;border:none;border-radius:12px;padding:9px 12px;font-size:14px;font-weight:800;letter-spacing:2px;text-align:center;color:#0f172a;background:rgba(255,255,255,0.95);outline:none;">
          <button type="button" onclick="window.SS.unlockWithCode()" style="border:none;border-radius:12px;padding:9px 14px;font-size:12.5px;font-weight:800;background:#0f172a;color:#fff;cursor:pointer;white-space:nowrap;">Unlock</button>
        </div>`;
      return;
    }

    // Already scratched -> show prize locked (code shown when unlocked/admin)
    if (mw.scratched) {
      screen.style.padding = "";
      const showCode = isUnlocked || currentMode === "admin";
      screen.innerHTML = `
        <span style="font-size:clamp(10px,2.8vw,11px);font-weight:900;letter-spacing:1px;padding-right:44px;">🏆 ${esc(formatMonth(mw.month))} WINNER GIFT</span>
        <div>
          <div style="font-size:clamp(20px,5.2vw,26px);font-weight:900;line-height:1.15;word-break:break-word;">${esc(mw.winnerPrize)}</div>
          <div style="font-size:clamp(11.5px,3.2vw,13px);opacity:0.95;margin-top:6px;">Claimed by <b>${esc(mw.Name)}</b></div>
        </div>
        <div style="font-size:clamp(11px,3vw,12.5px);font-weight:800;">${showCode ? `Code: <b>${esc(mw.winnerCode || "WIN-SS")}</b> ✓` : "✓ Claimed by Winner"}</div>`;
      return;
    }

    const devCard = screen.closest(".device-card");
    if (devCard) devCard.style.animation = "none";

    screen.style.padding = "0";
    screen.innerHTML = `
      <div style="position:relative;width:100%;height:196px;border-radius:22px;overflow:hidden;">
        <div style="position:absolute;inset:0;display:grid;place-items:center;text-align:center;padding:18px;background:linear-gradient(135deg,#0f172a,#312e81,#be185d);color:#fff;">
          <div>
            <div style="font-size:11px;font-weight:800;letter-spacing:1px;color:#fde68a;">🎉 ${esc(mw.Name.toUpperCase())} WON</div>
            <strong style="font-size:22px;display:block;margin:6px 0;">${esc(mw.winnerPrize)}</strong>
            <div style="font-size:11.5px;opacity:0.9;">Show at SS Mobile Shop (7 days)</div>
          </div>
        </div>
        <canvas id="heroScratchCanvas" style="position:absolute;inset:0;width:100%;height:100%;cursor:grab;touch-action:none;transition:opacity 0.45s ease;"></canvas>
      </div>`;

    const c = document.getElementById("heroScratchCanvas");
    if (!c) return;
    const ctx = c.getContext("2d", { willReadFrequently: true });
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = c.getBoundingClientRect();
    const cssW = Math.max(240, rect.width || screen.offsetWidth || 320);
    const cssH = 196;
    c.width = Math.round(cssW * dpr);
    c.height = Math.round(cssH * dpr);
    ctx.scale(dpr, dpr);

    // Rich brushed metallic gold foil
    const g = ctx.createLinearGradient(0, 0, cssW, cssH);
    g.addColorStop(0, "#d97706");
    g.addColorStop(0.32, "#fde68a");
    g.addColorStop(0.65, "#f59e0b");
    g.addColorStop(1, "#b45309");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, cssW, cssH);

    // Subtle sparkle dots for premium scratch foil look
    ctx.fillStyle = "rgba(255,255,255,0.28)";
    for (let i = 0; i < 36; i++) {
      ctx.beginPath();
      ctx.arc((i * 73) % cssW, (i * 41) % cssH, (i % 3) + 1, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = "#451a03";
    ctx.font = "800 15px Plus Jakarta Sans, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("🏆 " + mw.Name + " — Winner!", cssW / 2, cssH / 2 - 10);
    ctx.font = "700 13px Plus Jakarta Sans, sans-serif";
    ctx.fillText("✨ Swipe to Scratch & Reveal ✨", cssW / 2, cssH / 2 + 16);

    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 48;

    let drawing = false;
    let lastPt = null;
    let moves = 0;
    let done = false;

    const getPt = e => {
      const r = c.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };

    const checkCleared = () => {
      if (done) return;
      const pixels = ctx.getImageData(0, 0, c.width, c.height).data;
      let cleared = 0, total = 0;
      for (let i = 3; i < pixels.length; i += 64) {
        total++;
        if (pixels[i] === 0) cleared++;
      }
      if (total > 0 && cleared / total >= 0.42) {
        done = true;
        c.style.opacity = "0";
        c.style.pointerEvents = "none";
        mw.scratched = true;
        mw.winnerCode = "WIN-" + Math.random().toString(36).substring(2, 6).toUpperCase();
        state.coupons.unshift({
          Code: mw.winnerCode, Name: mw.Name, Phone: cleanPhone(mw.Phone),
          Prize: mw.winnerPrize, ExpiresAt: isoDate(addDays(new Date(), 7)), Status: "Winner Gift"
        });
        saveState();
        fireConfetti();
        toast("🎉 Unlocked: " + mw.winnerPrize + " (" + mw.winnerCode + ")");
        setTimeout(() => {
          if (devCard) devCard.style.animation = "";
          renderHeroWinnerScratch();
        }, 1200);
      }
    };

    c.addEventListener("pointerdown", e => {
      if (done) return;
      drawing = true;
      lastPt = getPt(e);
      c.setPointerCapture?.(e.pointerId);
      ctx.beginPath();
      ctx.arc(lastPt.x, lastPt.y, 24, 0, Math.PI * 2);
      ctx.fill();
    });
    c.addEventListener("pointermove", e => {
      if (!drawing || done) return;
      const pt = getPt(e);
      ctx.beginPath();
      ctx.moveTo(lastPt.x, lastPt.y);
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
      lastPt = pt;
      if (++moves % 10 === 0) checkCleared();
    });
    const endDraw = () => {
      if (!drawing) return;
      drawing = false;
      lastPt = null;
      checkCleared();
    };
    c.addEventListener("pointerup", endDraw);
    c.addEventListener("pointercancel", endDraw);
    c.addEventListener("pointerleave", endDraw);
  }

  function getAllGrouped() {
    const map = {};
    state.lucky.forEach(l => {
      const key = cleanPhone(l.Phone) || (l.InstaID || l.Name || "").toLowerCase();
      if (!key) return;
      if (!map[key]) {
        map[key] = { Name: l.Name, Phone: l.Phone, InstaID: l.InstaID || "", Points: 0, Reasons: [] };
      }
      map[key].Points += Number(l.Points || 0);
      if (l.InstaID && !map[key].InstaID) map[key].InstaID = l.InstaID;
      if (l.Reason && !map[key].Reasons.includes(l.Reason)) map[key].Reasons.push(l.Reason);
    });
    return Object.values(map).sort((a, b) => b.Points - a.Points);
  }

  // =================================================================
  // FEATURE 1: SCRATCH CARD + REAL LABELLED WHEEL + CONFETTI
  // =================================================================

  let scratchUnlocked = false;
  let scratchSaved = false;
  let pendingCustomer = null;

  function initScratch() {
    const c = document.getElementById("scratchCanvas");
    if (!c) return;
    const ctx = c.getContext("2d");
    setTxt("scratchPrizeText", currentPrize);
    const w = (c.width = c.offsetWidth || 360);
    const h = (c.height = c.offsetHeight || 175);

    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#94a3b8"); g.addColorStop(0.5, "#f1f5f9"); g.addColorStop(1, "#64748b");
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#0f172a"; ctx.font = "800 18px Plus Jakarta Sans, sans-serif";
    ctx.textAlign = "center"; ctx.fillText("✨ Scratch Karke Gift Dekho ✨", w / 2, h / 2 + 6);

    let down = false;
    let strokes = 0;
    const scratch = e => {
      if (!down || !scratchUnlocked) return;
      const r = c.getBoundingClientRect();
      const cx = e.touches ? e.touches[0].clientX : e.clientX;
      const cy = e.touches ? e.touches[0].clientY : e.clientY;
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(((cx - r.left) / r.width) * w, ((cy - r.top) / r.height) * h, 28, 0, Math.PI * 2);
      ctx.fill();
      strokes++;
      if (!scratchSaved && strokes > 18 && pendingCustomer) {
        scratchSaved = true;
        saveCouponNow(pendingCustomer.name, pendingCustomer.phone);
      }
    };
    c.onmousedown = () => down = true;
    c.onmouseup = () => down = false;
    c.onmousemove = scratch;
    c.ontouchstart = e => { down = true; scratch(e); };
    c.ontouchend = () => down = false;
    c.ontouchmove = scratch;
  }

  function saveCouponNow(name, phone) {
    const code = "SS-" + Math.random().toString(36).substring(2, 7).toUpperCase();
    const rec = {
      Code: code, Name: name, Phone: cleanPhone(phone),
      Prize: currentPrize, ExpiresAt: isoDate(addDays(new Date(), 7)), Status: "Active"
    };
    state.coupons.unshift(rec); saveState(); renderAll();
    syncGAS("saveScratchCoupon", { name: rec.Name, phone: rec.Phone, prize: rec.Prize });
    const shareSpinMsg = `Maine *SS Mobile Shop (Bharat Nagar, Nagpur)* pe Spin karke *${rec.Prize}* jeeta! 🎉 Tum bhi apna gift try karo: https://sallu-12.github.io/ssmobil/`;
    document.getElementById("couponOut").innerHTML =
      `<div class="voucher"><div style="font-size:12px;font-weight:800;">7 DIN VALID COUPON</div><div class="big">${code}</div><b>${esc(rec.Prize)}</b><div style="font-size:12px;color:var(--muted);margin-top:4px;">SS Mobile Shop pe dikhao!</div>
       <div style="margin-top:9px;">
         <a class="btn btn-wa btn-sm" href="${wa("", shareSpinMsg)}" target="_blank" rel="noopener">🎁 Share With 3 Friends</a>
         <div style="font-size:10.5px;color:var(--muted);margin-top:5px;">Share on WhatsApp &amp; show at counter for a bonus gift</div>
       </div></div>`;
    fireConfetti(); toast("Coupon Saved: " + code);
  }

  function drawWheel() {
    const c = document.getElementById("wheelCanvas");
    if (!c) return;
    const ctx = c.getContext("2d");
    const size = 280, r = size / 2;
    c.width = size; c.height = size;
    const arc = (2 * Math.PI) / PRIZES.length;

    PRIZES.forEach((p, i) => {
      const a0 = i * arc;
      ctx.beginPath(); ctx.moveTo(r, r); ctx.arc(r, r, r - 6, a0, a0 + arc); ctx.closePath();
      ctx.fillStyle = p.color; ctx.fill();
      ctx.lineWidth = 3; ctx.strokeStyle = "#ffffff"; ctx.stroke();

      ctx.save(); ctx.translate(r, r); ctx.rotate(a0 + arc / 2);
      ctx.textAlign = "right"; ctx.fillStyle = "#ffffff";
      ctx.font = "800 12px Plus Jakarta Sans, sans-serif";
      ctx.fillText(p.label, r - 18, 4);
      ctx.restore();
    });

    ctx.beginPath(); ctx.arc(r, r, 28, 0, Math.PI * 2);
    ctx.fillStyle = "#0f172a"; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = "#fff"; ctx.stroke();
    ctx.fillStyle = "#fff"; ctx.font = "800 11px Plus Jakarta Sans, sans-serif";
    ctx.textAlign = "center"; ctx.fillText("SS", r, r + 4);
  }

  function spinWheel() {
    const name = val("cpName");
    const phone = cleanPhone(val("cpPhone"));
    if (!name) {
      document.getElementById("cpName")?.focus();
      return toast("Pehle apna Naam daalo!");
    }
    if (phone.length !== 10) {
      document.getElementById("cpPhone")?.focus();
      return toast("Pehle 10-digit WhatsApp Number daalo!");
    }
    const todayStr = isoDate(new Date());
    const alreadySpun = state.coupons.find(c => cleanPhone(c.Phone) === phone && (!c.ExpiresAt || c.ExpiresAt >= todayStr));
    if (alreadySpun) {
      return toast(`⚠️ Ye number already Spin kar chuka hai (${alreadySpun.Code})! 7 din baad dobara try karo.`);
    }
    pendingCustomer = { name, phone };

    if (spinWheel._busy) return toast("Wheel ghoom raha hai, ruko! 🎡");
    spinWheel._busy = true;
    const c = document.getElementById("wheelCanvas");
    if (!c) { spinWheel._busy = false; return; }
    if (TRIAL_MODE) scratchSaved = false;
    const idx = Math.floor(Math.random() * PRIZES.length);
    const sliceDeg = 360 / PRIZES.length;
    const target = 270 - (idx * sliceDeg + sliceDeg / 2);
    wheelDeg += 3600 + ((target - (wheelDeg % 360) + 360) % 360);
    c.style.transform = `rotate(${wheelDeg}deg)`;
    setTimeout(() => {
      spinWheel._busy = false;
      currentPrize = PRIZES[idx].label;
      setTxt("scratchPrizeText", currentPrize);
      const out = document.getElementById("wheelMsg");
      const shareMsg = `Maine *SS Mobile Shop (Bharat Nagar, Nagpur)* pe Spin karke *${currentPrize}* jeeta! 🎉 Tum bhi apna gift try karo: https://sallu-12.github.io/ssmobil/`;
      const shareBtnHtml = `<div style="margin-top:9px;">
        <a class="btn btn-wa btn-sm" href="${wa("", shareMsg)}" target="_blank" rel="noopener">🎁 Share With 3 Friends</a>
        <div style="font-size:10.5px;color:var(--muted);margin-top:4px;">Share on WhatsApp &amp; show at counter for a bonus gift</div>
      </div>`;
      if (pendingCustomer && !scratchSaved) {
        scratchSaved = true;
        saveCouponNow(pendingCustomer.name, pendingCustomer.phone);
        if (out) out.innerHTML = `🎉 Jeeta: <b>${currentPrize}</b> — Coupon automatically saved!${shareBtnHtml}`;
      } else {
        if (out) out.innerHTML = `🎉 Jeeta: <b>${currentPrize}</b> — Left side pe Naam & Number daal ke save karo!${shareBtnHtml}`;
      }
      fireConfetti();
      toast("Jeeta: " + currentPrize + " 🎉");
    }, 10050);
  }

  // =================================================================
  // FEATURE 2: QR SCAN URL GENERATOR
  // =================================================================

  function setupQR() {
    // Main Counter QR scans directly to SS Mobile's Instagram page!
    const instaSrc = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(state.config.INSTAGRAM_URL)}`;
    document.querySelectorAll(".js-qr").forEach(img => img.src = instaSrc);
  }

  function openWebsiteQrModal() {
    closeDrawer();
    const liveUrl = "https://sallu-12.github.io/ssmobil/";
    const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(liveUrl)}`;
    let bd = document.getElementById("webQrBackdrop");
    if (!bd) {
      bd = document.createElement("div");
      bd.id = "webQrBackdrop";
      bd.className = "top5-backdrop";
      bd.innerHTML = `
        <div class="top5-modal" style="max-width:360px;text-align:center;">
          <div class="top5-head">
            <h3>🌐 Website Scan QR</h3>
            <button type="button" class="drawer-close" id="webQrClose" aria-label="Close">✕</button>
          </div>
          <div class="qr-frame" style="margin:8px auto;"><img id="webQrImg" alt="Website QR"></div>
          <div style="font-size:12.5px;color:var(--muted);margin-top:10px;">Scan karke mobile pe website kholo</div>
        </div>`;
      document.body.appendChild(bd);
      bd.addEventListener("click", e => { if (e.target === bd) bd.classList.remove("open"); });
      bd.querySelector("#webQrClose")?.addEventListener("click", () => bd.classList.remove("open"));
    }
    const img = document.getElementById("webQrImg");
    if (img) img.src = qrSrc;
    bd.classList.add("open");
  }

  // =================================================================
  // FORMS (ALL 6 FEATURES)
  // =================================================================

  function bindForms() {
    // 1. Pressing Enter in Spin form triggers Spin directly (no bypass/duplicate coupon save)
    onSub("couponForm", () => {
      spinWheel();
    });

    // 2. Counter QR Form -> AUTO ADMIN PANEL (with Bought Category + Model!)
    onSub("qrForm", async e => {
      const phone = cleanPhone(val("qrPhone"));
      if (phone.length !== 10) return toast("10-digit mobile number daalo!");
      const cat = val("qrCategory") || "Mobile";
      const model = val("qrModel");
      const bought = model ? `${cat} • ${model}` : cat;
      const rec = {
        ID: "QR-" + rand4(), CreatedAt: isoDate(new Date()),
        Name: val("qrName"), Phone: phone,
        InstaID: cleanInsta(val("qrInsta")), Bought: bought, Source: "Counter QR"
      };
      state.qrLeads.unshift(rec);
      state.lucky.unshift({ ID: "LD-" + rand4(), Name: rec.Name, Phone: rec.Phone, InstaID: rec.InstaID, Reason: `QR (${cat})`, Points: 1, Winner: "No" });
      saveState(); renderAll();
      syncGAS("saveQrLead", { name: rec.Name, phone: rec.Phone, instaId: rec.InstaID, bought });
      document.getElementById("qrOut").innerHTML =
        `<div class="output">✅ Done ${esc(rec.Name)}! Aapka <b>${esc(rec.InstaID)}</b> (${esc(bought)}) seedha Admin Panel mein save ho gaya + <b>1 Lucky Draw Entry</b> mil gayi!</div>`;
      fireConfetti(); toast("Saved straight to Admin Panel!"); e.target.reset();
    });

    // 3A. Generate & Register My Referral Code
    onSub("myRefForm", e => {
      const name = val("mrName");
      const phone = cleanPhone(val("mrPhone"));
      if (phone.length !== 10) return toast("10-digit WhatsApp number daalo!");
      const code = makeRef(name, phone);
      if (!Array.isArray(state.refOwners)) state.refOwners = [];
      if (!state.refOwners.find(x => x.Code === code)) {
        state.refOwners.push({ Code: code, Name: name, Phone: phone });
        saveState();
      }
      const msg = `Visit *SS Mobile Shop (Bharat Nagar, Nagpur)* and share my referral code *${code}* at the counter — we both unlock *${state.config.REFERRAL_REWARD}*! 🎁\nhttps://sallu-12.github.io/ssmobil/`;
      document.getElementById("myRefOut").innerHTML =
        `<div class="voucher"><div style="font-size:11px;font-weight:800;letter-spacing:0.8px;">YOUR PERSONAL REFERRAL CODE</div><div class="big">${code}</div>
         <div style="font-size:12px;color:var(--muted);margin-bottom:8px;">Share with friends — points add only after Admin verifies friend's shop visit!</div>
         <div style="display:flex;gap:8px;justify-content:center;margin-top:8px;flex-wrap:wrap;">
           <button type="button" class="btn btn-ghost btn-sm" onclick="window.SS.copy('${code}')">📋 Copy Code</button>
           <a class="btn btn-wa btn-sm" href="${wa("", msg)}" target="_blank" rel="noopener">📲 Share Code on WhatsApp</a>
         </div></div>`;
      toast("Code Ready: " + code);
    });

    // 3B. Friend Claim Referral (Anti-Fraud: blocks self, fake, duplicate & waits for Admin approval!)
    onSub("claimRefForm", async e => {
      const code = val("crCode").toUpperCase();
      const fn = val("crFriendName"), fp = cleanPhone(val("crFriendPhone"));
      if (fp.length !== 10) return toast("Friend ka 10-digit mobile number daalo!");

      const owners = Array.isArray(state.refOwners) ? state.refOwners : [];
      const allKnown = [...owners, ...state.qrLeads, ...state.birthdays, ...state.coupons, ...state.videos];
      const owner = allKnown.find(x => (x.Code || makeRef(x.Name, x.Phone)).toUpperCase() === code);
      if (!owner) return toast("❌ Invalid Referral Code! Pehle Step 1 se sahi code banao.");
      if (cleanPhone(owner.Phone) === fp) return toast("❌ Apna khud ka code khud use nahi kar sakte!");
      if (state.referrals.find(r => cleanPhone(r.FriendPhone) === fp)) {
        return toast("❌ Ye friend number pehle hi referral claim kar chuka hai!");
      }

      const ownerName = owner.Name;
      state.referrals.unshift({
        ID: "REF-" + rand4(), OwnerName: ownerName, OwnerPhone: cleanPhone(owner.Phone),
        Code: code, FriendName: fn, FriendPhone: fp, Date: isoDate(new Date()),
        Status: "Pending Approval", PointsGiven: false
      });
      saveState(); renderAll();
      syncGAS("applyReferral", { ownerName, referralCode: code, friendName: fn, friendPhone: fp });
      document.getElementById("claimRefOut").innerHTML =
        `<div class="output">⏳ Referral submitted for verification! Once confirmed in-store, both of you unlock a <b>Special In-Store Gift</b> &amp; <b>+2 Lucky Points</b>.</div>`;
      toast("⏳ Sent for Admin Verification!"); e.target.reset();
    });

    // 4. Birthday Save (and GAS saveBirthday!) — blocks duplicate mobile numbers
    onSub("bdayForm", e => {
      const phone = cleanPhone(val("bdPhone"));
      if (phone.length !== 10) return toast("10-digit WhatsApp number daalo!");
      if (state.birthdays.find(b => cleanPhone(b.Phone) === phone)) {
        return toast("⚠️ Ye mobile number pehle hi Birthday list mein save hai!");
      }
      const rec = { ID: "BD-" + rand4(), Name: val("bdName"), Phone: phone, DOB: val("bdDob"), InstaID: cleanInsta(val("bdInsta")) };
      state.birthdays.unshift(rec); saveState(); renderAll();
      syncGAS("saveBirthday", { name: rec.Name, phone: rec.Phone, dob: rec.DOB, instaId: rec.InstaID });
      const code = "BDAY-" + rec.Name.slice(0, 3).toUpperCase() + "GIFT";
      document.getElementById("bdayOut").innerHTML =
        `<div class="voucher"><div style="font-size:12px;font-weight:800;">BIRTHDAY &amp; FESTIVAL SPECIAL</div><div class="big">Special Gift</div><b>Code: ${code}</b><div style="font-size:12px;color:var(--muted);margin-top:4px;">Dukaan pe Birthday / Festival pe claim karein!</div></div>`;
      toast("Birthday Voucher Saved!"); e.target.reset();
    });

    // 5. Happy Buyer Video & Insta Tag Hub (with Photo Preview + Base64)
    document.getElementById("vhPhoto")?.addEventListener("change", async e => {
      const f = e.target.files?.[0];
      const prev = document.getElementById("vhPreview");
      if (f && prev) { prev.src = await toBase64(f); prev.classList.remove("hidden"); }
    });

    onSub("videoForm", async e => {
      const phone = cleanPhone(val("vhPhone"));
      if (phone.length !== 10) return toast("10-digit WhatsApp number daalo!");
      const model = val("vhModel");
      if (state.videos.find(v => cleanPhone(v.Phone) === phone && String(v.Model || "").toLowerCase() === model.toLowerCase())) {
        return toast("⚠️ Ye mobile + model entry pehle hi submit ho chuki hai!");
      }
      const f = document.getElementById("vhPhoto")?.files?.[0];
      let photoBase64 = "", photoName = "", photoMime = "", photoThumb = "";
      if (f) {
        photoBase64 = await toBase64(f);
        photoName = f.name;
        photoMime = f.type;
        photoThumb = await compressThumb(photoBase64);
      }
      const insta = cleanInsta(val("vhInsta"));
      const rec = {
        ID: "VID-" + rand4(), CreatedAt: isoDate(new Date()),
        Name: val("vhName"), Phone: phone, Model: val("vhModel"),
        InstaID: insta, Permission: val("vhPerm"), PhotoURL: photoThumb,
        Status: "Pending Post", PointsGiven: false
      };
      state.videos.unshift(rec);
      saveState(); renderAll();
      syncGAS("submitBuyerVideo", { name: rec.Name, phone: rec.Phone, model: rec.Model, instaId: insta, permission: rec.Permission, photoBase64, photoName, photoMime });

      const cap = `Congratulations ${rec.Name} bhai! 🎉\nNew ${rec.Model} from @${state.config.INSTAGRAM_HANDLE} 🔥\nTag: ${insta}\n#SSMobileShop #${rec.Model.replace(/\s+/g,'')} #HappyCustomer`;
      document.getElementById("videoOut").innerHTML = `
        <div class="output">${esc(cap)}</div>
        <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;">
          <button type="button" class="btn btn-primary btn-sm" onclick="window.SS.copy('${escAttr(cap)}')">📋 Copy Caption + @Tag</button>
          <span class="badge b-hot">⏳ Reel Tag Verify Hone Pe +2 Pts Add Honge!</span>
        </div>`;
      fireConfetti(); toast("Saved! Verify Shared pe +2 pts milenge"); e.target.reset();
      document.getElementById("vhPreview")?.classList.add("hidden");
    });

    // 7. Customer Loyalty Card Lookup
    onSub("loyaltyLookupForm", e => {
      const phone = cleanPhone(val("loyPhone"));
      if (phone.length !== 10) return toast("10-digit mobile number daalo!");
      const name = val("loyName");
      getOrCreateLoyaltyCard(phone, name);
      activeLoyaltyPhone = phone;
      saveState();
      renderLoyaltyViews();
      toast("💳 Loyalty Card loaded!");
    });

    // 8. Admin Stamp Customer Visit (+1 Stamp, max 1/day!)
    onSub("adminStampForm", e => {
      const name = val("admLoyName");
      const phone = cleanPhone(val("admLoyPhone"));
      if (phone.length !== 10) return toast("10-digit mobile number daalo!");
      getOrCreateLoyaltyCard(phone, name);
      window.SS.stampLoyalty(phone);
      e.target.reset();
    });
  }

  // =================================================================
  // PUBLIC ACTIONS
  // =================================================================

  window.SS = {
    openCust, openAdmin, spinWheel,
    saveManualTop3(e) {
      e.preventDefault();
      const raw = [0, 1, 2].map(i => ({
        Name: val("t3n" + i),
        Phone: cleanPhone(val("t3ph" + i)),
        InstaID: cleanInsta(val("t3i" + i)),
        Points: Math.max(0, Number(val("t3p" + i) || 0)),
        Reasons: ["Admin Selected"]
      })).filter(x => x.Name);
      if (!raw.length) return toast("Kam se kam 1 naam daalo!");
      const badPhone = raw.find(x => x.Phone && x.Phone.length !== 10);
      if (badPhone) return toast(`⚠️ ${badPhone.Name} ka sahi 10-digit WhatsApp number daalo!`);
      state.manualTop3 = raw;
      saveState();
      renderAll();
      const missingCount = raw.filter(x => !x.Phone).length;
      toast(missingCount ? `✅ Top 3 saved (${missingCount} without phone — WA bhejne se pehle number add karein)` : "✅ Top 3 Champions saved & LIVE on Customer Panel!");
    },
    approveReferral(id) {
      const r = state.referrals.find(x => x.ID === id);
      if (!r || r.Status === "Redeemed") return;
      r.Status = "Redeemed";
      if (!r.PointsGiven) {
        r.PointsGiven = true;
        const ownerPh = cleanPhone(r.OwnerPhone);
        const match = [...state.qrLeads, ...state.birthdays, ...state.videos, ...state.lucky].find(x => ownerPh && cleanPhone(x.Phone) === ownerPh && x.InstaID);
        state.lucky.unshift({
          ID: "LD-" + rand4(), Name: r.OwnerName, Phone: ownerPh,
          InstaID: match ? match.InstaID : "", Reason: "Verified Referral (" + r.FriendName + ")", Points: 2, Winner: "No"
        });
      }
      saveState(); renderAll();
      fireConfetti();
      toast("✅ Referral approved! +2 Points added to " + r.OwnerName);
    },
    stampLoyalty(phone) {
      const card = getOrCreateLoyaltyCard(phone);
      const today = isoDate(new Date());
      if (!Array.isArray(card.Stamps)) card.Stamps = [];
      if (card.Stamps.length >= 5) return toast("5/5 Stamps complete! Reward already unlocked.");
      if (card.Stamps.includes(today)) return toast("⚠️ Aaj ka stamp pehle hi lag chuka hai (max 1/day)!");
      card.Stamps.push(today);
      if (card.Stamps.length >= 5 && !card.ClaimCode) {
        card.ClaimCode = "LOY-" + Math.random().toString(36).substring(2, 6).toUpperCase();
        fireConfetti();
        toast("🎉 5/5 Complete! VIP Reward Code: " + card.ClaimCode);
      } else {
        toast(`✅ Stamp ${card.Stamps.length}/5 added for ${card.Name}!`);
      }
      saveState();
      renderLoyaltyViews();
    },
    claimLoyalty(phone) {
      const curMonth = isoDate(new Date()).slice(0, 7);
      const card = (state.loyaltyCards || []).find(c => cleanPhone(c.Phone) === cleanPhone(phone) && c.Month === curMonth);
      if (!card) return;
      card.Claimed = true;
      saveState();
      renderAll();
      toast("🎁 Loyalty reward marked as claimed!");
    },
    markBdayWished(id) {
      const b = state.birthdays.find(x => x.ID === id);
      if (!b) return;
      b.WishedYear = String(new Date().getFullYear());
      saveState();
      renderAll();
      toast(`✅ ${b.Name} marked as wished!`);
    },
    openPending: openAdminPendingModal,
    openSummary: openMonthlySummaryModal,
    openAllCustomers: openAllCustomersModal,
    exportCSV: exportCustomersCSV,
    exportPDF: exportCustomersPDF,
    openModify: openModifyDataModal,
    undoStamp(phone) {
      const curMonth = isoDate(new Date()).slice(0, 7);
      const card = (state.loyaltyCards || []).find(c => cleanPhone(c.Phone) === cleanPhone(phone) && c.Month === curMonth);
      if (!card || !Array.isArray(card.Stamps) || !card.Stamps.length) return toast("No stamps left to remove!");
      card.Stamps.pop();
      if (card.Stamps.length < 5) { card.ClaimCode = ""; card.Claimed = false; }
      saveState(); renderAll(); renderModifyDataModal();
      toast(`↩ Removed 1 stamp! ${card.Name}: ${card.Stamps.length}/5`);
    },
    reactivateCoupon(code) {
      const c = state.coupons.find(x => x.Code === code);
      if (!c) return;
      c.Status = "Active";
      saveState(); renderAll(); renderModifyDataModal();
      toast(`↩ Coupon ${code} restored to Active!`);
    },
    undoVideo(id) {
      const v = state.videos.find(x => x.ID === id);
      if (!v) return;
      if (v.Status === "Shared") {
        v.Status = "Posted";
        if (v.PointsGiven) {
          v.PointsGiven = false;
          const idx = state.lucky.findIndex(l => cleanPhone(l.Phone) === cleanPhone(v.Phone) && l.Reason === "Verified Insta Tag");
          if (idx >= 0) state.lucky.splice(idx, 1);
        }
      } else if (v.Status === "Posted") {
        v.Status = "Pending Post";
      }
      saveState(); renderAll();
      toast(`↩ Reel reverted to ${v.Status}`);
    },
    undoReferral(id) {
      const r = state.referrals.find(x => x.ID === id);
      if (!r || r.Status !== "Redeemed") return;
      r.Status = "Pending Approval";
      if (r.PointsGiven) {
        r.PointsGiven = false;
        const idx = state.lucky.findIndex(l => l.Reason === "Verified Referral (" + r.FriendName + ")");
        if (idx >= 0) state.lucky.splice(idx, 1);
      }
      saveState(); renderAll();
      toast("↩ Referral reverted to Pending!");
    },
    deleteRecord(type, id) {
      if (!Array.isArray(state.archived)) state.archived = [];
      const archive = rec => {
        if (rec) state.archived.unshift({ type, id, record: rec, archivedAt: new Date().toISOString() });
      };
      if (type === "loyalty") {
        const curMonth = isoDate(new Date()).slice(0, 7);
        const target = (state.loyaltyCards || []).find(c => cleanPhone(c.Phone) === cleanPhone(id) && c.Month === curMonth);
        archive(target);
        state.loyaltyCards = (state.loyaltyCards || []).filter(c => !(cleanPhone(c.Phone) === cleanPhone(id) && c.Month === curMonth));
      } else if (type === "coupon") {
        archive(state.coupons.find(c => c.Code === id));
        state.coupons = state.coupons.filter(c => c.Code !== id);
      } else if (type === "ref") {
        archive(state.referrals.find(r => r.ID === id));
        state.referrals = state.referrals.filter(r => r.ID !== id);
      } else if (type === "video") {
        archive(state.videos.find(v => v.ID === id));
        state.videos = state.videos.filter(v => v.ID !== id);
      } else if (type === "bday") {
        archive(state.birthdays.find(b => b.ID === id));
        state.birthdays = state.birthdays.filter(b => b.ID !== id);
      }
      saveState(); renderAll(); renderModifyDataModal();
      toast("🗄 Archived safely (never permanently deleted)!");
    },
    openCustomer360: openCustomer360Modal,
    markCouponUsed(code) {
      const c = state.coupons.find(x => x.Code === code);
      if (!c || c.Status === "Used") return;
      c.Status = "Used";
      saveState();
      renderAll();
      toast(`✅ Coupon ${code} marked as Used!`);
    },
    addQrScan() {
      state.qrScanCount = Number(state.qrScanCount || 0) + 1;
      saveState();
      renderAll();
      toast("+1 QR Scan counted!");
    },
    resetQrScan() {
      state.qrScanCount = 0;
      saveState();
      renderAll();
      toast("QR Scan count reset to 0.");
    },
    clearWinner() {
      state.monthlyWinner = null;
      state.lucky.forEach(x => x.Winner = "No");
      saveState();
      renderAll();
      toast("Winner cleared! Card is locked until next draw.");
    },
    resetTop3() {
      state.manualTop3 = null;
      saveState();
      renderAll();
      toast("Auto points leaderboard restored!");
    },
    unlockWithCode() {
      const curMonth = isoDate(new Date()).slice(0, 7);
      const mw = (state.monthlyWinner && state.monthlyWinner.month === curMonth) ? state.monthlyWinner : null;
      if (!mw) return toast("Abhi is mahine ka winner declare nahi hua!");
      const entered = (document.getElementById("winCodeInput")?.value || "").trim();
      if (!entered || entered.length !== 4) return toast("4-digit code daalo!");
      if (entered === String(mw.accessCode || "")) {
        mw.scratchApproved = true;
        saveState();
        renderHeroWinnerScratch();
        fireConfetti();
        toast("✅ Code Verified! Ab Golden Scratch Card ghis ke gift dekho!");
      } else {
        toast("❌ Galat 4-digit code! Admin se sahi code lo.");
      }
    },
    async pickWinner() {
      const curMonth = isoDate(new Date()).slice(0, 7);
      if (!TRIAL_MODE && state.monthlyWinner && state.monthlyWinner.month === curMonth) {
        return toast(`Is month (${curMonth}) ka winner pehle hi fix hai: ${state.monthlyWinner.Name}! (Max 1/month)`);
      }
      const top3 = getTop3Grouped();
      if (!top3.length) return toast("Abhi koi entries nahi hain!");

      const boxes = [document.getElementById("winnerCust"), document.getElementById("winnerAdmin")].filter(Boolean);
      let ticks = 0;
      const timer = setInterval(() => {
        const sample = top3[ticks % top3.length];
        const preview = `<div class="winner-banner"><div style="font-size:12px;font-weight:800;">🎲 CHECKING TOP 3 CHAMPIONS...</div><div style="font-size:24px;font-weight:900;margin:6px 0;">${esc(sample.Name)}</div><div class="badge b-info">${esc(sample.InstaID || sample.Phone)} • ${sample.Points} pts</div></div>`;
        boxes.forEach(b => b.innerHTML = preview);
        ticks++;
      }, 140);

      setTimeout(async () => {
        clearInterval(timer);
        let winnerCandidate = top3[0];
        const totalWeight = top3.reduce((sum, u) => sum + Math.max(1, Number(u.Points || 1)), 0);
        let roll = Math.random() * totalWeight;
        for (const u of top3) {
          roll -= Math.max(1, Number(u.Points || 1));
          if (roll <= 0) { winnerCandidate = u; break; }
        }
        let finalWinner = {
          month: curMonth,
          Name: winnerCandidate.Name,
          Phone: winnerCandidate.Phone,
          InstaID: winnerCandidate.InstaID,
          Points: winnerCandidate.Points,
          Reasons: winnerCandidate.Reasons.join(", "),
          accessCode: String(Math.floor(1000 + Math.random() * 9000)),
          scratchApproved: false,
          scratched: false,
          DeclaredAt: isoDate(new Date())
        };
        if (isGAS) {
          try {
            const res = await callGAS("pickLuckyWinner", {});
            if (res && res.winner) finalWinner = res.winner;
          } catch (e) {}
        }
        state.monthlyWinner = finalWinner;
        state.lucky.forEach(x => x.Winner = (cleanPhone(x.Phone) === cleanPhone(finalWinner.Phone) ? "WINNER" : "No"));
        saveState(); renderAll();
        fireConfetti();
        toast(`🏆 ${curMonth} Winner: ${finalWinner.Name} (${finalWinner.Points} pts)!`);
      }, 1800);
    },
    nextVideo(id) {
      const v = state.videos.find(x => x.ID === id);
      if (!v || v.Status === "Shared") return;
      if (v.Status === "Pending Post") {
        v.Status = "Posted";
        toast("Marked Posted! Repost check karke Verify dabao");
      } else {
        v.Status = "Shared";
        if (!v.PointsGiven) {
          v.PointsGiven = true;
          state.lucky.unshift({
            ID: "LD-" + rand4(), Name: v.Name, Phone: v.Phone,
            InstaID: v.InstaID, Reason: "Verified Insta Tag", Points: 2, Winner: "No"
          });
          fireConfetti();
          toast("✅ Verified! +2 Points Top 5 mein add ho gaye!");
        }
      }
      saveState(); renderAll();
      syncGAS("updateVideoStatus", { id: v.ID, status: v.Status });
    },
    sendFestivalBlast() {
      const msg = `Festival Special 🎉 SS Mobile Shop pe aapke liye ek Special Festival Gift ready hai! Aaj hi dukaan pe aao & claim karo!`;
      window.open(wa("", msg), "_blank");
    },
    copy(t) { navigator.clipboard?.writeText(t).then(() => toast("Copied! Paste directly 📋")); }
  };

  // =================================================================
  // CONFETTI CELEBRATION
  // =================================================================

  function fireConfetti() {
    const c = document.getElementById("confettiCanvas");
    if (!c) return;
    const ctx = c.getContext("2d");
    c.width = window.innerWidth; c.height = window.innerHeight;
    const colors = ["#38bdf8", "#f59e0b", "#ec4899", "#10b981", "#8b5cf6", "#ffffff"];
    const parts = Array.from({ length: 90 }, () => ({
      x: Math.random() * c.width, y: -20 - Math.random() * 140,
      w: 7 + Math.random() * 6, h: 5 + Math.random() * 6,
      vx: -3 + Math.random() * 6, vy: 3 + Math.random() * 5,
      rot: Math.random() * 360, vr: -6 + Math.random() * 12,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
    let frames = 0;
    (function draw() {
      ctx.clearRect(0, 0, c.width, c.height);
      parts.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.rot += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.color; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      if (++frames < 120) requestAnimationFrame(draw);
      else ctx.clearRect(0, 0, c.width, c.height);
    })();
  }

  // =================================================================
  // HELPERS
  // =================================================================

  function getTodayBirthdays() {
    const mmdd = isoDate(new Date()).slice(-5);
    return state.birthdays.filter(b => b.DOB && String(b.DOB).slice(-5) === mmdd);
  }
  function onSub(id, fn) {
    document.getElementById(id)?.addEventListener("submit", async e => {
      e.preventDefault();
      const form = e.currentTarget;
      if (form.dataset.submitting === "1") return;
      form.dataset.submitting = "1";
      const btn = form.querySelector('button[type="submit"], input[type="submit"]');
      const origHTML = btn ? btn.innerHTML : "";
      if (btn) {
        btn.disabled = true;
        btn.innerHTML = "⏳ Saving...";
      }
      try {
        await fn(e);
      } catch (err) {
        toast((err && err.message) ? err.message : "Something went wrong");
      } finally {
        form.dataset.submitting = "0";
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = origHTML;
        }
      }
    });
  }
  function val(id) { return (document.getElementById(id)?.value || "").trim(); }
  function setTxt(id, v) { const el = document.getElementById(id); if (el) el.textContent = v; }
  function fill(id, html) { const el = document.getElementById(id); if (el) el.innerHTML = html; }
  function rand4() { return Math.floor(1000 + Math.random() * 9000); }
  function cleanPhone(p) { const d = String(p || "").replace(/\D/g, ""); return d.length >= 10 ? d.slice(-10) : d; }
  function cleanInsta(h) { const x = String(h || "").trim().replace(/^@+/, ""); return x ? "@" + x : ""; }
  function makeRef(n, p) { return (String(n || "SS").replace(/[^a-zA-Z]/g, "").slice(0, 4).toUpperCase() || "SS") + cleanPhone(p).slice(-3); }
  function formatMonth(ym) {
    const names = ["JANUARY","FEBRUARY","MARCH","APRIL","MAY","JUNE","JULY","AUGUST","SEPTEMBER","OCTOBER","NOVEMBER","DECEMBER"];
    const parts = String(ym || "").split("-");
    const idx = Number(parts[1]) - 1;
    return (names[idx] && parts[0]) ? `${names[idx]} ${parts[0]}` : String(ym || "");
  }
  function isoDate(d) { return new Date(d).toISOString().split("T")[0]; }
  function addDays(d, n) { const x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function wa(phone, msg) {
    const mapUrl = "https://www.google.com/maps/search/?api=1&query=SS+Mobile+Plot+No+403%2F404+Kalamna+Market+Road+Bharat+Nagar+Nagpur";
    const instaUrl = (typeof state !== "undefined" && state?.config?.INSTAGRAM_URL) || "https://www.instagram.com/ssmobile_official/";
    let fullMsg = String(msg || "");
    const extras = [];
    if (!/maps\.|goo\.gl\/maps/i.test(fullMsg)) extras.push(`📍 Shop Location (Bharat Nagar, Nagpur): ${mapUrl}`);
    if (!/instagram\.com/i.test(fullMsg)) extras.push(`📸 Instagram: ${instaUrl}`);
    if (extras.length) fullMsg = `${fullMsg}\n\n${extras.join("\n")}`;
    const d = String(phone || "").replace(/\D/g, "");
    const base = d ? `https://wa.me/${d.length === 10 ? '91' + d : d}` : "https://wa.me/";
    return `${base}?text=${encodeURIComponent(fullMsg)}`;
  }
  function esc(s) { return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
  function escAttr(s) { return String(s ?? "").replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/\n/g, "\\n"); }
  function compressThumb(dataUrl) {
    return new Promise(resolve => {
      const img = new Image();
      img.onload = () => {
        const maxW = 240;
        const scale = Math.min(1, maxW / img.width);
        const c = document.createElement("canvas");
        c.width = Math.round(img.width * scale);
        c.height = Math.round(img.height * scale);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL("image/jpeg", 0.55));
      };
      img.onerror = () => resolve("");
      img.src = dataUrl;
    });
  }
  function toBase64(f) { return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(f); }); }
  function toast(m) { const t = document.getElementById("toast"); if (!t) return; t.textContent = m; t.classList.add("show"); clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), 1600); }

  document.addEventListener("DOMContentLoaded", init);
})();
