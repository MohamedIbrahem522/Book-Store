/* Book Store — storefront app: hash router, i18n, theme, cart. No backend, demo data only. */
(function () {
  "use strict";

  var T = {
    ar: {
      skip: "تخطي إلى المحتوى", announce: "توصيل لكل المحافظات — الشحن مجاني على الطلبات فوق 500 جنيه",
      brandSub: "متجر كتب", searchPh: "ابحث عن كتاب أو مؤلف", cart: "السلة", allCats: "كل الأقسام",
      heroKicker: "اختيار المحرر", heroCta: "أضف إلى السلة", heroMore: "تفاصيل الكتاب",
      bestTitle: "الأكثر مبيعاً", bestSub: "كتب يطلبها القراء هذا الشهر", bestLink: "كل الكتب",
      dealsTitle: "عروض وخصومات", dealsSub: "خصومات على إصدارات مختارة", dealsLink: "شاهد كل العروض",
      catTitle: "كل الكتب", catSub: "26 كتاباً في 6 أقسام", allBooks: "كل الكتب", filters: "الفلاتر",
      inStockOnly: "المتوفر فقط", sortBy: "ترتيب", sortDefault: "الأكثر صلة", sortPriceAsc: "السعر: من الأقل",
      sortPriceDesc: "السعر: من الأعلى", sortOff: "أعلى خصم", results: "نتيجة", noResults: "لا توجد كتب مطابقة. جرّب كلمة أخرى أو غيّر الفلتر.",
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
      egp: "جنيه", off: "خصم", demoCheckout: "ده موقع ديمو، مفيش شراء حقيقي."
    },
    en: {
      skip: "Skip to content", announce: "Delivery to all governorates — free shipping over EGP 500",
      brandSub: "Book shop", searchPh: "Search a book or author", cart: "Cart", allCats: "All categories",
      heroKicker: "Editor's pick", heroCta: "Add to cart", heroMore: "Book details",
      bestTitle: "Bestsellers", bestSub: "What readers are buying this month", bestLink: "All books",
      dealsTitle: "Deals and discounts", dealsSub: "Selected editions at a lower price", dealsLink: "See all deals",
      catTitle: "All books", catSub: "26 books across 6 categories", allBooks: "All books", filters: "Filters",
      inStockOnly: "In stock only", sortBy: "Sort", sortDefault: "Most relevant", sortPriceAsc: "Price: low to high",
      sortPriceDesc: "Price: high to low", sortOff: "Biggest discount", results: "results", noResults: "No matching books. Try another word or clear the filter.",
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
      egp: "EGP", off: "off", demoCheckout: "This is a demo site, there is no real checkout."
    }
  };

  var LS_THEME = "bookstore-theme", LS_LANG = "bookstore-lang", LS_CART = "bookstore-cart";
  var lang = localStorage.getItem(LS_LANG) || "ar";
  var theme = localStorage.getItem(LS_THEME) || "light";
  var cart = readCart();
  var state = { q: "", cat: "", inStock: false, sort: "default" };

  function t(k) { return (T[lang] && T[lang][k]) || T.ar[k] || k; }
  function catOf(key) { for (var i = 0; i < CATEGORIES.length; i++) if (CATEGORIES[i].key === key) return CATEGORIES[i]; return CATEGORIES[0]; }
  function book(id) { for (var i = 0; i < BOOKS.length; i++) if (BOOKS[i].id === id) return BOOKS[i]; return null; }
  function title(b) { return lang === "ar" ? b.titleAr : b.titleEn; }
  function author(b) { return lang === "ar" ? b.authorAr : b.authorEn; }
  function desc(b) { return lang === "ar" ? b.descAr : b.descEn; }
  function money(n) { return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(n); }
  function finalPrice(b) { return b.off ? Math.round(b.price * (100 - b.off) / 100) : b.price; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  function readCart() {
    try { var c = JSON.parse(localStorage.getItem(LS_CART) || "[]"); return Array.isArray(c) ? c : []; } catch (e) { return []; }
  }
  function saveCart() { localStorage.setItem(LS_CART, JSON.stringify(cart)); paintCount(); }

  function paintCount() {
    var n = 0;
    for (var i = 0; i < cart.length; i++) n += cart[i].qty;
    document.getElementById("cartCount").textContent = n;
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

  function coverHtml(b, boxClass) {
    return '<div class="' + boxClass + '">' +
      '<img src="' + b.cover + '" alt="' + esc(title(b)) + '" data-t="' + esc(title(b)) + '" onerror="coverFail(this)">' +
      (b.off ? '<span class="badge">-' + b.off + '%</span>' : '') + '</div>';
  }

  function priceHtml(b, cls) {
    var p = finalPrice(b);
    return '<span class="' + (cls || "card-price") + '">' +
      '<span class="price">' + money(p) + ' <small>' + t("egp") + '</small></span>' +
      (b.off ? '<span class="price-old">' + money(b.price) + '</span>' : '') + '</span>';
  }

  function cardHtml(b) {
    return '<a class="card" href="#/book/' + b.id + '">' + coverHtml(b, "card-cover") +
      '<p class="card-cat">' + esc(catOf(b.cat)[lang]) + '</p>' +
      '<h3 class="card-title">' + esc(title(b)) + '</h3>' +
      '<p class="card-author">' + esc(author(b)) + '</p>' +
      '<div class="card-foot">' + priceHtml(b) +
      '<button class="add-mini" type="button" data-add="' + b.id + '" aria-label="' + t("add") + '">' + t("addShort") + '</button></div></a>';
  }

  function dealHtml(b) {
    return '<a class="deal" href="#/book/' + b.id + '">' + coverHtml(b, "deal-cover") +
      '<div class="deal-body"><h3 class="deal-title">' + esc(title(b)) + '</h3>' +
      '<p class="deal-author">' + esc(author(b)) + '</p>' +
      '<div class="deal-price"><span class="price">' + money(finalPrice(b)) + ' <small>' + t("egp") + '</small></span>' +
      '<span class="price-old">' + money(b.price) + '</span></div></div></a>';
  }

  /* ---------- views ---------- */
  function heroHtml() {
    var b = book(24);
    return '<section class="hero"><div class="hero-card">' +
      '<div class="hero-cover"><img src="' + b.cover + '" alt="' + esc(title(b)) + '" data-t="' + esc(title(b)) + '" onerror="coverFail(this)"></div>' +
      '<div class="hero-body"><span class="hero-kicker">' + t("heroKicker") + '</span>' +
      '<h1 class="hero-title">' + esc(title(b)) + '</h1>' +
      '<p class="hero-author">' + esc(author(b)) + ' · ' + esc(catOf(b.cat)[lang]) + '</p>' +
      '<p class="hero-desc">' + esc(desc(b)) + '</p>' +
      '<div class="hero-meta"><span class="price">' + money(finalPrice(b)) + ' <small>' + t("egp") + '</small></span>' +
      '<span class="price-old">' + money(b.price) + '</span>' +
      (b.off ? '<span class="save">' + t("off") + ' ' + b.off + '%</span>' : '') + '</div>' +
      '<div class="hero-cta"><button class="btn btn-primary" type="button" data-add="' + b.id + '">' + t("heroCta") + '</button>' +
      '<a class="btn btn-ghost" href="#/book/' + b.id + '">' + t("heroMore") + '</a></div></div></div></section>';
  }

  function homeView() {
    var best = [7, 12, 24, 3, 9, 20, 13, 23].map(book).filter(Boolean);
    var deals = BOOKS.filter(function (b) { return b.off >= 20; });
    return heroHtml() +
      '<section class="sec"><div class="sec-head"><div><h2 class="sec-title">' + t("bestTitle") + '</h2>' +
      '<p class="sec-sub">' + t("bestSub") + '</p></div><a class="sec-link" href="#/books">' + t("bestLink") + ' ←</a></div>' +
      '<div class="grid">' + best.map(cardHtml).join("") + '</div></section>' +
      '<section class="sec"><div class="sec-head"><div><h2 class="sec-title">' + t("dealsTitle") + '</h2>' +
      '<p class="sec-sub">' + t("dealsSub") + '</p></div><a class="sec-link" href="#/books?sort=off">' + t("dealsLink") + ' ←</a></div>' +
      '<div class="deals">' + deals.map(dealHtml).join("") + '</div></section>' +
      '<section class="sec"><div class="sec-head"><div><h2 class="sec-title">' + t("catTitle") + '</h2>' +
      '<p class="sec-sub">' + t("catSub") + '</p></div><a class="sec-link" href="#/books">' + t("bestLink") + ' ←</a></div>' +
      '<div class="grid">' + BOOKS.slice(0, 8).map(cardHtml).join("") + '</div></section>';
  }

  function filtered() {
    var out = BOOKS.slice();
    if (state.cat) out = out.filter(function (b) { return b.cat === state.cat; });
    if (state.inStock) out = out.filter(function (b) { return b.stock > 0; });
    if (state.q) {
      var q = state.q.toLowerCase();
      out = out.filter(function (b) {
        return (b.titleAr + " " + b.titleEn + " " + b.authorAr + " " + b.authorEn + " " + b.isbn).toLowerCase().indexOf(q) >= 0;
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
    var filters = '<aside class="filters"><h3>' + t("filters") + '</h3><div class="filter-list">' +
      '<button type="button" data-cat="" class="' + (state.cat ? "" : "is-on") + '"><span>' + t("allCats") + '</span><span class="n">' + BOOKS.length + '</span></button>' +
      CATEGORIES.map(function (c) {
        return '<button type="button" data-cat="' + c.key + '" class="' + (state.cat === c.key ? "is-on" : "") + '"><span>' + c[lang] + '</span><span class="n">' + (counts[c.key] || 0) + '</span></button>';
      }).join("") + '</div>' +
      '<label class="check"><input type="checkbox" id="inStock"' + (state.inStock ? " checked" : "") + '> ' + t("inStockOnly") + '</label></aside>';

    return '<div class="crumbs"><a href="#/">' + t("crumbsHome") + '</a> <span>/</span> <span>' + t("crumbsBooks") + '</span></div>' +
      '<h1 class="page-title">' + (state.cat ? catOf(state.cat)[lang] : t("catTitle")) + '</h1>' +
      '<p class="page-sub">' + list.length + ' ' + t("results") + (state.q ? ' — "' + esc(state.q) + '"' : '') + '</p>' +
      '<div class="cat-layout">' + filters + '<div>' +
      '<div class="toolbar"><span class="count">' + list.length + ' / ' + BOOKS.length + '</span>' +
      '<select id="sortSel">' +
      [["default", t("sortDefault")], ["price-asc", t("sortPriceAsc")], ["price-desc", t("sortPriceDesc")], ["off", t("sortOff")]].map(function (o) {
        return '<option value="' + o[0] + '"' + (state.sort === o[0] ? " selected" : "") + '>' + o[1] + '</option>';
      }).join("") + '</select></div>' +
      (list.length ? '<div class="grid">' + list.map(cardHtml).join("") + '</div>' : '<div class="empty">' + t("noResults") + '</div>') +
      '</div></div>';
  }

  function bookView(id) {
    var b = book(id);
    if (!b) return '<div class="empty">' + t("noResults") + '</div>';
    var related = BOOKS.filter(function (x) { return x.cat === b.cat && x.id !== b.id; }).slice(0, 4);
    var stockLine = b.stock === 0 ? '<p class="stock low">' + t("outStock") + '</p>' :
      '<p class="stock' + (b.stock < 10 ? " low" : "") + '">' + (b.stock < 10 ? t("lowStock") : t("inStock")) + ' — ' + b.stock + ' ' + t("copies") + '</p>';
    return '<div class="crumbs"><a href="#/">' + t("crumbsHome") + '</a> <span>/</span> <a href="#/books">' + t("crumbsBooks") + '</a> <span>/</span> <a href="#/books?cat=' + b.cat + '">' + catOf(b.cat)[lang] + '</a></div>' +
      '<div class="book"><div class="book-cover"><img src="' + b.cover + '" alt="' + esc(title(b)) + '" data-t="' + esc(title(b)) + '" onerror="coverFail(this)"></div>' +
      '<div class="book-info"><h1>' + esc(title(b)) + '</h1>' +
      '<p class="byline">' + esc(author(b)) + ' · ' + esc(catOf(b.cat)[lang]) + '</p>' +
      '<p class="desc">' + esc(desc(b)) + '</p>' +
      '<div class="book-buy"><div class="book-price-row"><span class="price">' + money(finalPrice(b)) + ' <small>' + t("egp") + '</small></span>' +
      (b.off ? '<span class="price-old">' + money(b.price) + '</span><span class="save">' + t("off") + ' ' + b.off + '%</span>' : '') + '</div>' +
      stockLine +
      '<div class="buy-row"><div class="qty"><button type="button" data-q="-1">−</button><input id="qty" type="text" value="1" inputmode="numeric" aria-label="' + t("qty") + '"><button type="button" data-q="1">+</button></div>' +
      '<button class="btn btn-primary" type="button" data-add="' + b.id + '" data-qty-src="qty">' + t("add") + '</button></div></div>' +
      '<table class="spec"><caption class="sr-only">' + t("details") + '</caption>' +
      '<tr><th>' + t("author") + '</th><td>' + esc(author(b)) + '</td></tr>' +
      '<tr><th>' + t("category") + '</th><td>' + esc(catOf(b.cat)[lang]) + '</td></tr>' +
      '<tr><th>' + t("pages") + '</th><td>' + b.pages + '</td></tr>' +
      '<tr><th>' + t("isbn") + '</th><td>' + esc(b.isbn) + '</td></tr>' +
      '<tr><th>' + t("stock") + '</th><td>' + b.stock + ' ' + t("copies") + '</td></tr></table>' +
      '</div></div>' +
      (related.length ? '<section class="sec"><div class="sec-head"><h2 class="sec-title">' + t("related") + '</h2></div>' +
        '<div class="grid">' + related.map(cardHtml).join("") + '</div></section>' : '');
  }

  function cartView() {
    if (!cart.length) return '<h1 class="page-title">' + t("cartTitle") + '</h1><div class="empty"><p>' + t("cartEmpty") + '</p><a class="btn btn-primary" href="#/books">' + t("cartEmptyCta") + '</a></div>';
    var sub = 0;
    var lines = cart.map(function (line) {
      var b = book(line.id); if (!b) return "";
      var p = finalPrice(b) * line.qty; sub += p;
      return '<div class="cart-line"><div class="thumb"><img src="' + b.cover + '" alt="' + esc(title(b)) + '" data-t="' + esc(title(b)) + '" onerror="coverFail(this)"></div>' +
        '<div><h4>' + esc(title(b)) + '</h4><p class="meta">' + esc(author(b)) + '</p>' +
        '<div class="qty" style="margin-top:6px"><button type="button" data-cq="' + b.id + '" data-d="-1">−</button>' +
        '<input type="text" value="' + line.qty + '" readonly aria-label="' + t("qty") + '">' +
        '<button type="button" data-cq="' + b.id + '" data-d="1">+</button></div></div>' +
        '<div style="text-align:end"><div class="line-price">' + money(p) + ' ' + t("egp") + '</div>' +
        '<button class="link-x" type="button" data-del="' + b.id + '">' + t("remove") + '</button></div></div>';
    }).join("");
    var ship = sub >= 500 ? 0 : 50;
    return '<div class="crumbs"><a href="#/">' + t("crumbsHome") + '</a> <span>/</span> <span>' + t("cartTitle") + '</span></div>' +
      '<h1 class="page-title">' + t("cartTitle") + '</h1><p class="page-sub">' + t("cartSub") + '</p>' +
      '<div class="cart-layout"><div class="cart-list">' + lines + '</div>' +
      '<aside class="summary"><h3>' + t("summary") + '</h3>' +
      '<div class="sum-row"><span>' + t("subtotal") + '</span><span>' + money(sub) + ' ' + t("egp") + '</span></div>' +
      '<div class="sum-row"><span>' + t("shipping") + '</span><span>' + (ship ? money(ship) + ' ' + t("egp") : t("free")) + '</span></div>' +
      '<div class="sum-row total"><span>' + t("total") + '</span><span>' + money(sub + ship) + ' ' + t("egp") + '</span></div>' +
      '<button class="btn btn-primary btn-block" type="button" id="checkoutBtn" style="margin-top:6px">' + t("checkout") + '</button>' +
      '<p class="sec-sub" style="margin-top:10px">' + t("checkoutNote") + '</p></aside></div>';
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
    window.scrollTo(0, 0);
  }

  function paintChips() {
    var row = document.getElementById("chipRow");
    var h = location.hash.replace(/^#/, "");
    var active = "";
    var m = h.match(/cat=([a-z]+)/);
    if (m) active = m[1];
    row.innerHTML = '<a class="chip' + (active ? "" : " is-on") + '" href="#/books">' + t("allCats") + '</a>' +
      CATEGORIES.map(function (c) {
        return '<a class="chip' + (active === c.key ? " is-on" : "") + '" href="#/books?cat=' + c.key + '">' + c[lang] + '</a>';
      }).join("");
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

  /* global click: add-to-cart buttons */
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

  /* header controls */
  function applyChrome() {
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    document.documentElement.setAttribute("data-theme", theme);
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
    document.documentElement.setAttribute("data-theme", theme);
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
