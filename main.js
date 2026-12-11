(function () {
  "use strict";

  /* ---------- CONFIG: edit these ---------- */
  var WHATSAPP = (window.POC_CONFIG || {}).whatsapp || "628XXXXXXXXXX"; // set in config.js

  // Sample cakes. Put a photo path in `image` (e.g. "img/cake1.jpg") to replace the placeholder.
  var CAKES = [
    { id: 1, cat: "addons", name: "Fresh Fruit Topping", desc: "Assorted fresh fruits on top", desc_id: "Fruit segar di atasnya", price: 15000, image: "Fresh Fruit Topping.png" },
    { id: 2, cat: "addons", name: "Extra Writing", desc: "Custom message on the cake", desc_id: "Pesan kustom di kue", price: 10000, image: "Extra Writing.png" },
    { id: 3, cat: "occasions", name: "Birthday Cake", desc: "With custom birthday message", desc_id: "Dengan pesan ulang tahun kustom", price: 0, image: "Birthday Cake.png" },
    { id: 4, cat: "occasions", name: "Wedding Cake", desc: "Multi-tiered elegant design", desc_id: "Multi-tier desain elegan", price: 0, image: "Elegant Vanilla and Wedding Cake.png" },
    { id: 5, cat: "caketypes", name: "Elegant Vanilla", desc: "Classic vanilla sponge with buttercream filling.", desc_id: "Vanilla sponge klassik dengan isi buttercream.", price: 85000, sizes: { q: 45000, h: 65000, f: 85000 }, image: "Elegant Vanilla and Wedding Cake.png" },
    { id: 6, cat: "caketypes", name: "Rich Chocolate", desc: "Decadent chocolate ganache with dark chocolate shavings.", desc_id: "Chocolate ganache tebal dengan shaving chocolate.", price: 95000, sizes: { q: 50000, h: 72000, f: 95000 }, image: "Rich Chocolate.png" },
    { id: 7, cat: "caketypes", name: "Strawberry Shortcake", desc: "Fresh strawberries with whipped cream on vanilla sponge.", desc_id: "Strawberry segar dengan whipped cream di atas sponge vanilla.", price: 90000, sizes: { q: 48000, h: 68000, f: 90000 }, image: "Strawberry Shortcake.png" },
    { id: 8, cat: "preorder", name: "All Size Cake", desc: "Serves various party sizes", desc_id: "Melayani berbagai ukuran pesanan", price: 0, image: "All Size Cake.png" },
    { id: 9, cat: "preorder", name: "Half Size Cake", desc: "Serves 4-6 people", desc_id: "Melayani 4-6 orang", price: 0, image: "All Size Cake.png" },
    { id: 10, cat: "preorder", name: "Quarter Size Cake", desc: "Serves 2-3 people", desc_id: "Melayani 2-3 orang", price: 0, image: "All Size Cake.png" }
  ];

  /* ---------- i18n ---------- */
  var T = {
    en: {
      hotline: "Hotline", nav_home: "Home", nav_menu: "Menu ▾", nav_menu_plain: "Menu", nav_how: "How to order", nav_promo: "Promotion", nav_loc: "Locations", nav_contact: "Contact",
      cat_all: "All cakes", cat_addon: "Add-ons", cat_occasion: "Occasions", cat_preorder: "Pre-order",
      size: "Size", sz_q: "Quarter", sz_h: "Half", sz_f: "Full", szl_q: "Quarter · 2–3 people", szl_h: "Half · 4–6 people", szl_f: "Full · 8–12 people",
      cat_addons: "Add-ons", cat_occasions: "Occasions", cat_caketypes: "Cake types", contact_eyebrow: "Contact us", quote: "Ask for quote", quote_hi: "Hi [T]Guild's bakery, I would like a price quote for:",
      hero_title: "Handcrafted cakes for every celebration",
      hero_lead: "[T]Guild's bakery makes custom cakes from scratch, baked to order and delivered to your door, or available for pickup.",
      hero_cta1: "Order now", hero_cta2: "How to order",
      off1_title: "Custom designs", off1_text: "We create bespoke cakes tailored to your theme, preferences, and occasion. Every cake is baked fresh and decorated with care.", off1_cta: "See our cakes",
      off2_title: "Made with love", off2_text: "We bake daily with premium ingredients, no preservatives, and a whole lot of passion.", off2_cta: "Browse menu",
      menu_title: "Pick your cake",
      band: "Life is short. Eat dessert first.",
      how_title: "How to order",
      s1_t: "Choose", s1_p: "Pick your cakes from the menu and add them to your cart.",
      s2_t: "Confirm", s2_p: "Place your order, pay by QRIS or transfer, and we'll confirm the delivery time.",
      s3_t: "Enjoy", s3_p: "We deliver your cake fresh to your door, or you can pick it up.",
      promo_title: "Buy 2 get 1 free", promo_text: "Order any two cakes and get a third cupcake free. Valid for walk-in and delivery orders.", promo_big: "2 cakes + 1 cupcake free", promo_small: "While stocks last.",
      loc_title: "Where we bake",
      contact_title: "Let's create something sweet", contact_text: "Questions about your order or custom cake request. We reply within one working day.",
      f_name: "Name", f_phone: "Phone", f_msg: "Message", f_send: "Send on WhatsApp",
      foot_text: "Handcrafted cakes for every occasion.", foot_explore: "Explore", foot_follow: "Follow", foot_built: "All rights reserved",
      add: "Add to cart", added: "Added to cart", cart_empty: "Your cart is empty", order_hi: "Hi [T]Guild's bakery, I would like to order:", total: "Total"
    },
    id: {
      hotline: "Hotline", nav_home: "Beranda", nav_menu: "Menu ▾", nav_menu_plain: "Menu", nav_how: "Cara Pesan", nav_promo: "Promo", nav_loc: "Lokasi", nav_contact: "Kontak",
      cat_all: "Semua kue", cat_addon: "Add-ons", cat_occasion: "Kegiatan", cat_preorder: "Pre-order",
      size: "Ukuran", sz_q: "Seperempat", sz_h: "Setengah", sz_f: "Penuh", szl_q: "Seperempat · 2–3 orang", szl_h: "Setengah · 4–6 orang", szl_f: "Penuh · 8–12 orang",
      cat_addons: "Add-ons", cat_occasions: "Kegiatan", cat_caketypes: "Jenis kue", contact_eyebrow: "Hubungi kami", quote: "Minta penawaran", quote_hi: "Halo [T]Guild's bakery, saya ingin menanyakan harga untuk:",
      hero_title: "Kue kustom untuk setiap perayaan",
      hero_lead: "[T]Guild's bakery membuat kue kustom dari nol, dipanggang sesuai pesanan dan diantar ke depan pintu Anda, atau bisa diambil langsung.",
      hero_cta1: "Pesan sekarang", hero_cta2: "Cara pesan",
      off1_title: "Desain kustom", off1_text: "Kami membuat kue khas sesuai tema, preferensi, dan acara. Setiap kue dipanggang dengan segar dan dihiasi dengan saksama.", off1_cta: "Lihat kue kami",
      off2_title: "Dibuat dengan kasih sayang", off2_text: "Kami memanggang setiap hari dengan bahan premium, tanpa pengawet, dan penuh kasih sayang.", off2_cta: "Lihat menu",
      menu_title: "Pilih kue Anda", menu_note: "Contoh kue dan harganya. Ganti di main.js dengan menu asli Anda.",
      band: "Hidup cuma sekali. Makan yang manis-manis dulu aja.",
      how_title: "Cara Pesan",
      s1_t: "Pilih", s1_p: "Pilih kue dari menu dan masukkan ke keranjang.",
      s2_t: "Konfirmasi", s2_p: "Buat pesanan, bayar lewat QRIS atau transfer, lalu kami konfirmasi waktu antar.",
      s3_t: "Nikmati", s3_p: "Kami antar kue segar ke depan pintu Anda, atau bisa diambil langsung.",
      promo_title: "Beli 2 dapat 1 gratis", promo_text: "Pesan dua kue dan dapatkan cupcake ketiga gratis. Berlaku untuk pesanan di tempat dan antar.", promo_big: "2 kue + 1 cupcake gratis", promo_small: "Selama persediaan masih ada.",
      loc_title: "Di mana kami memanggang",
      contact_title: "Ayo buat sesuatu yang manis", contact_text: "Pertanyaan tentang pesanan atau permintaan kue kustom. Kami balas dalam satu hari kerja.",
      f_name: "Nama", f_phone: "Telepon", f_msg: "Pesan", f_send: "Kirim lewat WhatsApp",
      foot_text: "Kue kustom untuk setiap acara.", foot_explore: "Jelajahi", foot_follow: "Ikuti", foot_built: "Hak cipta dilindungi",
      add: "Tambah ke keranjang", added: "Masuk keranjang", cart_empty: "Keranjang masih kosong", order_hi: "Halo [T]Guild's bakery, saya ingin memesan:", total: "Total"
    }
  };

  var lang = "en";
  var filter = "all";
  var cart = {};
  var sel = {}; // chosen size per cake id

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function t(k) { return (T[lang] && T[lang][k]) || T.en[k] || k; }
  function rp(n) { return "Rp" + n.toLocaleString("id-ID"); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  /* ---------- Render ---------- */
  function renderChips() {
    var cats = ["all", "addons", "occasions", "caketypes", "preorder"];
    $("#chips").innerHTML = cats.map(function (c) {
      return '<button type="button" class="chip" data-cat="' + c + '" aria-pressed="' + (c === filter) + '">' + t("cat_" + c) + "</button>";
    }).join("");
  }

  function renderGrid() {
    var list = CAKES.filter(function (d) { return filter === "all" || d.cat === filter; });
    $("#grid").innerHTML = list.map(function (d) {
      var art = d.image ? '<img src="' + d.image + '" alt="' + d.name + '" width="640" height="480" loading="lazy">' : '<svg viewBox="0 0 100 60" aria-hidden="true"><path d="M10 26 H90 C90 46 72 56 50 56 C28 56 10 46 10 26 Z"/></svg>';
      var sizes = "";
      if (d.sizes) {
        sel[d.id] = sel[d.id] || "q";
        sizes = '<label class="size"><span>' + t("size") + '</span><select data-size="' + d.id + '">' +
          Object.keys(d.sizes).map(function (k) { return '<option value="' + k + '"' + (sel[d.id] === k ? " selected" : "") + ">" + t("szl_" + k) + "</option>"; }).join("") +
          "</select></label>";
      }
      var price = d.sizes ? d.sizes[sel[d.id]] : d.price;
      return '<article class="card"><div class="card__art">' + art + '</div>' +
        '<div class="card__body"><h3>' + d.name + "</h3><p>" + (lang === "id" && d.desc_id ? d.desc_id : d.desc) + "</p>" + sizes +
        '<div class="card__foot"><span class="price" id="price-' + d.id + '">' + (price ? rp(price) : "—") + "</span>" +
        (price ? '<button type="button" class="btn btn--sm" data-add="' + d.id + '">' + t("add") + "</button>" : '<button type="button" class="btn btn--sm" data-quote="' + d.id + '">' + t("quote") + "</button>") + "</div></div></article>";
    }).join("");
  }

  function applyLang() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    $$(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
    renderChips(); renderGrid();
    store("poc-lang", lang);
  }

  /* ---------- Cart ---------- */
  function count() { return Object.keys(cart).reduce(function (n, k) { return n + cart[k]; }, 0); }
  function lookup(key) {
    var p = String(key).split(":");
    var d = CAKES.filter(function (x) { return String(x.id) === p[0]; })[0];
    if (!d) return null;
    var sz = d.sizes ? (p[1] || "q") : "";
    return { d: d, name: d.name + (sz ? " (" + t("sz_" + sz) + ")" : ""), price: sz ? d.sizes[sz] : d.price };
  }
  function saveCart() {
    store("poc-cart", JSON.stringify(cart));
    // snapshot of cart lines so checkout.html can show names and prices
    var lines = Object.keys(cart).map(function (id) {
      var x = lookup(id);
      return x ? { id: id, name: x.name, price: x.price, qty: cart[id] } : null;
    }).filter(Boolean);
    store("poc-cart-lines", JSON.stringify(lines));
    $("#cartCount").textContent = count();
  }
  function toast(msg) {
    var el = $("#toast"); el.textContent = msg; el.classList.add("is-on");
    clearTimeout(toast._t); toast._t = setTimeout(function () { el.classList.remove("is-on"); }, 1800);
  }
  function orderText() {
    var total = 0;
    var lines = Object.keys(cart).map(function (id) {
      var x = lookup(id);
      if (!x) return "";
      total += x.price * cart[id];
      return "- " + cart[id] + "x " + x.name + " (" + rp(x.price * cart[id]) + ")";
    }).filter(Boolean);
    return t("order_hi") + "\n" + lines.join("\n") + "\n" + t("total") + ": " + rp(total);
  }

  /* ---------- Events ---------- */
  document.addEventListener("click", function (e) {
    var el = e.target.closest("button, a");
    if (!el) return;

    if (el.dataset.lang) { lang = el.dataset.lang; applyLang(); return; }

    if (el.classList.contains("chip")) { filter = el.dataset.cat; renderChips(); renderGrid(); return; }

    if (el.dataset.cat && el.tagName === "A") { // dropdown links
      filter = el.dataset.cat; renderChips(); renderGrid(); closeNav(); return;
    }

    if (el.dataset.quote) {
      var q = CAKES.filter(function (x) { return String(x.id) === el.dataset.quote; })[0];
      if (q) window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(t("quote_hi") + " " + q.name), "_blank", "noopener");
      return;
    }

    if (el.dataset.add) {
      var d0 = CAKES.filter(function (x) { return String(x.id) === el.dataset.add; })[0];
      var key = d0 && d0.sizes ? d0.id + ":" + (sel[d0.id] || "q") : el.dataset.add;
      cart[key] = (cart[key] || 0) + 1; saveCart(); toast(t("added")); return;
    }

    if (el.id === "cartBtn") {
      if (!count()) { toast(t("cart_empty")); return; }
      window.location.href = "checkout.html";
      return;
    }

    if (el.classList.contains("has-sub") || (el.classList.contains("nav__link") && el.tagName === "BUTTON")) {
      if (window.matchMedia("(max-width: 960px)").matches) el.parentElement.classList.toggle("is-open");
      return;
    }

    if (el.tagName === "A" && el.getAttribute("href") && el.getAttribute("href").charAt(0) === "#") closeNav();
  });

  document.addEventListener("change", function (e) {
    var s = e.target;
    if (!s.dataset || !s.dataset.size) return;
    var d = CAKES.filter(function (x) { return String(x.id) === s.dataset.size; })[0];
    sel[d.id] = s.value;
    $("#price-" + d.id).textContent = rp(d.sizes[s.value]);
  });

  var toggle = $(".menu-toggle"), nav = $("#nav");
  function closeNav() { nav.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); }
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeNav(); });

  $("#contactForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target;
    var msg = "Name: " + f.name.value + "\nPhone: " + f.phone.value + "\n" + f.msg.value;
    window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
  });

  /* ---------- Init ---------- */
  var CFG = window.POC_CONFIG || {};
  if (CFG.whatsapp) {
    $$('a[href*="628XXXXXXXXXX"]').forEach(function (a) { a.href = a.href.replace("628XXXXXXXXXX", CFG.whatsapp); });
  }
  if (CFG.phoneDisplay) {
    $$('a[href^="tel:"], a[href*="wa.me"]').forEach(function (a) { if (/X/.test(a.textContent)) a.innerHTML = a.innerHTML.replace(/0812 XXXX XXXX/, CFG.phoneDisplay); });
  }
  $("#year").textContent = new Date().getFullYear();
  try { cart = JSON.parse(store("poc-cart") || "{}") || {}; } catch (e) { cart = {}; }
  var saved = store("poc-lang");
  if (saved && T[saved]) lang = saved;
  $("#cartCount").textContent = count();
  applyLang();
})();