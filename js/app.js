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
  function pad(n) { return (n < 10 ? "0" : "") + n; }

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
  function secTop(num, titleTxt, subTxt, linkHref, linkTxt) {
    return '<div class="sec-top"><span class="sec-num">' + num + '</span>' +
      '<div class="sec-head-txt"><h2 class="sec-title">' + titleTxt + '</h2>' +
      (subTxt ? '<p class="sec-sub">' + subTxt + '</p>' : '') + '</div>' +
      (linkHref ? '<a class="link" href="' + linkHref + '">' + linkTxt + ' →</a>' : '') + '</div>';
  }

  function rowsHtml(list) {
    return '<div class="rows">' + list.map(function (b, i) {
      return '<a class="row" href="#/book/' + b.id + '">' +
        '<span class="row-n num">' + pad(i + 1) + '</span>' +
        '<span><span class="row-title">' + esc(title(b)) + '</span>' +
        '<span class="row-meta">' + esc(author(b)) + ' — ' + esc(catOf(b.cat)[lang]) + '</span></span>' +
        '<span class="row-end">' + priceHtml(b) + '</span></a>';
    }).join("") + '</div>';
  }

  function indexHtml(list, startAt) {
    return '<div class="index">' + list.map(function (b, i) {
      return '<div class="index-row">' +
        '<span class="index-n num">' + pad((startAt || 0) + i + 1) + '</span>' +
        '<a class="index-cover" href="#/book/' + b.id + '"><img src="' + b.cover + '" alt="' + esc(title(b)) +
          '" data-t="' + esc(title(b)) + '" onerror="coverFail(this)"></a>' +
        '<div><a class="index-title" href="#/book/' + b.id + '">' + esc(title(b)) + '</a>' +
        '<p class="index-author">' + esc(author(b)) + '</p></div>' +
        '<span class="index-cat">' + esc(catOf(b.cat)[lang]) + '</span>' +
        '<span class="index-price">' + priceHtml(b) + '</span>' +
        '<button class="index-add" type="button" data-add="' + b.id + '" aria-label="' + t("add") + '">+ ' + t("addShort") + '</button>' +
        '</div>';
    }).join("") + '</div>';
  }

  function railItem(b) {
    return '<a class="rail-item" href="#/book/' + b.id + '">' + coverHtml(b) +
      '<h3>' + esc(title(b)) + '</h3><p>' + esc(author(b)) + '</p>' +
      '<div class="rail-foot">' + priceHtml(b) + '</div></a>';
  }

  /* ---------- views ---------- */
  function heroHtml() {
    var b = book(24);
    return '<section class="hero"><div class="shell hero-in">' +
      '<div class="hero-copy"><div class="hero-kicker"><span class="label label-accent">' + t("heroKicker") + '</span>' +
      '<span class="label">' + esc(catOf(b.cat)[lang]) + ' — ' + pad(b.id) + '</span></div>' +
      '<h1 class="display">' + esc(title(b)) + '</h1>' +
      '<p class="hero-lede">' + esc(desc(b)) + '</p>' +
      '<div class="hero-meta">' + priceHtml(b, "price-lg") + '</div>' +
      '<div class="hero-cta"><button class="btn btn-solid" type="button" data-add="' + b.id + '">' + t("heroCta") + '</button>' +
      '<a class="link" href="#/book/' + b.id + '">' + t("heroMore") + ' →</a></div></div>' +
      '<figure class="hero-figure">' + coverHtml(b) +
      '<figcaption><span class="label">' + esc(author(b)) + '</span><span class="label num">' + b.pages + ' p</span></figcaption></figure>' +
      '</div></section>';
  }

  function marqueeHtml() {
    var q = T[lang].quotes || T.ar.quotes;
    var one = q.map(function (s) { return '<span>' + esc(s) + '</span>'; }).join("");
    return '<div class="marquee"><div class="marquee-in">' + one + one + '</div></div>';
  }

  function categorySec(num, key, opts) {
    var list = BOOKS.filter(function (b) { return b.cat === key; });
    var lead = list[0], rest = list.slice(1);
    var c = catOf(key);
    var inner;
    if (opts === "rev") {
      inner = '<div class="spread spread-rev"><div>' + rowsHtml(rest) + '</div>' +
        '<figure class="spread-figure">' + coverHtml(lead) +
        '<figcaption><span class="label">' + esc(author(lead)) + '</span><span class="label num">' + lead.pages + ' p</span></figcaption></figure></div>';
    } else {
      inner = '<div class="spread"><figure class="spread-figure">' + coverHtml(lead) +
        '<figcaption><span class="label">' + esc(author(lead)) + '</span><span class="label num">' + lead.pages + ' p</span></figcaption></figure>' +
        '<div>' + rowsHtml(rest) + '</div></div>';
    }
    return '<section class="sec"><div class="shell">' +
      secTop(num, c[lang], list.length + " " + t("results"), "#/books?cat=" + key, t("viewAll")) + inner + '</div></section>';
  }

  function homeView() {
    var best = [7, 12, 24, 3, 9, 20, 13, 23].map(book).filter(Boolean);
    var deals = BOOKS.filter(function (b) { return b.off >= 20; }).slice(0, 4);
    var kids = BOOKS.filter(function (b) { return b.cat === "kids"; });
    return heroHtml() + marqueeHtml() +
      categorySec("01", "novels") +
      categorySec("02", "self", "rev") +
      '<section class="sec"><div class="shell">' +
        secTop("03", catOf("kids")[lang], kids.length + " " + t("results"), "#/books?cat=kids", t("viewAll")) +
        '<div class="rail">' + kids.map(railItem).join("") + '</div></div></section>' +
      '<section class="sec"><div class="shell">' +
        secTop("04", t("bestTitle"), t("bestSub"), "#/books", t("bestLink")) +
        indexHtml(best, 0) + '</div></section>' +
      '<section class="sec"><div class="shell">' +
        secTop("05", t("dealsTitle"), t("dealsSub"), "#/books?sort=off", t("dealsLink")) +
        '<div class="rail">' + deals.map(railItem).join("") + '</div></div></section>' +
      '<section class="sec closing"><div class="shell closing-in">' +
        '<div><span class="label">' + t("issueIndex") + '</span>' +
        '<h2 class="display display-sm">' + t("closingTitle") + '</h2>' +
        '<p class="hero-lede">' + t("closingSub") + '</p></div>' +
        '<a class="btn btn-solid" href="#/books">' + t("closingCta") + '</a>' +
      '</div></section>';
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
    var filters = '<div class="filtergroup">' +
      '<button type="button" data-cat="" class="fbtn' + (state.cat ? "" : " is-on") + '">' + t("allCats") +
      '<span class="n num">' + BOOKS.length + '</span></button>' +
      CATEGORIES.map(function (c) {
        return '<button type="button" data-cat="' + c.key + '" class="fbtn' + (state.cat === c.key ? " is-on" : "") + '">' + c[lang] +
          '<span class="n num">' + (counts[c.key] || 0) + '</span></button>';
      }).join("") + '</div>';

    return '<div class="shell"><div class="page-head"><div class="crumbs"><a href="#/">' + t("crumbsHome") + '</a><span>/</span><span>' + t("crumbsBooks") + '</span></div>' +
      '<h1 class="page-title">' + (state.cat ? catOf(state.cat)[lang] : t("catTitle")) + '</h1>' +
      '<p class="page-sub">' + list.length + ' ' + t("results") + (state.q ? ' — "' + esc(state.q) + '"' : '') + '</p></div>' +
      '<div class="filterbar">' + filters +
      '<div class="filtertools"><label class="check"><input type="checkbox" id="inStock"' + (state.inStock ? " checked" : "") + '> ' + t("inStockOnly") + '</label>' +
      '<select class="sortsel" id="sortSel" aria-label="' + t("sortBy") + '">' +
      [["default", t("sortDefault")], ["price-asc", t("sortPriceAsc")], ["price-desc", t("sortPriceDesc")], ["off", t("sortOff")]].map(function (o) {
        return '<option value="' + o[0] + '"' + (state.sort === o[0] ? " selected" : "") + '>' + o[1] + '</option>';
      }).join("") + '</select></div></div>' +
      '<div class="resultline"><span>' + t("issueIndex") + '</span><span class="num">' + list.length + ' / ' + BOOKS.length + '</span></div>' +
      (list.length ? indexHtml(list, 0) : '<div class="empty">' + t("noResults") + '</div>') +
      '</div>';
  }

  function bookView(id) {
    var b = book(id);
    if (!b) return '<div class="shell"><div class="empty">' + t("noResults") + '</div></div>';
    var related = BOOKS.filter(function (x) { return x.cat === b.cat && x.id !== b.id; }).slice(0, 4);
    var stockLine = b.stock === 0 ? '<p class="stock low">' + t("outStock") + '</p>' :
      '<p class="stock' + (b.stock < 10 ? " low" : "") + '">' + (b.stock < 10 ? t("lowStock") : t("inStock")) + ' — <span class="num">' + b.stock + '</span> ' + t("copies") + '</p>';
    return '<div class="shell"><div class="page-head"><div class="crumbs"><a href="#/">' + t("crumbsHome") + '</a><span>/</span><a href="#/books">' + t("crumbsBooks") + '</a><span>/</span><a href="#/books?cat=' + b.cat + '">' + catOf(b.cat)[lang] + '</a></div></div>' +
      '<div class="book"><figure class="book-figure">' + coverHtml(b) +
      '<figcaption><span class="label num">' + esc(b.isbn) + '</span><span class="label num">' + b.pages + ' p</span></figcaption></figure>' +
      '<div><span class="label label-accent">' + esc(catOf(b.cat)[lang]) + '</span>' +
      '<h1>' + esc(title(b)) + '</h1>' +
      '<p class="byline">' + esc(author(b)) + ' <span>— ' + esc(catOf(b.cat)[lang]) + '</span></p>' +
      '<p class="desc">' + esc(desc(b)) + '</p>' +
      '<div class="buy"><div class="buy-price">' + priceHtml(b, "price-lg") + '</div>' + stockLine +
      '<div class="buy-row"><div class="qty"><button type="button" data-q="-1" aria-label="−">−</button>' +
      '<input id="qty" type="text" value="1" inputmode="numeric" aria-label="' + t("qty") + '">' +
      '<button type="button" data-q="1" aria-label="+">+</button></div>' +
      '<button class="btn btn-solid" type="button" data-add="' + b.id + '" data-qty-src="qty">' + t("add") + '</button></div></div>' +
      '<table class="spec"><caption class="sr-only">' + t("details") + '</caption>' +
      '<tr><th>' + t("author") + '</th><td>' + esc(author(b)) + '</td></tr>' +
      '<tr><th>' + t("category") + '</th><td>' + esc(catOf(b.cat)[lang]) + '</td></tr>' +
      '<tr><th>' + t("pages") + '</th><td class="num">' + b.pages + '</td></tr>' +
      '<tr><th>' + t("isbn") + '</th><td class="num">' + esc(b.isbn) + '</td></tr>' +
      '<tr><th>' + t("stock") + '</th><td class="num">' + b.stock + '</td></tr></table>' +
      '</div></div>' +
      (related.length ? '<section class="sec"><div class="sec-top"><span class="sec-num">—</span>' +
        '<div class="sec-head-txt"><h2 class="sec-title">' + t("related") + '</h2></div>' +
        '<a class="link" href="#/books?cat=' + b.cat + '">' + t("viewAll") + ' →</a></div>' +
        '<div class="rail">' + related.map(railItem).join("") + '</div></section>' : '') +
      '</div>';
  }

  function cartView() {
    if (!cart.length) return '<div class="shell"><div class="page-head"><h1 class="page-title">' + t("cartTitle") + '</h1></div>' +
      '<div class="empty"><p>' + t("cartEmpty") + '</p><p style="margin-top:18px"><a class="btn btn-solid" href="#/books">' + t("cartEmptyCta") + '</a></p></div></div>';
    var sub = 0;
    var lines = cart.map(function (line) {
      var b = book(line.id); if (!b) return "";
      var p = finalPrice(b) * line.qty; sub += p;
      return '<div class="cart-line">' + coverHtml(b) +
        '<div><h4>' + esc(title(b)) + '</h4><p class="meta">' + esc(author(b)) + '</p>' +
        '<div class="qty"><button type="button" data-cq="' + b.id + '" data-d="-1" aria-label="−">−</button>' +
        '<input type="text" value="' + line.qty + '" readonly aria-label="' + t("qty") + '">' +
        '<button type="button" data-cq="' + b.id + '" data-d="1" aria-label="+">+</button></div></div>' +
        '<div class="cart-end"><div class="line-price">' + money(p) + ' ' + t("egp") + '</div>' +
        '<button class="link-x" type="button" data-del="' + b.id + '">' + t("remove") + '</button></div></div>';
    }).join("");
    var ship = sub >= 500 ? 0 : 50;
    return '<div class="shell"><div class="page-head"><div class="crumbs"><a href="#/">' + t("crumbsHome") + '</a><span>/</span><span>' + t("cartTitle") + '</span></div>' +
      '<h1 class="page-title">' + t("cartTitle") + '</h1><p class="page-sub">' + t("cartSub") + '</p></div>' +
      '<div class="cart"><div>' + lines + '</div>' +
      '<aside class="summary"><h3>' + t("summary") + '</h3>' +
      '<div class="sum-row"><span>' + t("subtotal") + '</span><span>' + money(sub) + ' ' + t("egp") + '</span></div>' +
      '<div class="sum-row"><span>' + t("shipping") + '</span><span>' + (ship ? money(ship) + ' ' + t("egp") : t("free")) + '</span></div>' +
      '<div class="sum-row total"><span>' + t("total") + '</span><span>' + money(sub + ship) + ' ' + t("egp") + '</span></div>' +
      '<button class="btn btn-solid btn-block" type="button" id="checkoutBtn">' + t("checkout") + '</button>' +
      '<p class="note">' + t("checkoutNote") + '</p></aside></div></div>';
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
    row.innerHTML = '<a class="' + (active ? "" : "is-on") + '" href="#/books">' + t("allBooks") + '</a>' +
      CATEGORIES.map(function (c) {
        return '<a class="' + (active === c.key ? "is-on" : "") + '" href="#/books?cat=' + c.key + '">' + c[lang] + '</a>';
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
