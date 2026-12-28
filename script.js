// Beauty Garden by Sabina Glezer — pakalpojumu cilnes un pieraksta forma.

(function () {
  "use strict";

  // --- Pakalpojumu cilnes (Manikīrs / Pedikīrs / Citi) ---
  var tabs = Array.prototype.slice.call(document.querySelectorAll("[data-tab]"));
  var panels = Array.prototype.slice.call(document.querySelectorAll("[data-panel]"));

  function activateTab(tab, focus) {
    tabs.forEach(function (item) {
      var isActive = item === tab;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-selected", isActive ? "true" : "false");
      item.tabIndex = isActive ? 0 : -1;
    });

    panels.forEach(function (panel) {
      var isActive = panel.getAttribute("data-panel") === tab.getAttribute("data-tab");
      panel.classList.toggle("is-active", isActive);
      panel.hidden = !isActive;
    });

    if (focus) tab.focus();
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () {
      activateTab(tab, false);
    });

    tab.addEventListener("keydown", function (event) {
      var nextIndex = null;
      if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
      if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (nextIndex !== null) {
        event.preventDefault();
        activateTab(tabs[nextIndex], true);
      }
    });
  });

  // --- Pieraksta forma ---
  var form = document.getElementById("booking-form");
  var errorBox = document.getElementById("form-error");
  var successBox = document.getElementById("form-success");
  var successText = document.getElementById("form-success-text");

  if (form) {
    var dateInput = form.querySelector('input[name="date"]');
    if (dateInput) {
      // Neļaujam izvēlēties pagājušu datumu.
      var today = new Date();
      var localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000);
      dateInput.min = localToday.toISOString().slice(0, 10);
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      errorBox.hidden = true;
      successBox.hidden = true;

      var name = form.elements.name.value.trim();
      var phone = form.elements.phone.value.trim();
      var service = form.elements.service.value;
      var date = form.elements.date.value;

      if (!name || !phone || !service || !date) {
        errorBox.textContent = "Lūdzu, aizpildiet visus laukus: vārdu, telefona numuru, pakalpojumu un datumu.";
        errorBox.hidden = false;
        return;
      }

      if (phone.replace(/\D/g, "").length < 8) {
        errorBox.textContent = "Lūdzu, pārbaudiet telefona numuru — tas izskatās pārāk īss.";
        errorBox.hidden = false;
        return;
      }

      var formattedDate = new Date(date + "T00:00:00").toLocaleDateString("lv-LV", {
        day: "numeric",
        month: "long",
        year: "numeric"
      });

      // SVARĪGI īstam klientam: šeit pieteikums pagaidām tikai parādās uz ekrāna
      // un nekur netiek nosūtīts. Pirms publicēšanas pieslēdziet īstu pieteikuma
      // nosūtīšanu salonam — piemēram, uz e-pastu, WhatsApp vai pieraksta sistēmu —
      // un apstiprinājumu rādiet tikai pēc veiksmīgas nosūtīšanas.
      successText.textContent =
        name + ", esam saņēmuši jūsu pieteikumu pakalpojumam “" + service +
        "” (" + formattedDate + "). Sazināsimies ar jums pa tālruni " + phone +
        ", lai apstiprinātu laiku.";
      successBox.hidden = false;
      form.reset();
      successBox.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  // --- Gads kājenē ---
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();

// --- Animācijas un galvene ---
(function () {
  "use strict";
  var header = document.getElementById("site-header");
  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 40);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, i) {
        if (entry.isIntersecting) {
          entry.target.style.transitionDelay = (i % 4) * 90 + "ms";
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (item) { observer.observe(item); });
  } else {
    items.forEach(function (item) { item.classList.add("visible"); });
  }
})();
