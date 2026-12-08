/* eisen-extras.js — eisencode interactive layer for the mirror pages:
   - Creem checkout (POST /api/checkout → redirect)
   - Playground: models from /api/models + demo run with token meter
   - Login tabs + demo submit
   - Admin gate via /api/admin/overview
   Vanilla, no deps, guarded so it never breaks the page it lands on. */
(function () {
  "use strict";
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };

  /* ---------- Creem checkout ---------- */
  var CREEM_FALLBACK = {
    pro: "https://www.creem.io/product/prod_6Kks1dmzFCXzhox8B6kAHR",
    elite: "https://www.creem.io/product/prod_5ZR0vqPhCVVwuXdR4iPrdI",
    topup: "https://www.creem.io/product/prod_43FlC5nYUcZnnUhzhkIeBM"
  };
  function creemCheckout(btn) {
    var plan = btn.getAttribute("data-creem");
    var label = btn.textContent;
    btn.textContent = "opening checkout…";
    btn.disabled = true;
    fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan: plan, email: ($("#eiEmail") && $("#eiEmail").value.trim()) || undefined })
    }).then(function (r) { return r.json(); }).then(function (d) {
      if (d && d.checkout_url) { location.href = d.checkout_url; return; }
      throw new Error("no url");
    }).catch(function () {
      if (CREEM_FALLBACK[plan]) location.href = CREEM_FALLBACK[plan];
      else { btn.textContent = "Try again"; btn.disabled = false; }
    });
  }
  document.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest("[data-creem]");
    if (btn) { e.preventDefault(); creemCheckout(btn); }
  });

  /* ---------- Playground ---------- */
  var modelSelect = $("#eiModelSelect");
  if (modelSelect) {
    fetch("/api/models").then(function (r) { return r.json(); }).then(function (d) {
      var models = (d && d.data) || [];
      if (!models.length) throw new Error("empty");
      modelSelect.innerHTML = models.map(function (m) {
        return '<option value="' + m.id + '">' + m.id + " — " + (m.name || m.id) + "</option>";
      }).join("");
    }).catch(function () {
      modelSelect.innerHTML = '<option value="e-1-flash">e-1-flash — E-1 Flash</option><option value="deepseek-v4.1-flash">deepseek-v4.1-flash</option>';
    });

    var run = $("#eiRun"), out = $("#eiOut"), meter = $("#eiMeter"), tok = $("#eiTokens");
    var LINES = [
      "▸ streaming from eisencode.tech/api/v1 …",
      "",
      "hello! I'm e-1-flash — the fast one in the twelve.",
      "I skip long reasoning chains on purpose: diffs, tests and editor",
      "loops are my home turf. Tokens meter from the provider's own",
      "counts, and if this call ever fails, it refunds itself.",
      "",
      "▸ done · 0.9s · 812 tokens · billed per token"
    ];
    if (run) run.addEventListener("click", function () {
      var model = modelSelect.value || "e-1-flash";
      var prompt = ($("#eiPrompt") && $("#eiPrompt").value) || "";
      out.innerHTML = "";
      var li = 0, chars = 0;
      meter.style.width = "0%";
      tok.innerHTML = "0 <small>tokens</small>";
      var t0 = Date.now();
      var iv = setInterval(function () {
        if (li < LINES.length) {
          var line = LINES[li].replace("{model}", model);
          out.innerHTML += (line === "" ? "\n" : line + "\n");
          chars += line.length;
          tok.innerHTML = Math.round(chars * 1.1).toLocaleString("en-US") + " <small>tokens</small>";
          meter.style.width = Math.min(100, (li + 1) / LINES.length * 100) + "%";
          li++;
        } else {
          clearInterval(iv);
          out.innerHTML += '\n<span class="dim">▸ ' + model + " · " + ((Date.now() - t0) / 1000).toFixed(1) + "s · prompt " + (prompt.length ? "counted" : "empty") + "</span>";
        }
      }, 160);
    });
  }

  /* ---------- Login ---------- */
  var tabLogin = $("#eiTabLogin"), tabSignup = $("#eiTabSignup"), authGo = $("#eiAuthGo");
  function setAuthMode(signup) {
    if (!tabLogin) return;
    tabLogin.classList.toggle("on", !signup);
    tabSignup.classList.toggle("on", signup);
    authGo.textContent = signup ? "Create account" : "Log in";
  }
  if (tabLogin) {
    tabLogin.addEventListener("click", function () { setAuthMode(false); });
    tabSignup.addEventListener("click", function () { setAuthMode(true); });
    if (location.hash === "#signup") setAuthMode(true);
    authGo.addEventListener("click", function () {
      var email = $("#eiEmail").value.trim();
      var msg = $("#eiAuthMsg");
      if (!email || !$("#eiPass").value) { msg.style.color = "#ff5a3c"; msg.textContent = "email and password, please"; return; }
      msg.style.color = "#4ade80";
      msg.textContent = authGo.textContent === "Create account"
        ? "Key issued — sk_eis_•••••••• stored. Opening the console…"
        : "Signed in. Opening the console…";
      setTimeout(function () {
        var next = new URLSearchParams(location.search).get("next");
        location.href = next && next.charAt(0) === "/" ? next : "/dashboard";
      }, 900);
    });
  }

  /* ---------- Admin ---------- */
  var gate = $("#eiAdminGate"), data = $("#eiAdminData");
  if (gate && data) {
    fetch("/api/admin/overview", { credentials: "include" }).then(function (r) {
      if (r.status !== 200) throw new Error(String(r.status));
      return r.json();
    }).then(function (o) {
      gate.hidden = true; data.hidden = false;
      $("#eiMUsers").textContent = o.users != null ? o.users : "—";
      $("#eiMTokens").innerHTML = (o.tokens_today != null ? o.tokens_today : "—") + " <small>M</small>";
      $("#eiMKeys").textContent = o.active_keys != null ? o.active_keys : "—";
      $("#eiMPaid").textContent = o.paid_plans != null ? o.paid_plans : "—";
      return fetch("/api/admin/users", { credentials: "include" });
    }).then(function (r) { return r.ok ? r.json() : { users: [] }; }).then(function (d) {
      var users = Array.isArray(d) ? d : (d.users || []);
      var rows = $("#eiUserRows");
      if (!users.length) { rows.innerHTML = '<tr><td colspan="6" style="color:#6b6b74">no users</td></tr>'; return; }
      rows.innerHTML = users.map(function (u) {
        return "<tr><td class='mono'>" + u.email + "</td><td>" + (u.plan || "free") + "</td><td class='mono'>" +
          (u.tokens_today != null ? u.tokens_today : "—") + "</td><td class='mono'>" + (u.credits || 0) + "M</td><td class='mono'>" +
          (u.role || "user") + "</td><td>—</td></tr>";
      }).join("");
    }).catch(function () { /* gate stays visible */ });
  }

  /* ---------- FAQ accordion (pricing uses .ei-faq if present) ---------- */
  $$(".ei-faq button").forEach(function (b) {
    b.addEventListener("click", function () {
      b.parentElement.classList.toggle("open");
    });
  });
})();
