/* Book Store demo: static front end, no backend. */
(function () {
  "use strict";

  var T = {
    ar: {
      dir: "rtl", langLabel: "AR",
      util: ["الدفع عند الاستلام في القاهرة والجيزة", "التوصيل في 2–4 أيام عمل", "متجر ديمو — مفيش أوردرات ولا دفع"],
      tagline: "كتب عربية وإنجليزية",
      searchPlaceholder: "ابحث عن كتاب، مؤلف، أو قسم",
      search: "بحث",
      allCats: "كل الأقسام",
      cart: "السلة",
      demo: "ديمو",
      menu: "الأقسام",
      deals: "عروض الأسبوع",
      seeAll: "شوف الكل",
      shopByCat: "تسوّق بالأقسام",
      inStock: "متوفر دلوقتي",
      allN: function (n) { return "كل الـ" + n + " كتاب"; },
      itemsN: function (n) { return n + " كتاب"; },
      addToCart: "أضف للسلة",
      outOfStock: "غير متوفر",
      inStockN: function (n) { return "متوفر (" + n + ")"; },
      lowStock: function (n) { return "آخر " + n + " نسخ"; },
      currency: "جنيه",
      inst: function (n) { return "أو 3 × " + n + " جنيه"; },
      off: function (p) { return "-" + p + "%"; },
      home: "الرئيسية",
      catalogue: "الكتب",
      allBooks: "كل الكتب",
      catSub: function (n) { return n + " كتاب في 6 أقسام · الأسعار بالجنيه المصري"; },
      filters: "فلتر النتائج",
      searchLabel: "بحث",
      searchHint: "اسم الكتاب أو المؤلف",
      category: "القسم",
      avail: "التوفر",
      availOnly: "المتوفر بس",
      sort: "ترتيب",
      sortOpts: ["الأنسب", "السعر: من الأقل للأعلى", "السعر: من الأعلى للأقل", "أكبر خصم"],
      results: function (n) { return n + " كتاب"; },
      forQ: function (q) { return " لـ “" + q + "”"; },
      empty: "مفيش كتب مطابقة للفلتر ده. جرّب تشيل البحث.",
      author: "المؤلف",
      pages: "عدد الصفحات",
      category2: "القسم",
      code: "كود الكتاب",
      stock: "المخزون",
      stockCount: function (n) { return n + " نسخة"; },
      noneInStock: "مفيش مخزون",
      description: "عن الكتاب",
      backToCat: "رجوع للكتب",
      addQty: "الكمية",
      detailNote: "ديمو: مفيش أوردر ومفيش دفع. البيانات والأسعار للعرض بس.",
      notFound: "الكتاب مش موجود",
      notFoundBody: "الكتاب ده مش في كتالوج الديمو.",
      cartTitle: "سلة المشتريات",
      cartDemo: "سلة ديمو: مفيش أوردر ومفيش دفع.",
      cartEmpty: "السلة فاضية.",
      cartEmptyCta: "اتفرج على الكتب",
      remove: "شيل",
      summary: "ملخص الأوردر",
      subtotal: "الإجمالي الفرعي",
      delivery: "التوصيل",
      deliveryNa: "مش متاح في الديمو",
      total: "الإجمالي",
      keepShopping: "كمّل تسوّق",
      checkout: "إتمام الشراء (متوقف في الديمو)",
      qty: "الكمية",
      trust: [["توصيل 2–4 أيام", "القاهرة والجيزة وباقي المحافظات"], ["استرجاع 14 يوم", "الكتب المقفولة بس"], ["دفع عند الاستلام", "متاح في القاهرة والجيزة"], ["أرصدة مخزون حقيقية", "زي ما هي في الكتالوج"]],
      footAbout: function (n) { return "متجر كتب ديمو: " + n + " كتاب عربي وإنجليزي بأسعار بالجنيه المصري، واجهة عربية وإنجليزية. ديمو بس."; },
      footCols: ["تسوّق", "مساعدة", "تواصل"],
      footHelp: ["عن الديمو", "كل الكتب", "سياسة الاسترجاع", "مواعيد التوصيل"],
      footContact: ["السبت–الخميس، 10:00–20:00", "القاهرة، مصر", "واتساب (ديمو بس)"],
      footLegal: "كلام التوصيل والاسترجاع للتوضيح بس ومش سياسة حقيقية · التقسيط تقديري",
      credit: "تصميم وتطوير:",
      creditName: "محمد إبراهيم",
      themeLight: "نهاري", themeDark: "ليلي", themeAria: "تغيير شكل الموقع",
      footDemo: "ديمو بس — مفيش حسابات، مفيش دفع، ومفيش أوردرات.",
      added: "اتضاف للسلة"
    },
    en: {
      dir: "ltr", langLabel: "EN",
      util: ["Cash on delivery in Cairo and Giza", "Delivery in 2–4 working days", "Demo store — nothing is ordered"],
      tagline: "Arabic and English books",
      searchPlaceholder: "Search a book, author or category",
      search: "Search",
      allCats: "All categories",
      cart: "Cart",
      demo: "demo",
      menu: "Categories",
      deals: "This week's deals",
      seeAll: "See all",
      shopByCat: "Shop by category",
      inStock: "In stock now",
      allN: function (n) { return "All " + n + " books"; },
      itemsN: function (n) { return n + " books"; },
      addToCart: "Add to cart",
      outOfStock: "Out of stock",
      inStockN: function (n) { return "In stock (" + n + ")"; },
      lowStock: function (n) { return "Only " + n + " left"; },
      currency: "EGP",
      inst: function (n) { return "3 × " + n + " EGP"; },
      off: function (p) { return "-" + p + "%"; },
      home: "Home",
      catalogue: "Books",
      allBooks: "All books",
      catSub: function (n) { return n + " books across 6 categories · prices in EGP"; },
      filters: "Filters",
      searchLabel: "Search",
      searchHint: "Book title or author",
      category: "Category",
      avail: "Availability",
      availOnly: "In stock only",
      sort: "Sort",
      sortOpts: ["Recommended", "Price: low to high", "Price: high to low", "Biggest discount"],
      results: function (n) { return n + " books"; },
      forQ: function (q) { return " for “" + q + "”"; },
      empty: "No books match these filters. Try clearing the search.",
      author: "Author",
      pages: "Pages",
      category2: "Category",
      code: "Book code",
      stock: "Stock",
      stockCount: function (n) { return n + " copies"; },
      noneInStock: "None in stock",
      description: "About this book",
      backToCat: "Back to books",
      addQty: "Quantity",
      detailNote: "Demo: nothing is ordered and no payment is taken. Data and prices are for display only.",
      notFound: "Book not found",
      notFoundBody: "That book is not in the demo catalogue.",
      cartTitle: "Your cart",
      cartDemo: "Demo cart: nothing is ordered and no payment is taken.",
      cartEmpty: "Your cart is empty.",
      cartEmptyCta: "Browse books",
      remove: "Remove",
      summary: "Order summary",
      subtotal: "Subtotal",
      delivery: "Delivery",
      deliveryNa: "Not available in demo",
      total: "Total",
      keepShopping: "Keep shopping",
      checkout: "Checkout (off in this demo)",
      qty: "Quantity",
      trust: [["Delivery in 2–4 days", "Cairo, Giza and nationwide"], ["14-day returns", "Unopened books only"], ["Cash on delivery", "Cairo and Giza"], ["Real stock counts", "As listed in the catalogue"]],
      footAbout: function (n) { return "A demo bookshop: " + n + " Arabic and English books priced in EGP, with an Arabic and an English interface. Demo only."; },
      footCols: ["Shop", "Help", "Contact"],
      footHelp: ["About this demo", "All books", "Returns policy", "Delivery times"],
      footContact: ["Sun–Thu, 10:00–20:00", "Cairo, Egypt", "WhatsApp (demo only)"],
      footLegal: "Demo copy: delivery and returns lines are illustrative, not a real policy · instalments are estimates",
      credit: "Designed and built by",
      creditName: "Mohamed Ibrahem",
      themeLight: "Light", themeDark: "Dark", themeAria: "Switch theme",
      footDemo: "Demo only — no accounts, no payments, nothing is ordered.",
      added: "Added to cart"
    }
  };

  var state = {
    lang: localStorage.getItem("bookstore-lang") === "en" ? "en" : "ar",
    theme: localStorage.getItem("bookstore-theme") === "dark" ? "dark" : "light",
    cart: JSON.parse(localStorage.getItem("bookstore-cart") || "[]"),
    filters: { q: "", cat: "all", stock: false, sort: "featured" }
  };

  function t() { return T[state.lang]; }
  function byId(id) { return BOOKS.filter(function (b) { return b.id === Number(id); })[0]; }
  function money(n) { return n.toLocaleString("en-US"); }
  function listPrice(b) { return b.off ? Math.round(b.price / (1 - b.off)) : null; }
  function offPct(b) { return b.off ? Math.round(b.off * 100) : 0; }
  function inst(b) { return Math.round(b.price / 3); }
  function catOf(key) { return CATS.filter(function (c) { return c.key === key; })[0] || CATS[0]; }
  function primaryTitle(b) { return state.lang === "ar" ? b.ar : b.en; }
  function secondaryTitle(b) { return state.lang === "ar" ? b.en : b.ar; }
  function primaryAuthor(b) { return state.lang === "ar" ? b.authorAr : b.authorEn; }
  function secondaryAuthor(b) { return state.lang === "ar" ? b.authorEn : b.authorAr; }

  function saveCart() {
    localStorage.setItem("bookstore-cart", JSON.stringify(state.cart));
    paintCount();
  }
  function cartCount() { return state.cart.reduce(function (n, l) { return n + l.qty; }, 0); }
  function addToCart(id, qty) {
    var line = state.cart.filter(function (l) { return l.id === id; })[0];
    if (line) line.qty += qty || 1;
    else state.cart.push({ id: id, qty: qty || 1 });
    saveCart();
    toast(t().added + ": " + primaryTitle(byId(id)));
  }
  function setQty(id, qty) {
    state.cart = state.cart.map(function (l) {
      return l.id === id ? { id: id, qty: Math.max(1, qty) } : l;
    });
    saveCart();
    render();
  }
  function removeLine(id) {
    state.cart = state.cart.filter(function (l) { return l.id !== id; });
    saveCart();
    render();
  }
  function paintCount() {
    var el = document.getElementById("cart-count");
    if (el) {
      var n = cartCount();
      el.textContent = n;
      el.hidden = n === 0;
    }
  }

  var toastTimer = null;
  function toast(msg) {
    var box = document.getElementById("toast");
    box.textContent = msg;
    box.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { box.classList.remove("show"); }, 2600);
  }

  /* ---------- cover art: typographic tiles, no images ---------- */
  function cover(b, size) {
    var c = catOf(b.cat);
    var title = state.lang === "ar" ? b.ar : b.en;
    var variant = "v" + (b.id % 5);
    return '<div class="cover cover--' + c.key + " " + variant + (size === "lg" ? " cover--lg" : "") + '">' +
      '<span class="cover-spine"></span>' +
      '<span class="cover-frame">' +
      '<span class="cover-rule"></span>' +
      '<span class="cover-title">' + esc(title) + "</span>" +
      '<span class="cover-rule cover-rule--short"></span>' +
      '<span class="cover-author">' + esc(primaryAuthor(b)) + "</span>" +
      "</span>" +
      '<span class="cover-imprint">' + esc(c[state.lang]) + " · " + (state.lang === "ar" ? "ديمو" : "demo") + "</span>" +
      "</div>";
  }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  /* ---------- price block ---------- */
  function priceBlock(b) {
    var T2 = t();
    var old = listPrice(b);
    return '<div class="price">' +
      (old ? '<span class="price-old"><bdi dir="ltr">' + money(old) + "</bdi> " + T2.currency + "</span>" : "") +
      '<span class="price-now">' + money(b.price) + " <small>" + T2.currency + "</small></span>" +
      '<span class="price-inst">' + T2.inst(money(inst(b))) + "</span>" +
      "</div>";
  }

  function card(b) {
    var T2 = t();
    return '<article class="book-card">' +
      '<a class="book-link" href="#/book/' + b.id + '">' + cover(b) +
      (b.off ? '<span class="badge-off">' + T2.off(offPct(b)) + "</span>" : "") +
      (!b.stock ? '<span class="badge-out">' + T2.outOfStock + "</span>" : "") +
      "</a>" +
      '<div class="book-body">' +
      '<span class="book-cat">' + esc(catOf(b.cat)[state.lang]) + "</span>" +
      '<h3 class="book-title"><a href="#/book/' + b.id + '">' + esc(primaryTitle(b)) + "</a></h3>" +
      '<p class="book-author">' + esc(primaryAuthor(b)) + '<span class="book-alt">' + esc(secondaryTitle(b)) + "</span></p>" +
      priceBlock(b) +
      '<div class="book-actions">' +
      (b.stock
        ? '<button class="btn btn-accent" type="button" data-add="' + b.id + '">' + T2.addToCart + "</button>"
        : '<span class="btn btn-off">' + T2.outOfStock + "</span>") +
      '<span class="stock ' + (b.stock ? "in" : "out") + '">' +
      (b.stock ? (b.stock <= 5 ? T2.lowStock(b.stock) : T2.inStockN(b.stock)) : T2.outOfStock) +
      "</span></div></div></article>";
  }

  /* ---------- views ---------- */
  function viewHome() {
    var T2 = t();
    var deals = BOOKS.filter(function (b) { return b.off; }).sort(function (a, b) { return b.off - a.off; }).slice(0, 6);
    var pick = BOOKS.filter(function (b) { return b.stock; }).slice(0, 12);
    var featuredPick = BOOKS.filter(function (b) { return b.id === 23; })[0] || BOOKS[0];
    var counts = {};
    BOOKS.forEach(function (b) { counts[b.cat] = (counts[b.cat] || 0) + 1; });

    return '<div class="wrap">' +
      '<h1 class="sr-only">' + (state.lang === "ar" ? "متجر كتب عربي وإنجليزي" : "Arabic and English bookshop") + "</h1>" +
      '<div class="promo"><span class="promo-tag">' + T2.deals + "</span><p>" +
      (state.lang === "ar"
        ? "خصم لحد 20% على كتب مختارة · دفع عند الاستلام في القاهرة والجيزة · متجر ديمو مش بيبيع"
        : "Up to 20% off selected books · cash on delivery in Cairo and Giza · demo store, nothing is ordered") +
      '</p><a href="#/books">' + T2.seeAll + "</a></div>" +
      '<div class="home-cols">' +
      '<aside class="side">' +
      '<h2 class="side-title">' + T2.shopByCat + "</h2><ul class=\"side-list\">" +
      CATS.map(function (c) {
        return '<li><a href="#/books?cat=' + c.key + '">' + esc(c[state.lang]) + "<span>" + (counts[c.key] || 0) + "</span></a></li>";
      }).join("") +
      "</ul>" +
      '<h2 class="side-title">' + (state.lang === "ar" ? "خدمة العملاء" : "Customer service") + "</h2>" +
      '<ul class="side-notes"><li>' + (state.lang === "ar" ? "استبدال خلال 14 يوم" : "14-day exchange") + "</li>" +
      "<li>" + (state.lang === "ar" ? "توصيل لكل المحافظات" : "Nationwide delivery") + "</li>" +
      "<li>" + (state.lang === "ar" ? "دفع عند الاستلام" : "Cash on delivery") + "</li></ul>" +
      "</aside>" +
      '<div class="home-main">' +
      '<section class="featured">' +
      '<div class="featured-cover">' + cover(featuredPick, "lg") + "</div>" +
      '<div class="featured-body">' +
      '<span class="book-cat">' + (state.lang === "ar" ? "اختيار المكتبة" : "Bookseller's pick") + "</span>" +
      "<h2>" + esc(primaryTitle(featuredPick)) + "</h2>" +
      '<p class="featured-alt">' + esc(secondaryTitle(featuredPick)) + "</p>" +
      '<p class="featured-author">' + esc(primaryAuthor(featuredPick)) + "</p>" +
      '<p class="featured-desc">' + esc(state.lang === "ar" ? featuredPick.descAr : featuredPick.descEn) + "</p>" +
      priceBlock(featuredPick) +
      '<div class="featured-actions"><button class="btn btn-accent" type="button" data-add="' + featuredPick.id + '">' + T2.addToCart + "</button>" +
      '<a class="btn btn-ghost" href="#/book/' + featuredPick.id + '">' + (state.lang === "ar" ? "شوف التفاصيل" : "View details") + "</a></div>" +
      '<dl class="featured-facts">' +
      "<div><dt>" + T2.category2 + "</dt><dd>" + esc(catOf(featuredPick.cat)[state.lang]) + "</dd></div>" +
      "<div><dt>" + T2.pages + "</dt><dd>" + featuredPick.pages + "</dd></div>" +
      "<div><dt>" + T2.stock + "</dt><dd>" + T2.stockCount(featuredPick.stock) + "</dd></div>" +
      "</dl>" +
      "</div>" +
      "</section>" +
      '<div class="block-head"><h2>' + T2.deals + '</h2><a href="#/books">' + T2.seeAll + "</a></div>" +
      '<div class="deal-row">' + deals.map(function (b) {
        return '<a class="deal" href="#/book/' + b.id + '">' + cover(b) +
          '<div><span class="badge-off">' + T2.off(offPct(b)) + "</span>" +
          '<p class="deal-title">' + esc(primaryTitle(b)) + "</p>" +
          '<span class="deal-author">' + esc(primaryAuthor(b)) + "</span>" +
          '<span class="deal-price">' + money(b.price) + " " + T2.currency + "</span>" +
          '<span class="price-old"><bdi dir="ltr">' + money(listPrice(b)) + "</bdi> " + T2.currency + "</span>" +
          "</div></a>";
      }).join("") + "</div>" +
      '<div class="block-head"><h2>' + T2.inStock + '</h2><a href="#/books">' + T2.allN(BOOKS.length) + "</a></div>" +
      '<div class="grid grid--shelf">' + pick.map(card).join("") + "</div>" +
      "</div></div>" +
      '<ul class="trust">' + T2.trust.map(function (p) {
        return "<li><strong>" + p[0] + "</strong><span>" + p[1] + "</span></li>";
      }).join("") + "</ul></div>";
  }

  function filtered() {
    var f = state.filters;
    var q = f.q.trim().toLowerCase();
    var list = BOOKS.filter(function (b) {
      if (f.cat !== "all" && b.cat !== f.cat) return false;
      if (f.stock && !b.stock) return false;
      if (q) {
        var hay = [b.ar, b.en, b.authorAr, b.authorEn].join(" ").toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
    if (f.sort === "price-asc") list = list.slice().sort(function (a, b) { return a.price - b.price; });
    if (f.sort === "price-desc") list = list.slice().sort(function (a, b) { return b.price - a.price; });
    if (f.sort === "off") list = list.slice().sort(function (a, b) { return (b.off || 0) - (a.off || 0); });
    return list;
  }

  function viewBooks() {
    var T2 = t();
    var list = filtered();
    var counts = {};
    BOOKS.forEach(function (b) { counts[b.cat] = (counts[b.cat] || 0) + 1; });
    var title = state.filters.cat === "all" ? T2.allBooks : catOf(state.filters.cat)[state.lang];

    var sidebar = '<div class="filter-body">' +
      '<div class="f-block"><h3>' + T2.searchLabel + '</h3><input id="f-q" class="f-input" type="search" placeholder="' +
      T2.searchHint + '" value="' + esc(state.filters.q) + '"></div>' +
      '<div class="f-block"><h3>' + T2.category + '</h3><ul class="f-list"><li><button data-cat="all" class="' +
      (state.filters.cat === "all" ? "on" : "") + '">' + T2.allBooks + "<span>" + BOOKS.length + "</span></button></li>" +
      CATS.map(function (c) {
        return '<li><button data-cat="' + c.key + '" class="' + (state.filters.cat === c.key ? "on" : "") + '">' +
          esc(c[state.lang]) + "<span>" + (counts[c.key] || 0) + "</span></button></li>";
      }).join("") + "</ul></div>" +
      '<div class="f-block"><h3>' + T2.avail + '</h3><label class="f-check"><input id="f-stock" type="checkbox" ' +
      (state.filters.stock ? "checked" : "") + ">" + T2.availOnly + "</label></div></div>";

    return '<div class="wrap shop">' +
      '<nav class="crumb"><a href="#/">' + T2.home + "</a><span>/</span><span>" + T2.catalogue + "</span></nav>" +
      '<div class="shop-head"><h1>' + esc(title) + "</h1><p>" + T2.catSub(BOOKS.length) + "</p></div>" +
      '<details class="f-mobile"><summary>' + T2.filters + "</summary>" + sidebar + "</details>" +
      '<div class="shop-layout"><aside class="shop-side">' + sidebar + "</aside>" +
      '<div class="shop-main"><div class="toolbar"><span class="count">' + T2.results(list.length) +
      (state.filters.q ? T2.forQ(state.filters.q) : "") + "</span>" +
      '<label class="sort">' + T2.sort + '<select id="f-sort">' +
      T2.sortOpts.map(function (o, i) {
        var v = ["featured", "price-asc", "price-desc", "off"][i];
        return '<option value="' + v + '"' + (state.filters.sort === v ? " selected" : "") + ">" + o + "</option>";
      }).join("") + "</select></label></div>" +
      '<div class="grid grid--shelf">' + (list.length ? list.map(card).join("") : '<p class="empty">' + T2.empty + "</p>") + "</div>" +
      "</div></div></div>";
  }

  function viewBook(id) {
    var T2 = t();
    var b = byId(id);
    if (!b) {
      return '<div class="wrap"><div class="panel"><h1>' + T2.notFound + "</h1><p>" + T2.notFoundBody +
        '</p><a class="btn btn-accent" href="#/books">' + T2.backToCat + "</a></div></div>";
    }
    var c = catOf(b.cat);
    return '<div class="wrap"><nav class="crumb"><a href="#/">' + T2.home + "</a><span>/</span>" +
      '<a href="#/books">' + T2.catalogue + "</a><span>/</span><span>" + esc(c[state.lang]) + "</span></nav>" +
      '<div class="detail"><div class="detail-media">' + cover(b, "lg") + "</div>" +
      '<div class="detail-body">' +
      '<span class="book-cat">' + esc(c[state.lang]) + "</span>" +
      "<h1>" + esc(primaryTitle(b)) + "</h1>" +
      '<p class="detail-alt">' + esc(secondaryTitle(b)) + "</p>" +
      '<p class="detail-author">' + T2.author + ": " + esc(primaryAuthor(b)) + " · " + esc(secondaryAuthor(b)) + "</p>" +
      priceBlock(b) +
      '<p class="detail-stock">' + (b.stock ? T2.inStockN(b.stock) : T2.outOfStock) + "</p>" +
      '<div class="detail-actions">' +
      (b.stock
        ? '<label class="qty">' + T2.addQty + ' <input id="qty" type="number" min="1" max="' + b.stock + '" value="1"></label>' +
          '<button class="btn btn-accent" type="button" data-add="' + b.id + '">' + T2.addToCart + "</button>"
        : '<span class="btn btn-off">' + T2.outOfStock + "</span>") +
      '<a class="btn btn-ghost" href="#/books">' + T2.backToCat + "</a></div>" +
      '<p class="note">' + T2.detailNote + "</p>" +
      "<h2 class=\"sub\">" + T2.description + "</h2><p class=\"detail-desc\">" +
      esc(state.lang === "ar" ? b.descAr : b.descEn) + "</p>" +
      '<dl class="specs">' +
      "<div><dt>" + T2.author + "</dt><dd>" + esc(primaryAuthor(b)) + "</dd></div>" +
      "<div><dt>" + T2.category2 + "</dt><dd>" + esc(c[state.lang]) + "</dd></div>" +
      "<div><dt>" + T2.pages + "</dt><dd>" + b.pages + "</dd></div>" +
      "<div><dt>" + T2.stock + "</dt><dd>" + (b.stock ? T2.stockCount(b.stock) : T2.noneInStock) + "</dd></div>" +
      "<div><dt>" + T2.code + "</dt><dd>BK-" + String(b.id).padStart(3, "0") + "</dd></div>" +
      "</dl></div></div></div>";
  }

  function viewCart() {
    var T2 = t();
    if (!state.cart.length) {
      return '<div class="wrap"><nav class="crumb"><a href="#/">' + T2.home + "</a><span>/</span><span>" + T2.cart +
        '</span></nav><h1 class="page-title">' + T2.cartTitle + "</h1><p class=\"note\">" + T2.cartDemo + "</p>" +
        '<div class="panel"><p>' + T2.cartEmpty + '</p><a class="btn btn-accent" href="#/books">' + T2.cartEmptyCta + "</a></div></div>";
    }
    var lines = state.cart.map(function (l) {
      var b = byId(l.id);
      if (!b) return "";
      return '<div class="cart-line">' + cover(b) +
        '<div class="cart-info"><h3>' + esc(primaryTitle(b)) + "</h3><p class=\"book-author\">" + esc(primaryAuthor(b)) + "</p>" +
        '<span class="unit">' + money(b.price) + " " + T2.currency + "</span></div>" +
        '<div class="cart-qty"><label>' + T2.qty + ' <input type="number" min="1" value="' + l.qty + '" data-qty="' + b.id + '"></label></div>' +
        '<div class="cart-sum">' + money(b.price * l.qty) + " " + T2.currency + "</div>" +
        '<button class="link-danger" type="button" data-remove="' + b.id + '">' + T2.remove + "</button></div>";
    }).join("");

    var subtotal = state.cart.reduce(function (sum, l) {
      var b = byId(l.id);
      return sum + (b ? b.price * l.qty : 0);
    }, 0);

    return '<div class="wrap"><nav class="crumb"><a href="#/">' + T2.home + "</a><span>/</span><span>" + T2.cart +
      '</span></nav><h1 class="page-title">' + T2.cartTitle + "</h1><p class=\"note\">" + T2.cartDemo + "</p>" +
      '<div class="cart-grid"><div class="cart-lines">' + lines + "</div>" +
      '<aside class="summary"><h2>' + T2.summary + "</h2>" +
      '<div class="srow"><span>' + T2.itemsN(cartCount()) + "</span><span>" + money(subtotal) + " " + T2.currency + "</span></div>" +
      '<div class="srow"><span>' + T2.delivery + "</span><span>" + T2.deliveryNa + "</span></div>" +
      '<div class="srow total"><span>' + T2.total + "</span><span>" + money(subtotal) + " " + T2.currency + "</span></div>" +
      '<button class="btn btn-accent wide" type="button" disabled>' + T2.checkout + "</button>" +
      '<a class="btn btn-ghost wide" href="#/books">' + T2.keepShopping + "</a></aside></div></div>";
  }

  /* ---------- shell ---------- */
  function header() {
    var T2 = t();
    return '<div class="util"><div class="wrap util-in">' +
      "<span>" + T2.util[0] + "</span><span class=\"util-mid\">" + T2.util[1] + "</span>" +
      '<span class="util-right">' + T2.util[2] + "</span>" +
      '<div class="util-toggles">' +
      '<div class="lang-switch"><button data-lang="ar" class="' + (state.lang === "ar" ? "on" : "") + '">AR</button>' +
      '<button data-lang="en" class="' + (state.lang === "en" ? "on" : "") + '">EN</button></div>' +
      '<div class="theme-switch" role="group" aria-label="' + T2.themeAria + '">' +
      '<button data-theme="light" class="' + (state.theme === "light" ? "on" : "") + '" aria-label="' + T2.themeLight + '">☀</button>' +
      '<button data-theme="dark" class="' + (state.theme === "dark" ? "on" : "") + '" aria-label="' + T2.themeDark + '">☾</button>' +
      "</div></div>" +
      "</div></div>" +
      '<div class="hdr"><div class="wrap hdr-in">' +
      '<a class="brand" href="#/"><span class="brand-mark">BS</span><span class="brand-word">Book Store<small>' + T2.tagline + "</small></span></a>" +
      '<form class="search" id="search-form"><select id="search-cat" aria-label="' + T2.category + '"><option value="all">' + T2.allCats + "</option>" +
      CATS.map(function (c) { return '<option value="' + c.key + '">' + esc(c[state.lang]) + "</option>"; }).join("") +
      '</select><input id="search-q" type="search" placeholder="' + T2.searchPlaceholder + '"><button type="submit">' + T2.search + "</button></form>" +
      '<div class="hdr-actions"><a class="cart-btn" href="#/cart"><span>' + T2.cart + '</span><span class="cart-note">' + T2.demo + "</span>" +
      '<b id="cart-count" class="cart-count" hidden>0</b></a>' +
      '<button class="menu-btn" id="menu-btn" aria-label="' + T2.menu + '"><span></span><span></span><span></span></button></div>' +
      "</div></div>" +
      '<nav class="catbar" id="catbar"><div class="wrap catbar-in">' +
      CATS.map(function (c) { return '<a href="#/books?cat=' + c.key + '">' + esc(c[state.lang]) + "</a>"; }).join("") +
      '<a class="all" href="#/books">' + T2.allBooks + "</a></div></nav>";
  }

  function footer() {
    var T2 = t();
    var year = new Date().getFullYear();
    return '<footer class="foot"><div class="wrap foot-grid"><div>' +
      '<span class="f-brand">Book Store</span><p>' + T2.footAbout(BOOKS.length) + '</p><p class="f-demo">' + T2.footDemo + "</p></div>" +
      "<div><h4>" + T2.footCols[0] + "</h4><ul>" + CATS.slice(0, 5).map(function (c) {
        return '<li><a href="#/books?cat=' + c.key + '">' + esc(c[state.lang]) + "</a></li>";
      }).join("") + "</ul></div>" +
      "<div><h4>" + T2.footCols[1] + "</h4><ul><li><a href=\"#/books\">" + T2.footHelp[1] + "</a></li>" +
      "<li><span>" + T2.footHelp[2] + "</span></li><li><span>" + T2.footHelp[3] + "</span></li></ul></div>" +
      "<div><h4>" + T2.footCols[2] + "</h4><ul>" + T2.footContact.map(function (l) {
        return "<li><span>" + l + "</span></li>";
      }).join("") + "</ul></div></div>" +
      '<div class="wrap foot-base"><span>© ' + year + " " + (state.lang === "ar" ? "متجر Book Store ديمو" : "Book Store demo") + "</span>" +
      '<span class="credit-line">' + T2.credit + ' <a href="https://my-portfolio-gamma-five-35.vercel.app/" target="_blank" rel="noopener noreferrer">' +
      T2.creditName + "</a></span><span>" + T2.footLegal + "</span></div></footer>";
  }

  /* ---------- router ---------- */
  function parseHash() {
    var h = location.hash.replace(/^#\/?/, "");
    var parts = h.split("?");
    var path = parts[0];
    var query = {};
    (parts[1] || "").split("&").forEach(function (kv) {
      if (!kv) return;
      var p = kv.split("=");
      query[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || "");
    });
    return { path: path, query: query };
  }

  function render() {
    var T2 = t();
    document.documentElement.lang = state.lang;
    document.documentElement.dir = T2.dir;
    document.documentElement.setAttribute("data-theme", state.theme);
    document.getElementById("app-header").innerHTML = header();
    var r = parseHash();
    var main = document.getElementById("app-main");
    if (!r.path) main.innerHTML = viewHome();
    else if (r.path === "books") {
      if (r.query.cat) state.filters.cat = r.query.cat;
      main.innerHTML = viewBooks();
    } else if (r.path.indexOf("book/") === 0) main.innerHTML = viewBook(r.path.split("/")[1]);
    else if (r.path === "cart") main.innerHTML = viewCart();
    else main.innerHTML = viewHome();
    document.getElementById("app-footer").innerHTML = footer();
    paintCount();
    bind();
  }

  function bind() {
    var r = parseHash();

    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.lang = b.getAttribute("data-lang");
        localStorage.setItem("bookstore-lang", state.lang);
        render();
      });
    });

    document.querySelectorAll("[data-theme]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.theme = b.getAttribute("data-theme");
        localStorage.setItem("bookstore-theme", state.theme);
        render();
      });
    });

    var mb = document.getElementById("menu-btn");
    if (mb) mb.addEventListener("click", function () {
      document.getElementById("catbar").classList.toggle("open");
    });

    var sf = document.getElementById("search-form");
    if (sf) sf.addEventListener("submit", function (e) {
      e.preventDefault();
      state.filters.q = document.getElementById("search-q").value;
      var c = document.getElementById("search-cat").value;
      state.filters.cat = c;
      location.hash = "#/books";
      if (r.path === "books") render();
    });

    document.querySelectorAll("[data-add]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var q = document.getElementById("qty");
        addToCart(Number(btn.getAttribute("data-add")), q ? Math.max(1, Number(q.value) || 1) : 1);
        if (parseHash().path === "cart") render();
      });
    });

    document.querySelectorAll("[data-remove]").forEach(function (btn) {
      btn.addEventListener("click", function () { removeLine(Number(btn.getAttribute("data-remove"))); });
    });

    document.querySelectorAll("[data-qty]").forEach(function (inp) {
      inp.addEventListener("change", function () {
        setQty(Number(inp.getAttribute("data-qty")), Number(inp.value) || 1);
      });
    });

    var fq = document.getElementById("f-q");
    if (fq) fq.addEventListener("input", function () {
      state.filters.q = fq.value;
      var main = document.getElementById("app-main");
      main.innerHTML = viewBooks();
      bind();
      var again = document.getElementById("f-q");
      if (again) { again.focus(); again.setSelectionRange(again.value.length, again.value.length); }
    });

    document.querySelectorAll("[data-cat]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.filters.cat = btn.getAttribute("data-cat");
        render();
      });
    });

    var fs = document.getElementById("f-stock");
    if (fs) fs.addEventListener("change", function () {
      state.filters.stock = fs.checked;
      render();
    });

    var so = document.getElementById("f-sort");
    if (so) so.addEventListener("change", function () {
      state.filters.sort = so.value;
      render();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (location.hash.indexOf("cat=") === -1) state.filters.cat = "all";
    render();
  });
  window.addEventListener("hashchange", function () {
    var r = parseHash();
    if (r.path === "books" && r.query.cat) state.filters.cat = r.query.cat;
    render();
  });
})();
