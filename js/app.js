/* Book Store — editorial bookshop: hash router, i18n, theme, cart. No backend, demo data only. */
(function () {
  "use strict";

  var T = {
    ar: {
      skip: "تخطي إلى المحتوى", issue: "العدد ٠١ — القاهرة",
      announce: "توصيل لكل المحافظات — الشحن مجاني على الطلبات فوق 500 جنيه",
      brandSub: "متجر كتب عربي وإنجليزي", searchPh: "ابحث عن كتاب أو مؤلف", cart: "السلة", allCats: "كل الكتب",
      heroKicker: "اختيار المحرر", heroCta: "أضف إلى السلة", heroMore: "تفاصيل الكتاب",
      quotes: [
        "الحارة لا تشبه أحداً، والحارة تشبه الجميع",
        "الذاكرة جسدٌ آخر نلبسه كلما فقدنا شيئاً",
        "نحن نصنع عاداتنا ثم تصنعنا",
        "الكتاب الذي لا يغيّر شيئاً فيك لم تقرأه بعد"
      ],
      bestTitle: "الأكثر مبيعاً", bestSub: "كتب يطلبها القراء هذا الشهر", bestLink: "كل الكتب",
      dealsTitle: "عروض وخصومات", dealsSub: "إصدارات مختارة بسعر أقل", dealsLink: "شاهد كل العروض",
      catTitle: "كل الكتب", catSub: "26 كتاباً في 6 أقسام", allBooks: "كل الكتب", filters: "الفلاتر",
      inStockOnly: "المتوفر فقط", sortBy: "ترتيب", sortDefault: "الأكثر صلة", sortPriceAsc: "السعر: من الأقل",
      sortPriceDesc: "السعر: من الأعلى", sortOff: "أعلى خصم", results: "كتاب", noResults: "لا توجد كتب مطابقة. جرّب كلمة أخرى أو غيّر الفلتر.",
      crumbsHome: "الرئيسية", crumbsBooks: "الكتب", add: "أضف إلى السلة", addShort: "أضف", added: "تمت الإضافة إلى السلة",
      inStock: "متوفر في المخزون", lowStock: "باقي نسخ قليلة", outStock: "غير متوفر حالياً",
      qty: "الكمية", details: "بيانات الكتاب", author: "المؤلف", category: "القسم", pages: "عدد الصفحات",
      isbn: "ISBN", stock: "المخزون", copies: "نسخة", related: "كتب أخرى في نفس القسم",
      cartTitle: "سلة الشراء", cartSub: "الأسعار بالجنيه المصري، والشحن مجاني فوق 500 جنيه",
      cartEmpty: "سلتك فاضية.", cartEmptyCta: "تصفّح الكتب", remove: "حذف", summary: "ملخص الطلب",
      subtotal: "المجموع", shipping: "الشحن", free: "مجاني", total: "الإجمالي", checkout: "إتمام الشراء",
      checkoutNote: "موقع ديمو — لا تتم أي عملية شراء حقيقية.", continue: "متابعة التصفّح",
      footAbout: "متجر كتب عربي وإنجليزي: روايات وتطوير ذات وكتب أطفال وتعليمي ودين وتاريخ، بأسعار بالجنيه المصري.",
      creditLabel: "تصميم وتطوير:", footShop: "المتجر", footHelp: "المساعدة", footContactTitle: "تواصل",
      footShipping: "الشحن والتوصيل", footReturns: "الاستبدال والاسترجاع", footContact: "تواصل معنا",
      footHours: "السبت - الخميس، 10:00-18:00", catNovels: "روايات", catKids: "كتب أطفال", catStudy: "تعليمي",
      disclaimer: "موقع ديمو للعرض فقط — الأسعار والمخزون بيانات تجريبية، ولا تتم أي عمليات شراء حقيقية.",
      egp: "جنيه", off: "خصم", demoCheckout: "ده موقع ديمو، مفيش شراء حقيقي.",
      issueIndex: "فهرس", viewAll: "عرض الكل", closingTitle: "الفهرس كامل", closingSub: "26 كتاباً بالعربية والإنجليزية، مصنّفة في ستة أقسام.",
      closingCta: "تصفّح الفهرس"
    },
    en: {
      skip: "Skip to content", issue: "Issue 01 — Cairo",
      announce: "Delivery to all governorates — free shipping over EGP 500",
      brandSub: "Arabic and English bookshop", searchPh: "Search a book or author", cart: "Cart", allCats: "All books",
      heroKicker: "Editor's pick", heroCta: "Add to cart", heroMore: "Book details",
      quotes: [
        "The alley resembles no one, and it resembles everyone",
        "Memory is another body we put on when we lose something",
        "We make our habits, then our habits make us",
        "A book that changed nothing in you is a book you have not read yet"
      ],
      bestTitle: "Bestsellers", bestSub: "What readers are buying this month", bestLink: "All books",
      dealsTitle: "Deals", dealsSub: "Selected editions at a lower price", dealsLink: "See all deals",
      catTitle: "All books", catSub: "26 books across 6 categories", allBooks: "All books", filters: "Filters",
      inStockOnly: "In stock only", sortBy: "Sort", sortDefault: "Most relevant", sortPriceAsc: "Price: low to high",
      sortPriceDesc: "Price: high to low", sortOff: "Biggest discount", results: "books", noResults: "No matching books. Try another word or clear the filter.",
      crumbsHome: "Home", crumbsBooks: "Books", add: "Add to cart", addShort: "Add", added: "Added to cart",
      inStock: "In stock", lowStock: "Only a few copies left", outStock: "Out of stock",
      qty: "Quantity", details: "Book details", author: "Author", category: "Category", pages: "Pages",
      isbn: "ISBN", stock: "Stock", copies: "copies", related: "More in this category",
      cartTitle: "Your cart", cartSub: "Prices in EGP, free shipping over EGP 500",
      cartEmpty: "Your cart is empty.", cartEmptyCta: "Browse books", remove: "Remove", summary: "Order summary",
      subtotal: "Subtotal", shipping: "Shipping", free: "Free", total: "Total", checkout: "Checkout",
      checkoutNote: "Demo site — no real purchase is made.", continue: "Keep browsing",
      footAbout: "Arabic and English bookshop: novels, self-development, children's books, study, religion and history, priced in EGP.",
      creditLabel: "Design and development:", footShop: "Shop", footHelp: "Help", footContactTitle: "Contact",
      footShipping: "Shipping and delivery", footReturns: "Returns and exchange", footContact: "Contact us",
      footHours: "Sat - Thu, 10:00-18:00", catNovels: "Novels", catKids: "Children", catStudy: "Study",
      disclaimer: "Demo site for presentation only — prices and stock are sample data and no real purchase is made.",
      egp: "EGP", off: "off", demoCheckout: "This is a demo site, there is no real checkout.",
      issueIndex: "Index", viewAll: "View all", closingTitle: "The full index", closingSub: "26 books in Arabic and English, across six sections.",
      closingCta: "Browse the index"
    }
  };

  var LS_THEME = "bookstore-theme", LS_LANG = "bookstore-lang", LS_CART = "bookstore-cart";
  var lang = localStorage.getItem(LS_LANG) || "ar";
  var theme = localStorage.getItem(LS_THEME) === "light" ? "light" : "dark";
  var cart = readCart();
  var state = { q: "", cat: "", inStock: false, sort: "default" };

  Object.assign(T.ar, {
    sample: "اقرأ مقتطف", shelfKicker: "رفّ مختار", pickLabel: "كلمة من المكتبة",
    tabHome: "الرئيسية", tabBooks: "الكتب", tabSearch: "البحث", tabCart: "السلة",
    readerNote: "نبذة الكتاب — المقتطف الكامل غير متاح في هذه النسخة التجريبية.",
    readerSource: "النص الأصلي من", readerArabicOnly: "المقتطف بالعربية الأصلية.",
    pageOf: "صفحة", ofWord: "من", prev: "السابق", next: "التالي", close: "إغلاق"
  });
  Object.assign(T.en, {
    sample: "Read a sample", shelfKicker: "A shelf for you", pickLabel: "Staff note",
    tabHome: "Home", tabBooks: "Books", tabSearch: "Search", tabCart: "Cart",
    readerNote: "Publisher note — the full excerpt is not included in this demo.",
    readerSource: "Original text from", readerArabicOnly: "The excerpt is in the original Arabic.",
    pageOf: "Page", ofWord: "of", prev: "Previous", next: "Next", close: "Close"
  });


  /* If the page still ships the previous markup (a deploy that has not run yet),
     build the current shell in place so the design never depends on the HTML file. */
  function ensureShell() {
    var head = document.querySelector("header");
    if (head && !head.classList.contains("topbar")) {
      head.className = "topbar";
      head.id = "topbar";
      head.innerHTML =
        '<div class="shell topbar-in">' +
          '<a class="brand" href="#/" aria-label="Book Store">' +
            '<span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 5.5h6a2 2 0 0 1 2 2v11a2 2 0 0 0-2-2H4z" fill="currentColor"/><path d="M20 5.5h-5a2 2 0 0 0-2 2v11a2 2 0 0 1 2-2h5z" fill="currentColor" opacity=".45"/></svg></span>' +
            '<span class="brand-name">Book<span>Store</span></span></a>' +
          '<form class="search" id="searchForm" role="search">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.4"/><path d="M15.8 15.8 21 21"/></svg>' +
            '<input id="searchInput" type="search" autocomplete="off" data-i18n-ph="searchPh" placeholder="ابحث عن كتاب أو مؤلف" aria-label="بحث">' +
            '<select id="searchCat" aria-label="القسم"></select></form>' +
          '<div class="topbar-tools">' +
            '<button class="icon-btn lang-switch" id="langSwitch" type="button" aria-label="تبديل اللغة"><span data-lang="ar">ع</span><span data-lang="en">EN</span></button>' +
            '<button class="icon-btn theme-toggle" id="themeToggle" type="button" aria-label="تبديل الوضع الليلي">' +
              '<svg class="ico-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.2 5.2l1.6 1.6M17.2 17.2l1.6 1.6M18.8 5.2l-1.6 1.6M6.8 17.2l-1.6 1.6"/></svg>' +
              '<svg class="ico-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg></button>' +
            '<a class="cart-pill" href="#/cart" aria-label="السلة">' +
              '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h2.2l2.3 10.4h9.3L20 8H7"/><circle cx="10" cy="19" r="1.5"/><circle cx="17" cy="18.5" r="1.5"/></svg>' +
              '<span class="cart-count" id="cartCount">0</span></a>' +
          '</div></div><div class="shell chips" id="chipRow"></div>';
    }
    if (!document.getElementById("tabbar")) {
      var nav = document.createElement("nav");
      nav.className = "tabbar"; nav.id = "tabbar";
      nav.setAttribute("aria-label", "تنقل سريع");
      nav.innerHTML =
        '<a href="#/" data-tab="home"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z"/></svg><span data-i18n="tabHome">الرئيسية</span></a>' +
        '<a href="#/books" data-tab="books"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5h6a2 2 0 0 1 2 2v11a2 2 0 0 0-2-2H4zM20 5.5h-5a2 2 0 0 0-2 2v11a2 2 0 0 1 2-2h5z"/></svg><span data-i18n="tabBooks">الكتب</span></a>' +
        '<button type="button" data-tab="search" id="tabSearch"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.4"/><path d="M15.8 15.8 21 21"/></svg><span data-i18n="tabSearch">البحث</span></button>' +
        '<a href="#/cart" data-tab="cart"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h2.2l2.3 10.4h9.3L20 8H7"/><circle cx="10" cy="19" r="1.5"/><circle cx="17" cy="18.5" r="1.5"/></svg><span data-i18n="tabCart">السلة</span><b class="tab-badge" id="tabCount">0</b></a>';
      document.body.appendChild(nav);
    }
    var foot = document.querySelector("footer");
    if (foot && !foot.querySelector(".foot-brand")) {
      foot.className = "foot";
      foot.innerHTML =
        '<div class="shell foot-in"><div class="foot-brand"><span class="brand-name">Book<span>Store</span></span>' +
        '<p data-i18n="footAbout">متجر كتب عربي وإنجليزي: روايات وتطوير ذات وكتب أطفال وتعليمي ودين وتاريخ، بأسعار بالجنيه المصري.</p>' +
        '<a class="foot-credit" href="https://my-portfolio-gamma-five-35.vercel.app/" target="_blank" rel="noopener"><span data-i18n="creditLabel">تصميم وتطوير:</span> محمد إبراهيم</a></div>' +
        '<div><h4 data-i18n="footShop">المتجر</h4><a href="#/books" data-i18n="allBooks">كل الكتب</a><a href="#/books?cat=novels" data-i18n="catNovels">روايات</a><a href="#/books?cat=kids" data-i18n="catKids">كتب أطفال</a><a href="#/books?cat=study" data-i18n="catStudy">تعليمي</a></div>' +
        '<div><h4 data-i18n="footHelp">المساعدة</h4><a href="#" data-i18n="footShipping">الشحن والتوصيل</a><a href="#" data-i18n="footReturns">الاستبدال والاسترجاع</a><a href="#" data-i18n="footContact">تواصل معنا</a></div>' +
        '<div><h4 data-i18n="footContactTitle">تواصل</h4><a href="mailto:support@bookstore.example">support@bookstore.example</a><a href="tel:0000000010" dir="ltr">0000 0000 010</a><p class="foot-hours" data-i18n="footHours">السبت - الخميس، 10:00-18:00</p></div></div>' +
        '<div class="shell foot-base"><span>Book Store 2026 ©</span><span data-i18n="disclaimer">موقع ديمو للعرض فقط — الأسعار والمخزون بيانات تجريبية، ولا تتم أي عمليات شراء حقيقية.</span></div>';
    }
    if (!document.getElementById("reader")) {
      var rd = document.createElement("div");
      rd.className = "reader"; rd.id = "reader"; rd.hidden = true;
      rd.innerHTML =
        '<div class="reader-panel" role="dialog" aria-modal="true" aria-labelledby="readerTitle">' +
          '<header class="reader-head"><div><h2 id="readerTitle"></h2><p id="readerAuthor"></p></div>' +
            '<button class="reader-close" type="button" id="readerClose" aria-label="إغلاق">' +
              '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header>' +
          '<div class="reader-body"><p class="reader-page" id="readerPage"></p></div>' +
          '<footer class="reader-foot">' +
            '<button class="reader-nav" type="button" id="readerPrev"></button>' +
            '<span class="reader-count" id="readerCount"></span>' +
            '<button class="reader-nav" type="button" id="readerNext"></button>' +
          '</footer>' +
          '<div class="reader-bar"><i id="readerBar"></i></div>' +
          '<p class="reader-src" id="readerSrc"></p>' +
        '</div>';
      document.body.appendChild(rd);
    }
    if (!document.getElementById("toast")) {
      var t2 = document.createElement("div");
      t2.className = "toast"; t2.id = "toast"; t2.setAttribute("role", "status");
      document.body.appendChild(t2);
    }
    document.body.classList.add("app-shell");
  }

  ensureShell();

  function t(k) { return (T[lang] && T[lang][k]) || T.ar[k] || k; }
  function catOf(key) { for (var i = 0; i < CATEGORIES.length; i++) if (CATEGORIES[i].key === key) return CATEGORIES[i]; return CATEGORIES[0]; }
  function book(id) { for (var i = 0; i < BOOKS.length; i++) if (BOOKS[i].id === id) return BOOKS[i]; return null; }
  function title(b) { return lang === "ar" ? b.titleAr : b.titleEn; }
  function author(b) { return lang === "ar" ? b.authorAr : b.authorEn; }
  function desc(b) { return lang === "ar" ? b.descAr : b.descEn; }
  function money(n) { return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(n); }
  function finalPrice(b) { return b.off ? Math.round(b.price * (100 - b.off) / 100) : b.price; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function readCart() {
    try { var c = JSON.parse(localStorage.getItem(LS_CART) || "[]"); return Array.isArray(c) ? c : []; } catch (e) { return []; }
  }
  function saveCart() { localStorage.setItem(LS_CART, JSON.stringify(cart)); paintCount(); }

  function paintCount() {
    var n = 0;
    for (var i = 0; i < cart.length; i++) n += cart[i].qty;
    document.getElementById("cartCount").textContent = n;
    var tb = document.getElementById("tabCount");
    if (tb) tb.textContent = n;
  }

  /* cover with a neutral placeholder fallback (never a fake designed cover) */
  window.coverFail = function (img) {
    var d = document.createElement("div");
    d.className = "ph";
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.innerHTML = '<path d="M4 5h7v15H4zM13 5h7v15h-7z" fill="none" stroke="currentColor" stroke-width="1.5"/>';
    var sp = document.createElement("span");
    sp.textContent = img.getAttribute("data-t") || "";
    d.appendChild(svg); d.appendChild(sp);
    img.parentNode.replaceChild(d, img);
  };

  function coverHtml(b, cls) {
    return '<div class="cover ' + (cls || "") + '"><img src="' + b.cover + '" alt="' + esc(title(b)) +
      '" data-t="' + esc(title(b)) + '" onerror="coverFail(this)"></div>';
  }
  function priceHtml(b, size) {
    return '<span class="price ' + (size || "price-sm") + '">' + money(finalPrice(b)) +
      ' <small>' + t("egp") + '</small></span>' +
      (b.off ? '<span class="price-old num">' + money(b.price) + '</span><span class="off-flag">-' + b.off + '%</span>' : '');
  }

  /* ---------- building blocks ---------- */
  function coverImg(b, cls) {
    return '<img class="' + (cls || "") + '" src="' + b.cover + '" alt="' + esc(title(b)) +
      '" loading="lazy" data-t="' + esc(title(b)) + '" onerror="coverFail(this)">';
  }
  function priceBlock(b) {
    return '<span class="price"><b>' + money(finalPrice(b)) + '<i>' + t("egp") + '</i></b>' +
      (b.off ? '<s>' + money(b.price) + '</s><span class="off">' + t("off") + ' ' + b.off + '%</span>' : '') + '</span>';
  }
  function tile(b) {
    return '<a class="tile" href="#/book/' + b.id + '">' +
      '<span class="tile-cover">' + coverImg(b) + pickCard(b) + '</span>' +
      '<span class="tile-title">' + esc(title(b)) + '</span>' +
      '<span class="tile-author">' + esc(author(b)) + '</span>' +
      '<span class="tile-price">' + priceBlock(b) + '</span></a>';
  }
  function card(b) {
    return '<div class="card">' +
      '<a class="card-cover" href="#/book/' + b.id + '">' + coverImg(b) + '</a>' +
      '<div class="card-body">' +
        '<a class="card-title" href="#/book/' + b.id + '">' + esc(title(b)) + '</a>' +
        '<span class="card-author">' + esc(author(b)) + '</span>' +
        '<div class="card-foot">' + priceBlock(b) +
          '<button class="card-add" type="button" data-add="' + b.id + '" aria-label="' + t("add") + '">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button>' +
        '</div>' +
      '</div></div>';
  }
  /* staff notes: what a bookseller would say about a specific book */
  var PICKS = {
    6:  { ar: "أقصر رواية لمحفوظ تقريبًا: ١٥٨ صفحة", en: "One of Mahfouz's shortest: 158 pages" },
    9:  { ar: "٥٩٢ صفحة، خدها على مهل", en: "592 pages, take it slowly" },
    14: { ar: "٣٢ صفحة، مكتوبة تتقرأ بصوت عالٍ", en: "32 pages, written to be read aloud" },
    25: { ar: "فيه مقتطف حقيقي جوه، اقراه الأول", en: "A real excerpt is inside, read it first" }
  };

  function pickCard(b) {
    var pk = PICKS[b.id];
    if (!pk) return "";
    return '<span class="pick"><i>' + esc(t("pickLabel")) + '</i>' + esc(pk[lang] || pk.ar) + "</span>";
  }

  function secHead(kicker, titleTxt, subTxt, href, linkTxt) {
    return '<div class="sec-head"><div>' +
      (kicker ? '<span class="kicker"><i></i>' + esc(kicker) + '</span>' : '') +
      '<h2>' + esc(titleTxt) + '</h2>' +
      (subTxt ? '<p>' + esc(subTxt) + '</p>' : '') +
      '</div>' + (href ? '<a class="sec-link" href="' + href + '">' + esc(linkTxt) + '</a>' : '') + '</div>';
  }
  /* the cover wall: covers grouped in rows, each row standing on one board */
  function wallCols() {
    var w = window.innerWidth;
    return w >= 1100 ? 7 : w >= 900 ? 5 : 3;
  }
  function wallList() {
    var feat = book(25) || BOOKS[0];
    return BOOKS.filter(function (b) { return b.id !== feat.id; }).slice(0, 14);
  }
  function wallHtml(list) {
    var n = wallCols(), out = "";
    for (var i = 0; i < list.length; i += n) {
      out += '<div class="wrow">' + list.slice(i, i + n).map(function (b) {
        return '<a href="#/book/' + b.id + '">' + coverImg(b) + '</a>';
      }).join("") + '</div>';
    }
    return out;
  }

  function railHtml(list) {
    return '<div class="shelfrow"><div class="rail">' + list.map(tile).join("") + '</div></div>';
  }

  /* the shelf a row of books stands on: one plank per row, pinned to the covers' feet */
  function fitShelves() {
    /* books are cards now: clear any inline sizing a previous shelf layout left behind */
    document.querySelectorAll(".shelfrow").forEach(function (row) {
      row.style.removeProperty("--cap");
      row.querySelectorAll(".tile-cover").forEach(function (c) {
        c.style.removeProperty("padding-top");
        var note = c.querySelector(".pick");
        if (note) note.style.removeProperty("top");
      });
    });
  }
  var fitTimer;
  function scheduleFit() { clearTimeout(fitTimer); fitTimer = setTimeout(fitShelves, 140); }
  window.addEventListener("resize", scheduleFit);
  /* the wall regroups when the row length changes, so one board still runs under a whole row */
  var lastWallCols = wallCols();
  window.addEventListener("resize", function () {
    var n = wallCols();
    if (n === lastWallCols) return;
    lastWallCols = n;
    var box = document.querySelector(".wall-in");
    if (box) box.innerHTML = wallHtml(wallList());
  });
  window.addEventListener("load", scheduleFit);
  /* covers are lazy, so re-stand the books whenever one arrives */
  document.addEventListener("load", function (e) {
    if (e.target && e.target.tagName === "IMG") scheduleFit();
  }, true);

  /* ---------- views ---------- */
  function homeView() {
    var feat = book(25) || BOOKS[0];
    var wall = wallList();
    var novels = BOOKS.filter(function (b) { return b.cat === "novels"; });
    var self = BOOKS.filter(function (b) { return b.cat === "self"; });
    var kids = BOOKS.filter(function (b) { return b.cat === "kids"; });
    var best = BOOKS.slice().sort(function (a, b) { return b.off - a.off; }).slice(0, 8);
    var deals = BOOKS.filter(function (b) { return b.off >= 20; }).slice(0, 10);

    return '<section class="feature" data-accent="1"><div class="shell feature-in">' +
      '<figure class="feature-fig"><a href="#/book/' + feat.id + '">' + coverImg(feat, "cover-lg") + '</a></figure>' +
      '<div class="feature-txt">' +
        '<span class="feature-bigtype" aria-hidden="true">' + esc(feat.titleAr.split(":")[1] || feat.titleAr) + '</span>' +
        '<span class="kicker"><i></i>' + esc(t("heroKicker")) + '</span>' +
        '<h1>' + esc(title(feat)) + '</h1>' +
        '<p class="feature-author">' + esc(author(feat)) + ' — ' + esc(catOf(feat.cat)[lang]) + '</p>' +
        '<p class="feature-lede">' + esc(desc(feat)) + '</p>' +
        '<div class="feature-actions">' +
          '<button class="btn btn-primary" type="button" data-read="' + feat.id + '">' + esc(t("sample")) + '</button>' +
          '<button class="btn btn-soft" type="button" data-add="' + feat.id + '">' + esc(t("heroCta")) + '</button>' +
        '</div>' + priceBlock(feat) +
      '</div></div></section>' +

      '<section class="wall rv"><div class="wall-in">' +
        wallHtml(wall) +
      '</div></section>' +

      '<section class="sec" data-accent="2"><div class="shell">' +
        secHead(t("shelfKicker"), t("catNovels"), novels.length + " " + t("results"), "#/books?cat=novels", t("viewAll")) +
        railHtml(novels) + '</div></section>' +

      '<section class="sec" data-accent="3"><div class="shell">' +
        secHead(t("shelfKicker"), catOf("self")[lang], self.length + " " + t("results"), "#/books?cat=self", t("viewAll")) +
        railHtml(self) + '</div></section>' +

      '<section class="sec" data-accent="4"><div class="shell">' +
        secHead(t("shelfKicker"), catOf("kids")[lang], kids.length + " " + t("results"), "#/books?cat=kids", t("viewAll")) +
        railHtml(kids) + '</div></section>' +

      '<section class="sec" data-accent="5"><div class="shell">' +
        secHead(t("bestSub"), t("bestTitle"), "", "#/books", t("bestLink")) +
        '<div class="grid">' + best.map(card).join("") + '</div></div></section>' +

      '<section class="sec" data-accent="6"><div class="shell">' +
        secHead(t("dealsSub"), t("dealsTitle"), "", "#/books?sort=off", t("dealsLink")) +
        railHtml(deals) + '</div></section>' +

      '<section class="closing"><div class="shell"><div class="closing-in rv"><div>' +
        '<h2>' + esc(t("closingTitle")) + '</h2><p>' + esc(t("closingSub")) + '</p></div>' +
        '<a class="btn btn-primary" href="#/books">' + esc(t("closingCta")) + '</a>' +
      '</div></div></section>';
  }

  function filtered() {
    var out = BOOKS.slice();
    if (state.cat) out = out.filter(function (b) { return b.cat === state.cat; });
    if (state.inStock) out = out.filter(function (b) { return b.stock > 0; });
    if (state.q) {
      var q = state.q.toLowerCase();
      out = out.filter(function (b) {
        return (b.titleAr + " " + b.titleEn + " " + b.authorAr + " " + b.authorEn).toLowerCase().indexOf(q) !== -1;
      });
    }
    if (state.sort === "price-asc") out.sort(function (a, b) { return finalPrice(a) - finalPrice(b); });
    else if (state.sort === "price-desc") out.sort(function (a, b) { return finalPrice(b) - finalPrice(a); });
    else if (state.sort === "off") out.sort(function (a, b) { return b.off - a.off; });
    return out;
  }

  function booksView() {
    var list = filtered();
    var counts = {};
    BOOKS.forEach(function (b) { counts[b.cat] = (counts[b.cat] || 0) + 1; });
    var head = state.cat ? catOf(state.cat)[lang] : t("catTitle");
    var sub = state.q ? '"' + state.q + '"' : t("catSub");

    return '<div class="shell cat-page"><header class="cat-head"><div>' +
      '<h1>' + esc(head) + '</h1><p>' + esc(sub) + '</p></div>' +
      '<span class="resultline">' + list.length + ' / ' + BOOKS.length + '</span></header>' +

      '<div class="filterbar"><div class="filtergroup">' +
        '<button class="chip' + (state.cat ? "" : " is-on") + '" type="button" data-cat="">' + esc(t("allBooks")) + ' (' + BOOKS.length + ')</button>' +
        CATEGORIES.map(function (c) {
          return '<button class="chip' + (state.cat === c.key ? " is-on" : "") + '" type="button" data-cat="' + c.key + '">' +
            esc(c[lang]) + ' (' + (counts[c.key] || 0) + ')</button>';
        }).join("") +
      '</div><div class="filtertools">' +
        '<label class="check"><input type="checkbox" id="inStock"' + (state.inStock ? " checked" : "") + '> ' + esc(t("inStockOnly")) + '</label>' +
        '<select class="sortsel" id="sortSel" aria-label="' + esc(t("sortBy")) + '">' +
          [["default", t("sortDefault")], ["price-asc", t("sortPriceAsc")], ["price-desc", t("sortPriceDesc")], ["off", t("sortOff")]].map(function (o) {
            return '<option value="' + o[0] + '"' + (state.sort === o[0] ? " selected" : "") + '>' + esc(o[1]) + '</option>';
          }).join("") +
        '</select></div></div>' +

      (list.length ? '<div class="grid">' + list.map(card).join("") + '</div>'
                   : '<div class="empty"><p>' + esc(t("noResults")) + '</p><a class="btn btn-ghost" href="#/books">' + esc(t("allBooks")) + '</a></div>') +
      '</div>';
  }

  function bookView(id) {
    var b = book(id);
    if (!b) return '<div class="shell empty"><p>' + esc(t("noResults")) + '</p><a class="btn btn-ghost" href="#/books">' + esc(t("allBooks")) + '</a></div>';
    var related = BOOKS.filter(function (x) { return x.cat === b.cat && x.id !== b.id; }).slice(0, 8);
    var stockTxt = b.stock <= 0 ? t("outStock") : (b.stock < 8 ? t("lowStock") + " — " + b.stock + " " + t("copies") : t("inStock"));
    var stockCls = b.stock <= 0 ? "out" : (b.stock < 8 ? "low" : "ok");

    return '<div class="shell book-page"><nav class="crumbs"><a href="#/">' + esc(t("crumbsHome")) + '</a><span>/</span>' +
      '<a href="#/books">' + esc(t("crumbsBooks")) + '</a><span>/</span><span>' + esc(title(b)) + '</span></nav>' +
      '<div class="book">' +
        '<figure class="book-fig">' + coverImg(b, "cover-lg") + '</figure>' +
        '<div class="book-txt">' +
          '<span class="kicker"><i></i>' + esc(catOf(b.cat)[lang]) + '</span>' +
          '<h1>' + esc(title(b)) + '</h1>' +
          '<p class="book-author">' + esc(author(b)) + '</p>' +
          '<div class="book-price"><b>' + money(finalPrice(b)) + '<i>' + t("egp") + '</i></b>' +
            (b.off ? '<s>' + money(b.price) + '</s><span class="off">' + t("off") + ' ' + b.off + '%</span>' : '') + '</div>' +
          '<p class="stock ' + stockCls + '">' + esc(stockTxt) + '</p>' +
          '<div class="buy-row">' +
            '<div class="qty"><button type="button" data-q="-1" aria-label="-">−</button>' +
            '<input id="qty" value="1" inputmode="numeric" aria-label="' + esc(t("qty")) + '">' +
            '<button type="button" data-q="1" aria-label="+">+</button></div>' +
            '<button class="btn btn-primary" type="button" data-add="' + b.id + '" data-qty-src="qty">' + esc(t("add")) + '</button>' +
            '<button class="btn btn-soft" type="button" data-read="' + b.id + '">' + esc(t("sample")) + '</button>' +
          '</div>' +
          '<p class="book-desc">' + esc(desc(b)) + '</p>' +
          '<dl class="specs">' +
            '<div class="spec"><dt>' + esc(t("author")) + '</dt><dd class="ar">' + esc(author(b)) + '</dd></div>' +
            '<div class="spec"><dt>' + esc(t("category")) + '</dt><dd class="ar">' + esc(catOf(b.cat)[lang]) + '</dd></div>' +
            '<div class="spec"><dt>' + esc(t("pages")) + '</dt><dd>' + b.pages + '</dd></div>' +
            '<div class="spec"><dt>' + esc(t("isbn")) + '</dt><dd>' + esc(b.isbn) + '</dd></div>' +
          '</dl>' +
        '</div></div>' +
      '<section class="sec"><div>' + secHead("", t("related"), "", "#/books?cat=" + b.cat, t("viewAll")) + railHtml(related) + '</div></section>' +
      '</div>';
  }

  function cartView() {
    if (!cart.length) {
      return '<div class="shell cart-page"><h1>' + esc(t("cartTitle")) + '</h1>' +
        '<div class="empty"><p>' + esc(t("cartEmpty")) + '</p><a class="btn btn-primary" href="#/books">' + esc(t("cartEmptyCta")) + '</a></div></div>';
    }
    var sub = 0;
    var lines = cart.map(function (line) {
      var b = book(line.id);
      if (!b) return "";
      var p = finalPrice(b);
      sub += p * line.qty;
      return '<div class="cart-line">' +
        '<a href="#/book/' + b.id + '">' + coverImg(b) + '</a>' +
        '<div><a class="cl-t" href="#/book/' + b.id + '">' + esc(title(b)) + '</a><div class="cl-a">' + esc(author(b)) + '</div></div>' +
        '<div class="qty"><button type="button" data-cq="' + b.id + '" data-d="-1" aria-label="-">−</button>' +
          '<input value="' + line.qty + '" readonly aria-label="' + esc(t("qty")) + '">' +
          '<button type="button" data-cq="' + b.id + '" data-d="1" aria-label="+">+</button></div>' +
        '<span class="cl-p">' + money(p * line.qty) + ' ' + t("egp") + '</span>' +
        '<button class="cart-del" type="button" data-del="' + b.id + '" aria-label="' + esc(t("remove")) + '">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
        '</div>';
    }).join("");
    var ship = sub >= 500 || sub === 0 ? 0 : 40;

    return '<div class="shell cart-page"><h1>' + esc(t("cartTitle")) + '</h1><p class="page-sub">' + esc(t("cartSub")) + '</p>' +
      '<div class="cart"><div class="cart-lines">' + lines + '</div>' +
      '<aside class="summary"><h2>' + esc(t("summary")) + '</h2>' +
        '<div class="sum-row"><span>' + esc(t("subtotal")) + '</span><span>' + money(sub) + ' ' + t("egp") + '</span></div>' +
        '<div class="sum-row"><span>' + esc(t("shipping")) + '</span><span>' + (ship ? money(ship) + " " + t("egp") : t("free")) + '</span></div>' +
        '<div class="sum-row total"><span>' + esc(t("total")) + '</span><span>' + money(sub + ship) + ' ' + t("egp") + '</span></div>' +
        '<button class="btn btn-primary" id="checkoutBtn" type="button">' + esc(t("checkout")) + '</button>' +
        '<p class="sum-note">' + esc(t("checkoutNote")) + '</p></aside></div></div>';
  }

  /* ---------- motion ---------- */
  function revealAll() {
    var els = document.querySelectorAll(".rv:not(.in)");
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: .06 });
    els.forEach(function (el) { io.observe(el); });
  }

  var topEl = document.getElementById("topbar");
  window.addEventListener("scroll", function () {
    topEl.classList.toggle("is-stuck", window.scrollY > 8);
  }, { passive: true });

  var tabSearch = document.getElementById("tabSearch");
  if (tabSearch) tabSearch.addEventListener("click", function () {
    var inp = document.getElementById("searchInput");
    inp.focus(); inp.select();
    if (window.scrollY > 4) window.scrollTo({ top: 0, behavior: "smooth" });
  });


  /* ---------- reading view ---------- */
  var readerState = { id: null, pages: [], page: 0 };

  function paginate(text) {
    var words = text.split(/\s+/), pages = [], cur = "";
    var budget = 430;
    for (var i = 0; i < words.length; i++) {
      if ((cur + " " + words[i]).length > budget && cur.length > 120) { pages.push(cur.trim()); cur = words[i]; }
      else cur = cur ? cur + " " + words[i] : words[i];
    }
    if (cur.trim()) pages.push(cur.trim());
    return pages.length ? pages : [text];
  }

  function openReader(id) {
    var b = book(id);
    if (!b) return;
    var el = document.getElementById("reader");
    var text = b.sampleAr || desc(b);
    readerState.id = id;
    readerState.pages = paginate(text);
    readerState.page = 0;
    document.getElementById("readerTitle").textContent = title(b);
    document.getElementById("readerAuthor").textContent = author(b);
    document.getElementById("readerSrc").innerHTML = b.sampleAr
      ? esc(t("readerSource")) + ' <a href="' + b.sampleUrl + '" target="_blank" rel="noopener">' + esc(b.sampleSrc) + "</a>" +
        (lang === "en" ? " · " + esc(t("readerArabicOnly")) : "")
      : esc(t("readerNote"));
    el.hidden = false;
    document.body.classList.add("is-reading");
    paintReader();
    var c = document.getElementById("readerClose");
    if (c) c.focus();
  }

  function paintReader() {
    var st = readerState, n = st.pages.length;
    document.getElementById("readerPage").textContent = st.pages[st.page];
    document.getElementById("readerCount").textContent = t("pageOf") + " " + (st.page + 1) + " " + t("ofWord") + " " + n;
    var prev = document.getElementById("readerPrev"), next = document.getElementById("readerNext");
    prev.textContent = "→ " + t("prev");
    next.textContent = t("next") + " ←";
    prev.disabled = st.page === 0;
    next.disabled = st.page >= n - 1;
    document.getElementById("readerBar").style.width = ((st.page + 1) / n * 100) + "%";
  }

  function stepReader(d) {
    var st = readerState;
    var p = Math.min(Math.max(st.page + d, 0), st.pages.length - 1);
    if (p !== st.page) { st.page = p; paintReader(); }
  }

  function closeReader() {
    var el = document.getElementById("reader");
    if (el) el.hidden = true;
    document.body.classList.remove("is-reading");
    readerState.id = null;
  }

  document.addEventListener("click", function (e) {
    var t1 = e.target.closest ? e.target.closest("[data-read]") : null;
    if (t1) { e.preventDefault(); openReader(parseInt(t1.getAttribute("data-read"), 10)); return; }
    var cl = e.target.closest ? e.target.closest("#readerClose, #readerPrev, #readerNext, #reader") : null;
    if (!cl) return;
    if (cl.id === "readerClose" || cl.id === "reader") closeReader();
    else if (cl.id === "readerPrev") stepReader(-1);
    else if (cl.id === "readerNext") stepReader(1);
  });

  document.addEventListener("keydown", function (e) {
    var el = document.getElementById("reader");
    if (!el || el.hidden) return;
    if (e.key === "Escape") closeReader();
    else if (e.key === "ArrowLeft") stepReader(1);
    else if (e.key === "ArrowRight") stepReader(-1);
  });

  /* ---------- cover tilt ---------- */
  var TILT = window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
             !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function bindTilt() {
    if (!TILT) return;
    document.querySelectorAll(".tile-cover, .card-cover, .feature-fig a, .book-fig img").forEach(function (el) {
      if (el.dataset.tilt) return;
      el.dataset.tilt = "1";
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        var dx = (e.clientX - r.left) / r.width - .5;
        var dy = (e.clientY - r.top) / r.height - .5;
        el.style.transform = "perspective(760px) rotateY(" + (dx * 7).toFixed(2) + "deg) rotateX(" + (-dy * 7).toFixed(2) + "deg) translateY(-6px)";
      });
      el.addEventListener("pointerleave", function () { el.style.transform = ""; });
    });
  }

  /* ---------- render ---------- */
  function render() {
    var h = location.hash.replace(/^#/, "") || "/";
    var path = h.split("?")[0], qs = h.split("?")[1] || "";
    var app = document.getElementById("app");

    if (path.indexOf("/books") === 0) {
      state.q = ""; state.cat = ""; state.inStock = false; state.sort = "default";
      qs.split("&").forEach(function (p) {
        var kv = p.split("=");
        if (kv[0] === "cat") state.cat = decodeURIComponent(kv[1] || "");
        if (kv[0] === "q") state.q = decodeURIComponent(kv[1] || "");
        if (kv[0] === "sort") state.sort = decodeURIComponent(kv[1] || "default");
      });
      app.innerHTML = booksView(); bindCatalogue();
    } else if (path.indexOf("/book/") === 0) {
      app.innerHTML = bookView(parseInt(path.split("/")[2], 10)); bindBook();
    } else if (path.indexOf("/cart") === 0) {
      app.innerHTML = cartView(); bindCart();
    } else {
      app.innerHTML = homeView();
    }
    paintCount(); paintChips();
    revealAll();
    bindTilt();
    fitShelves();
    window.scrollTo(0, 0);
  }

  function paintChips() {
    var row = document.getElementById("chipRow");
    var h = location.hash.replace(/^#/, "");
    var active = "";
    var m = h.match(/cat=([a-z]+)/);
    if (m) active = m[1];
    row.innerHTML = '<a class="chip' + (active ? "" : " is-on") + '" href="#/books">' + t("allBooks") + '</a>' +
      CATEGORIES.map(function (c) {
        return '<a class="chip' + (active === c.key ? " is-on" : "") + '" href="#/books?cat=' + c.key + '">' + c[lang] + '</a>';
      }).join("");
    paintTabs();
    syncChipsFade();
  }

  function syncChipsFade() {
    var row = document.getElementById("chipRow");
    if (!row) return;
    row.classList.toggle("is-scrollable", row.scrollWidth - row.clientWidth > 2);
  }
  window.addEventListener("resize", syncChipsFade);

  function paintTabs() {
    var h = location.hash.replace(/^#/, "") || "/";
    var key = h.indexOf("/books") === 0 ? "books" : (h.indexOf("/cart") === 0 ? "cart" : "home");
    document.querySelectorAll("#tabbar [data-tab]").forEach(function (el) {
      el.classList.toggle("is-on", el.getAttribute("data-tab") === key);
    });
  }

  function bindCatalogue() {
    var app = document.getElementById("app");
    app.querySelectorAll("[data-cat]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var c = btn.getAttribute("data-cat");
        location.hash = c ? "#/books?cat=" + c : "#/books";
        render();
      });
    });
    var chk = document.getElementById("inStock");
    if (chk) chk.addEventListener("change", function () { state.inStock = chk.checked; app.innerHTML = booksView(); bindCatalogue(); });
    var sel = document.getElementById("sortSel");
    if (sel) sel.addEventListener("change", function () { state.sort = sel.value; app.innerHTML = booksView(); bindCatalogue(); });
  }

  function bindBook() {
    var app = document.getElementById("app");
    app.querySelectorAll("[data-q]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var inp = document.getElementById("qty");
        var v = parseInt(inp.value, 10) || 1;
        v += parseInt(btn.getAttribute("data-q"), 10);
        if (v < 1) v = 1;
        if (v > 20) v = 20;
        inp.value = v;
      });
    });
  }

  function bindCart() {
    var app = document.getElementById("app");
    app.querySelectorAll("[data-cq]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = parseInt(btn.getAttribute("data-cq"), 10);
        var d = parseInt(btn.getAttribute("data-d"), 10);
        for (var i = 0; i < cart.length; i++) if (cart[i].id === id) {
          cart[i].qty += d;
          if (cart[i].qty < 1) cart.splice(i, 1);
          break;
        }
        saveCart(); app.innerHTML = cartView(); bindCart();
      });
    });
    app.querySelectorAll("[data-del]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = parseInt(btn.getAttribute("data-del"), 10);
        cart = cart.filter(function (l) { return l.id !== id; });
        saveCart(); app.innerHTML = cartView(); bindCart();
      });
    });
    var co = document.getElementById("checkoutBtn");
    if (co) co.addEventListener("click", function () { toast(t("demoCheckout")); });
  }

  function toast(msg) {
    var el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("is-on");
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.classList.remove("is-on"); }, 2200);
  }

  function addToCart(id, qty) {
    var found = null;
    for (var i = 0; i < cart.length; i++) if (cart[i].id === id) found = cart[i];
    if (found) found.qty += qty; else cart.push({ id: id, qty: qty });
    saveCart();
    toast(t("added"));
  }

  document.addEventListener("click", function (e) {
    var btn = e.target.closest ? e.target.closest("[data-add]") : null;
    if (!btn) return;
    e.preventDefault();
    var id = parseInt(btn.getAttribute("data-add"), 10);
    var qty = 1;
    var src = btn.getAttribute("data-qty-src");
    if (src) {
      var inp = document.getElementById(src);
      qty = Math.max(1, parseInt(inp && inp.value, 10) || 1);
    }
    addToCart(id, qty);
  });

  function paintTheme() {
    document.documentElement.setAttribute("data-theme", theme);
    var tc = document.querySelector('meta[name="theme-color"]');
    if (tc) tc.setAttribute("content", theme === "dark" ? "#141110" : "#faf6ef");
  }

  function applyChrome() {
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    paintTheme();
    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) { el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph"))); });
    document.querySelectorAll(".lang-switch span").forEach(function (sp) {
      sp.classList.toggle("is-on", sp.getAttribute("data-lang") === lang);
    });
    document.title = lang === "ar" ? "Book Store — متجر كتب عربي وإنجليزي" : "Book Store — Arabic and English bookshop";
  }

  document.getElementById("themeToggle").addEventListener("click", function () {
    theme = theme === "dark" ? "light" : "dark";
    localStorage.setItem(LS_THEME, theme);
    paintTheme();
  });

  document.getElementById("langSwitch").addEventListener("click", function () {
    lang = lang === "ar" ? "en" : "ar";
    localStorage.setItem(LS_LANG, lang);
    applyChrome(); render();
  });

  var sel = document.getElementById("searchCat");
  sel.innerHTML = '<option value="">' + t("allCats") + '</option>' +
    CATEGORIES.map(function (c) { return '<option value="' + c.key + '">' + c[lang] + '</option>'; }).join("");

  document.getElementById("searchForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var q = document.getElementById("searchInput").value.trim();
    var c = sel.value;
    var parts = [];
    if (q) parts.push("q=" + encodeURIComponent(q));
    if (c) parts.push("cat=" + c);
    location.hash = "#/books" + (parts.length ? "?" + parts.join("&") : "");
  });

  window.addEventListener("hashchange", render);

  applyChrome();
  render();
})();
