/* Appointment booking: validation + hourly slot generation + submit
   via WhatsApp and/or Formspree. Behaviour is controlled by
   CLINIC.booking.method in config.js. */
(function () {
  "use strict";

  var form = document.getElementById("booking-form");
  if (!form) return;

  var cfg = window.CLINIC.booking;
  var statusEl = document.getElementById("form-status");
  var TZ = "Africa/Nairobi";

  /* ---------- Kenyan phone validation ---------- */
  /* Accepts: 07XXXXXXXX, 01XXXXXXXX, +2547XXXXXXXX, 2547XXXXXXXX, 7XXXXXXXX, 1XXXXXXXX */
  function isValidKenyanPhone(raw) {
    var digits = raw.replace(/[^\d]/g, "");
    if (digits.indexOf("254") === 0) digits = digits.slice(3);
    if (digits.length === 9 && /^[17]/.test(digits)) digits = "0" + digits;
    return /^0[17]\d{8}$/.test(digits);
  }

  function normalisePhone(raw) {
    var digits = raw.replace(/[^\d]/g, "");
    if (digits.indexOf("254") === 0) digits = digits.slice(3);
    if (digits.length === 9) digits = "0" + digits;
    return digits;
  }

  /* ---------- Nairobi time helpers ---------- */
  /* Returns {year, month, day, hour, minute} for "now" in Africa/Nairobi */
  function nairobiNow() {
    var parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: TZ,
      year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hour12: false
    }).formatToParts(new Date());
    var o = {};
    parts.forEach(function (p) { o[p.type] = p.value; });
    return {
      year: parseInt(o.year, 10),
      month: parseInt(o.month, 10),
      day: parseInt(o.day, 10),
      hour: parseInt(o.hour, 10) % 24,
      minute: parseInt(o.minute, 10)
    };
  }

  function toMinutes(hhmm) {
    var p = hhmm.split(":");
    return parseInt(p[0], 10) * 60 + parseInt(p[1], 10);
  }

  function fmt12(hhmm) {
    var p = hhmm.split(":");
    var h = parseInt(p[0], 10);
    var suffix = h >= 12 ? "PM" : "AM";
    var h12 = h % 12 === 0 ? 12 : h % 12;
    return h12 + ":" + p[1] + " " + suffix;
  }

  var DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var MONTH_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var DAY_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  function dateParts(dateStr) {
    var p = dateStr.split("-");
    return { y: parseInt(p[0], 10), m: parseInt(p[1], 10), d: parseInt(p[2], 10) };
  }

  function weekdayOf(dateStr) {
    var p = dateParts(dateStr);
    return new Date(Date.UTC(p.y, p.m - 1, p.d)).getUTCDay();
  }

  /* "Tue 2 Dec" style, computed from the picked calendar date (no tz shift) */
  function fmtDateShort(dateStr) {
    var p = dateParts(dateStr);
    var dow = weekdayOf(dateStr);
    return DAY_SHORT[dow] + " " + p.d + " " + MONTH_SHORT[p.m - 1];
  }

  /* ---------- Form helpers ---------- */
  function setInvalid(input, message) {
    var field = input.closest(".field");
    if (!field) return;
    field.classList.add("is-invalid");
    var err = field.querySelector(".error");
    if (err) err.textContent = message;
    input.setAttribute("aria-invalid", "true");
  }

  function clearInvalid(input) {
    var field = input.closest(".field");
    if (!field) return;
    field.classList.remove("is-invalid");
    input.removeAttribute("aria-invalid");
  }

  function showStatus(kind, message) {
    statusEl.className = "form-status is-" + kind;
    statusEl.textContent = message;
    statusEl.setAttribute("role", kind === "error" ? "alert" : "status");
  }

  /* ---------- Elements ---------- */
  var nameInput = document.getElementById("name");
  var phoneInput = document.getElementById("phone");
  var serviceSelect = document.getElementById("service");
  var visitSelect = document.getElementById("visit-type");
  var dateInput = document.getElementById("date");
  var slotSelect = document.getElementById("slot");
  var noteInput = document.getElementById("note");
  var requestFormInput = document.getElementById("has-request-form");
  var submitBtn = document.getElementById("submit-btn");
  var waBtn = document.getElementById("whatsapp-btn");
  var mobileWa = document.getElementById("mobile-whatsapp");

  /* ---------- WhatsApp deep link (prefilled from form) ---------- */
  function buildWhatsAppUrl() {
    var parts = [];
    if (serviceSelect.value || dateInput.value || slotSelect.value) {
      parts.push("Hello MTC Medical Centre, I would like to book a test.");
      if (serviceSelect.value) parts.push("Service: " + serviceSelect.value);
      if (visitSelect.value) parts.push("Type of visit: " + visitSelect.value);
      if (dateInput.value) parts.push("Preferred date: " + fmtDateShort(dateInput.value));
      if (slotSelect.value) parts.push("Preferred time: " + fmt12(slotSelect.value));
      if (nameInput.value.trim()) parts.push("Name: " + nameInput.value.trim());
      if (phoneInput.value.trim()) parts.push("Phone: " + phoneInput.value.trim());
      if (requestFormInput && requestFormInput.checked) parts.push("I have a doctor's request form");
    } else {
      parts.push("Hello, I'd like to book an appointment at MTC Medical Centre.");
    }
    return "https://wa.me/" + window.CLINIC.whatsappNumber + "?text=" + encodeURIComponent(parts.join("\n"));
  }

  function refreshWhatsAppLinks() {
    var url = buildWhatsAppUrl();
    [waBtn, mobileWa].forEach(function (a) { if (a) a.href = url; });
  }
  form.addEventListener("input", refreshWhatsAppLinks);
  form.addEventListener("change", refreshWhatsAppLinks);

  /* ---------- Min date = today in Nairobi ---------- */
  var now = nairobiNow();
  var todayStr = now.year + "-" +
    String(now.month).padStart(2, "0") + "-" +
    String(now.day).padStart(2, "0");
  dateInput.min = todayStr;

  /* ---------- Hourly slot generation ---------- */
  function hoursForDate(dateStr) {
    var dayName = DAY_NAMES[weekdayOf(dateStr)];
    for (var i = 0; i < window.CLINIC.hours.length; i++) {
      if (window.CLINIC.hours[i][0] === dayName) return window.CLINIC.hours[i];
    }
    return null;
  }

  function rebuildSlots() {
    slotSelect.innerHTML = "";
    var dateVal = dateInput.value;

    function addOption(value, label, disabled) {
      var opt = document.createElement("option");
      opt.value = value;
      opt.textContent = label;
      opt.disabled = !!disabled;
      slotSelect.appendChild(opt);
    }

    if (!dateVal) {
      slotSelect.disabled = true;
      addOption("", "Choose a date first", true);
      return;
    }

    var day = hoursForDate(dateVal);
    if (!day || !day[1]) {
      slotSelect.disabled = true;
      addOption("", "Closed on " + DAY_NAMES[weekdayOf(dateVal)], true);
      return;
    }

    var openMin = toMinutes(day[1]);
    var closeMin = toMinutes(day[2]);
    var isToday = dateVal === todayStr;
    var nowMin = now.hour * 60 + now.minute;

    slotSelect.disabled = false;
    addOption("", "Choose a time", true);

    for (var t = openMin; t < closeMin; t += 60) {
      var hhmm = String(Math.floor(t / 60)).padStart(2, "0") + ":" + String(t % 60).padStart(2, "0");
      var passed = isToday && t <= nowMin;
      addOption(hhmm, fmt12(hhmm) + (passed ? " (passed)" : ""), passed);
    }
  }

  dateInput.addEventListener("change", function () {
    clearInvalid(dateInput);
    clearInvalid(slotSelect);
    rebuildSlots();
  });
  dateInput.addEventListener("input", function () {
    clearInvalid(dateInput);
    clearInvalid(slotSelect);
    rebuildSlots();
  });

  /* ---------- Pre-fill service from query string (?service=...) ---------- */
  var params = new URLSearchParams(window.location.search);
  var serviceParam = params.get("service");
  if (serviceParam) {
    for (var i = 0; i < serviceSelect.options.length; i++) {
      if (serviceSelect.options[i].value === serviceParam) {
        serviceSelect.value = serviceParam;
        serviceSelect.dispatchEvent(new Event("change"));
        break;
      }
    }
    // Scroll the form into view when arriving via a quick-choice link
    form.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* ---------- Submit ---------- */
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    [nameInput, phoneInput, serviceSelect, visitSelect, dateInput, slotSelect].forEach(clearInvalid);

    var valid = true;

    if (!nameInput.value.trim()) {
      setInvalid(nameInput, "Please enter your full name.");
      valid = false;
    }
    if (!isValidKenyanPhone(phoneInput.value)) {
      setInvalid(phoneInput, "Enter a valid Kenyan number, e.g. 0712 345 678 or +254 712 345 678.");
      valid = false;
    }
    if (!serviceSelect.value) {
      setInvalid(serviceSelect, "Please choose a service.");
      valid = false;
    } else {
      var sel = serviceSelect.options[serviceSelect.selectedIndex];
      if (sel && sel.dataset.bookable === "false") {
        setInvalid(serviceSelect, "This service cannot be booked online — please call us instead.");
        valid = false;
      }
    }
    if (!visitSelect.value) {
      setInvalid(visitSelect, "Please choose a type of visit.");
      valid = false;
    }
    if (!dateInput.value) {
      setInvalid(dateInput, "Please choose a date.");
      valid = false;
    } else if (dateInput.value < todayStr) {
      setInvalid(dateInput, "Please choose today or a future date.");
      valid = false;
    }
    if (!slotSelect.value) {
      setInvalid(slotSelect, "Choose a time.");
      valid = false;
    }

    if (!valid) {
      showStatus("error", "Please fix the highlighted fields and try again.");
      var firstBad = form.querySelector(".is-invalid input, .is-invalid select");
      if (firstBad) firstBad.focus();
      return;
    }

    var payload = {
      name: nameInput.value.trim(),
      phone: normalisePhone(phoneInput.value),
      service: serviceSelect.value,
      visitType: visitSelect.value,
      date: dateInput.value,
      time: slotSelect.value,
      note: noteInput.value.trim(),
      hasRequestForm: requestFormInput ? requestFormInput.checked : false
    };

    var method = cfg.method;
    var promises = [];

    if (method === "whatsapp" || method === "both") {
      promises.push(sendWhatsApp(payload));
    }
    if (method === "formspree" || method === "both") {
      promises.push(sendFormspree(payload));
    }

    if (!promises.length) {
      showStatus("error", "Booking is not configured yet. Please call us on " + window.CLINIC.phoneDisplay + ".");
      return;
    }

    // Loading state
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending…";

    Promise.all(promises)
      .then(function () {
        showStatus("success",
          "Thank you, " + payload.name.split(" ")[0] + ". We received your request for " +
          payload.service + " on " + fmtDateShort(payload.date) + " at " + fmt12(payload.time) +
          ". The front desk will contact you on " + payload.phone + " to confirm. " +
          "Please bring your request form and ID.");
        form.reset();
        serviceSelect.value = "";
        rebuildSlots();
        refreshWhatsAppLinks();
      })
      .catch(function () {
        showStatus("error",
          "Something went wrong sending your request. Please call us on " +
          window.CLINIC.phoneDisplay + " or try WhatsApp instead.");
      })
      .finally(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = "Request booking";
      });
  });

  function sendWhatsApp(p) {
    return new Promise(function (resolve) {
      var msg =
        "Hello MTC Medical Centre, I would like to book a test.\n\n" +
        "Name: " + p.name + "\n" +
        "Phone: " + p.phone + "\n" +
        "Service: " + p.service + "\n" +
        "Type of visit: " + p.visitType + "\n" +
        "Preferred date: " + fmtDateShort(p.date) + " (" + p.date + ")\n" +
        "Preferred time: " + fmt12(p.time) +
        (p.hasRequestForm ? "\nI have a doctor's request form" : "") +
        (p.note ? "\nNote: " + p.note : "");
      var url = "https://wa.me/" + window.CLINIC.whatsappNumber + "?text=" + encodeURIComponent(msg);
      window.open(url, "_blank", "noopener");
      resolve();
    });
  }

  function sendFormspree(p) {
    return fetch("https://formspree.io/f/" + cfg.formspreeId, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({
        name: p.name,
        phone: p.phone,
        service: p.service,
        visitType: p.visitType,
        date: p.date,
        time: p.time,
        note: p.note,
        hasRequestForm: p.hasRequestForm,
        _subject: "New appointment request — " + p.service
      })
    }).then(function (res) {
      if (!res.ok) throw new Error("Formspree error " + res.status);
    });
  }
})();
