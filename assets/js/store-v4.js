/* ============================================================
   متجر ممدوح — عينة موقع متجر ملابس
   Vanilla JS · no dependencies
   ============================================================ */
(function () {
  "use strict";

  /* ---------- إعدادات سريعة ---------- */
  var DEMO_ORDER_NOTE = "ده عرض تجريبي — رقم الطلب على واتساب بيتحدد بعد الاتفاق مع المتجر.";
  var STORE_NAME = "متجر ممدوح";            // اسم المتجر في رسالة الواتساب

  /* ---------- بيانات المنتجات (تجريبية) ----------
     عدّل الاسم والسعر والقسم والألوان من هنا، والصور في assets/img/ */
  var PRODUCTS = [
    {
      id: "p1", name: "قميص قطن كلاسيك", cat: "قمصان", price: 690, badge: "جديد",
      img: "assets/img/p1-v3.jpg",
      desc: "قميص قطن بقَصّة مستقيمة وأكمام طويلة، ينفع للشغل والخروج.",
      sizes: ["S", "M", "L", "XL", "XXL"],
      colors: [{ n: "أزرق", c: "#3F5C7A" }, { n: "أبيض", c: "#F4F1EC" }, { n: "أسود", c: "#171310" }]
    },
    {
      id: "p2", name: "تيشيرت قطن أساسي", cat: "تيشيرتات", price: 390, badge: "",
      img: "assets/img/p2-v3.jpg",
      desc: "قطن 100% بوزن متوسط، قَصّة مريحة وتستحمل الغسيل.",
      sizes: ["S", "M", "L", "XL", "XXL"],
      colors: [{ n: "أخضر فاتح", c: "#B7CDBE" }, { n: "أبيض", c: "#F4F1EC" }, { n: "أسود", c: "#171310" }]
    },
    {
      id: "p3", name: "تيشيرت واسع بطبعة", cat: "تيشيرتات", price: 450, badge: "",
      img: "assets/img/p3-v3.jpg",
      desc: "قَصّة واسعة (Oversize) بطبعة قدّام خفيفة، مريح في الحر.",
      sizes: ["M", "L", "XL", "XXL"],
      colors: [{ n: "أبيض", c: "#F4F1EC" }, { n: "بيج", c: "#D8C6AE" }]
    },
    {
      id: "p4", name: "جاكيت جينز", cat: "جاكيتات", price: 1150, badge: "الأكتر طلبًا",
      img: "assets/img/p4-v3.jpg",
      desc: "جينز متوسط الوزن بقَصّة كلاسيك، ينفع فوق التيشيرت أو القميص.",
      sizes: ["S", "M", "L", "XL"],
      colors: [{ n: "أزرق", c: "#3F5C7A" }, { n: "أسود", c: "#171310" }]
    },
    {
      id: "p5", name: "بنطال قماش", cat: "بناطيل", price: 780, badge: "",
      img: "assets/img/p5-v3.jpg",
      desc: "قماش مريح بقَصّة مستقيمة، ينفع للشغل وكل يوم.",
      sizes: ["30", "32", "34", "36", "38"],
      colors: [{ n: "زيتي", c: "#4C5343" }, { n: "بيج", c: "#D8C6AE" }, { n: "كحلي", c: "#2E4A6B" }]
    },
    {
      id: "p6", name: "بنطال واسع", cat: "بناطيل", price: 720, badge: "",
      img: "assets/img/p6-v3.jpg",
      desc: "قَصّة واسعة وخامة خفيفة، مريح في الحر وسهل تنسّقه.",
      sizes: ["30", "32", "34", "36", "38"],
      colors: [{ n: "بيج", c: "#D8C6AE" }, { n: "أسود", c: "#171310" }]
    },
    {
      id: "p7", name: "حذاء جلد كلاسيك", cat: "أحذية", price: 1450, badge: "",
      img: "assets/img/p7-v3.jpg",
      desc: "جلد طبيعي بنعل مريح، يناسب الشغل والمناسبات.",
      sizes: ["41", "42", "43", "44", "45"],
      colors: [{ n: "أسود", c: "#171310" }, { n: "بني", c: "#6B4B34" }]
    },
    {
      id: "p8", name: "ساعة بحزام جلد", cat: "إكسسوارات", price: 1290, badge: "",
      img: "assets/img/p8-v3.jpg",
      desc: "ساعة بحركة كوارتز وحزام جلد طبيعي، بتستحمل رطوبة الجو.",
      sizes: ["مقاس واحد"],
      colors: [{ n: "بني", c: "#6B4B34" }, { n: "أسود", c: "#171310" }]
    }
  ];


  var nf = new Intl.NumberFormat("en-US");
  var money = function (n) { return nf.format(n) + " جنيه"; };
  var moneyHTML = function (n) { return '<span class="num">' + nf.format(n) + '</span> <span class="cur">جنيه</span>'; };
  var $ = function (sel, root) { return (root || document).querySelector(sel); };


  /* ---------- 1. شبكة المنتجات ---------- */
  var grid = $("#grid");
  if (grid) {
    grid.innerHTML = PRODUCTS.map(function (p, i) {
      return '' +
        '<button class="card reveal" type="button" data-id="' + p.id + '" aria-label="' + p.name + ' — ' + money(p.price) + '">' +
          '<span class="card__media">' +
            (p.badge ? '<span class="card__badge">' + p.badge + '</span>' : '') +
            '<img src="' + p.img + '" alt="' + p.name + '" width="800" height="1000" loading="' + (i < 2 ? "eager" : "lazy") + '">' +
            '<span class="card__quick">عرض سريع</span>' +
          '</span>' +
          '<span class="card__body">' +
            '<span class="card__name">' + p.name + '</span>' +
            '<span class="card__cat">' + p.cat + ' · ' + p.colors.length + ' ألوان</span>' +
            '<span class="card__price">' + moneyHTML(p.price) + '</span>' +
          '</span>' +
        '</button>';
    }).join("");
  }

  /* ---------- 2. عرض سريع + اختيار المقاس واللون ---------- */
  var modal = $("#modal");
  var el = {
    img: $("#modalImg"), name: $("#modalName"), cat: $("#modalCat"),
    price: $("#modalPrice"), desc: $("#modalDesc"),
    sizes: $("#modalSizes"), colors: $("#modalColors"), order: $("#modalOrder")
  };
  var current = null;
  var sel = { size: "", color: "" };
  var lastFocus = null;

  function syncOrderLink() {
    if (!el.order) return;
    el.order.setAttribute("href", "#");
    el.order.setAttribute("data-demo", DEMO_ORDER_NOTE);
    el.order.setAttribute("aria-label", "اطلب على واتساب (تجريبي)");
  }

  function openModal(id) {
    var p = PRODUCTS.filter(function (x) { return x.id === id; })[0];
    if (!p || !modal) return;
    current = p;
    lastFocus = document.activeElement;
    sel.size = p.sizes[0];
    sel.color = p.colors[0].n;

    el.img.src = p.img;
    el.img.alt = p.name;
    el.name.textContent = p.name;
    el.cat.textContent = p.cat;
    el.price.innerHTML = moneyHTML(p.price);
    el.desc.textContent = p.desc;

    el.sizes.innerHTML = p.sizes.map(function (s, i) {
      return '<button type="button" data-size="' + s + '"' + (i === 0 ? ' class="is-active"' : '') + '>' + s + '</button>';
    }).join("");

    el.colors.innerHTML = p.colors.map(function (c, i) {
      return '<button type="button" data-color="' + c.n + '" aria-label="' + c.n + '" title="' + c.n + '"' +
        (i === 0 ? ' class="is-active"' : '') + '><i style="background:' + c.c + '"></i><span>' + c.n + '</span></button>';
    }).join("");

    syncOrderLink();
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    var closeBtn = $(".modal__close", modal);
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  if (grid) {
    grid.addEventListener("click", function (e) {
      var card = e.target.closest(".card");
      if (card) openModal(card.getAttribute("data-id"));
    });
  }

  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target.hasAttribute("data-close")) { closeModal(); return; }

      var s = e.target.closest("[data-size]");
      if (s) {
        sel.size = s.getAttribute("data-size");
        Array.prototype.forEach.call(el.sizes.children, function (b) { b.classList.remove("is-active"); });
        s.classList.add("is-active");
        syncOrderLink();
        return;
      }
      var c = e.target.closest("[data-color]");
      if (c) {
        sel.color = c.getAttribute("data-color");
        Array.prototype.forEach.call(el.colors.children, function (b) { b.classList.remove("is-active"); });
        c.classList.add("is-active");
        syncOrderLink();
      }
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeModal(); closeNav(); }
  });

  /* ---------- 3. زر واتساب العائم ---------- */
  var waFloat = $("#waFloat");
  if (waFloat) {
    waFloat.setAttribute("href", "#");
    waFloat.setAttribute("data-demo", DEMO_ORDER_NOTE);
    waFloat.setAttribute("aria-label", "اطلب على واتساب (تجريبي)");
  }

  /* ---------- 4. رسائل العرض التجريبي ---------- */
  var toast = $("#toast");
  var toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("is-on"); }, 3400);
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-demo]");
    if (t) { e.preventDefault(); showToast(t.getAttribute("data-demo")); }
  });
  var signup = $("#signup");
  if (signup) {
    signup.addEventListener("submit", function (e) {
      e.preventDefault();
      showToast("الفورم للعرض بس — مفيش بيانات بتتبعت في النمونة");
    });
  }

  /* ---------- 5. قائمة الموبايل ---------- */
  var burger = $("#burger");
  var nav = $("#nav");
  function closeNav() {
    if (!nav || !burger) return;
    nav.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
  }
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") closeNav();
    });
  }

  /* ---------- 6. حالة الهيدر عند التمرير ---------- */
  var header = $("#header");
  var hero = document.querySelector(".hero");
  function onScroll() {
    if (header) header.classList.toggle("is-stuck", window.scrollY > 6);
    if (waFloat) {
      var limit = hero ? hero.offsetHeight * 0.75 : 420;
      waFloat.classList.toggle("is-on", window.scrollY > limit);
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- 7. ظهور العناصر مع التمرير ---------- */
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    Array.prototype.forEach.call(items, function (node, i) {
      node.style.transitionDelay = (Math.min(i % 4, 3) * 60) + "ms";
      io.observe(node);
    });
  } else {
    Array.prototype.forEach.call(items, function (node) { node.classList.add("is-in"); });
  }
})();
