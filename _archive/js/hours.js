/* Open-now status + today's hours highlighting.
   Uses Africa/Nairobi time regardless of visitor's timezone. */
(function () {
  "use strict";

  var TZ = "Africa/Nairobi";

  function partsInNairobi(date) {
    var fmt = new Intl.DateTimeFormat("en-KE", {
      timeZone: TZ,
      weekday: "long",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    });
    var out = {};
    fmt.formatToParts(date).forEach(function (p) { out[p.type] = p.value; });
    return out;
  }

  function toMinutes(hhmm) {
    var p = hhmm.split(":");
    return parseInt(p[0], 10) * 60 + parseInt(p[1], 10);
  }

  function fmtTime(hhmm) {
    var p = hhmm.split(":");
    var h = parseInt(p[0], 10);
    var suffix = h >= 12 ? "PM" : "AM";
    var h12 = h % 12 === 0 ? 12 : h % 12;
    return h12 + ":" + p[1] + " " + suffix;
  }

  function findToday(hours) {
    var weekday = partsInNairobi(new Date()).weekday;
    for (var i = 0; i < hours.length; i++) {
      if (hours[i][0] === weekday) return hours[i];
    }
    return null;
  }

  /* Returns { open: bool, label: string } */
  window.clinicStatus = function () {
    var hours = window.CLINIC.hours;
    var today = findToday(hours);
    var now = partsInNairobi(new Date());
    var nowMin = parseInt(now.hour, 10) * 60 + parseInt(now.minute, 10);

    if (!today || !today[1]) {
      return { open: false, label: "Closed today" };
    }
    var openMin = toMinutes(today[1]);
    var closeMin = toMinutes(today[2]);

    if (nowMin >= openMin && nowMin < closeMin) {
      return { open: true, label: "Open now · closes " + fmtTime(today[2]) };
    }
    if (nowMin < openMin) {
      return { open: false, label: "Opens today at " + fmtTime(today[1]) };
    }
    // Closed for today — find next opening day
    var dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    var idx = dayNames.indexOf(today[0]);
    for (var d = 1; d <= 7; d++) {
      var next = hours[(idx + d) % 7];
      if (next[1]) {
        return { open: false, label: "Closed · opens " + next[0] + " " + fmtTime(next[1]) };
      }
    }
    return { open: false, label: "Closed" };
  };

  /* Render status badge(s) marked with data-clinic-status */
  function renderStatus() {
    var els = document.querySelectorAll("[data-clinic-status]");
    if (!els.length) return;
    var s = window.clinicStatus();
    els.forEach(function (el) {
      el.classList.toggle("is-open", s.open);
      el.classList.toggle("is-closed", !s.open);
      var textEl = el.querySelector("[data-status-text]") || el;
      textEl.textContent = s.label;
    });
  }

  function fmtDisplay(hhmm) {
    var p = hhmm.split(":");
    var h = parseInt(p[0], 10);
    var suffix = h >= 12 ? "PM" : "AM";
    var h12 = h % 12 === 0 ? 12 : h % 12;
    return h12 + ":" + p[1] + " " + suffix;
  }

  /* Populate any table marked data-hours-table from CLINIC.hours.
     Static rows in the HTML act as a no-JS fallback. */
  function renderTables() {
    var tables = document.querySelectorAll("[data-hours-table]");
    tables.forEach(function (table) {
      var tbody = table.querySelector("tbody");
      if (!tbody) return;
      tbody.innerHTML = "";
      window.CLINIC.hours.forEach(function (row) {
        var tr = document.createElement("tr");
        var day = document.createElement("td");
        day.setAttribute("data-day", row[0]);
        day.textContent = row[0];
        var hrs = document.createElement("td");
        hrs.textContent = row[1] ? fmtDisplay(row[1]) + " – " + fmtDisplay(row[2]) : "Closed";
        tr.appendChild(day);
        tr.appendChild(hrs);
        tbody.appendChild(tr);
      });
    });
  }

  /* Highlight today's row in any table marked data-hours-table */
  function highlightToday() {
    var tables = document.querySelectorAll("[data-hours-table]");
    if (!tables.length) return;
    var weekday = partsInNairobi(new Date()).weekday;
    tables.forEach(function (table) {
      table.querySelectorAll("tbody tr").forEach(function (tr) {
        var dayCell = tr.querySelector("[data-day]");
        if (dayCell && dayCell.textContent.trim() === weekday) {
          tr.classList.add("is-today");
        }
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderStatus();
    renderTables();
    highlightToday();
  });
})();
