(() => {
  document.querySelector('[data-cl-filter="api"]')?.remove();
})();
(async () => {
  document.querySelectorAll("[data-cl-source-classes]").forEach((e) => {
    const a = (e.getAttribute("data-cl-source-classes") || "")
      .split(/\s+/)
      .filter(Boolean);
    a.length && e.classList.add(...a);
  }),
    document.querySelectorAll('[class*="cl-source-"]').forEach((e) => {
      for (const a of [...e.classList])
        a.startsWith("cl-source-") && e.classList.remove(a);
    }),
    document
      .querySelectorAll('.cl-root a[href="#"],.cl-root a[data-cl-filter]')
      .forEach((e) => {
        const a = document.createElement("button");
        for (const { name: c, value: d } of e.attributes)
          c !== "href" && a.setAttribute(c, d);
        a.classList.remove("w-button"),
          (a.type = "button"),
          a.append(...e.childNodes),
          e.replaceWith(a);
      }),
    document
      .querySelectorAll(".cl-root button")
      .forEach((e) => (e.type = "button")),
    document.querySelectorAll(".cl-root form").forEach((e) =>
      e.addEventListener(
        "submit",
        (a) => {
          a.preventDefault(), a.stopImmediatePropagation();
        },
        !0
      )
    );
  const N = document.querySelector("#action-only");
  N?.parentElement.classList.contains("w-checkbox") &&
    N.parentElement.replaceWith(N),
    N && N.setAttribute("aria-label", "Action required"),
    document.querySelectorAll(".cl-choice input").forEach((e, a) => {
      (e.id = "changelog-preference-" + a), (e.closest("label").htmlFor = e.id);
    });
  const clFollowDialog = document.querySelector("#subscribe-dialog");
  if (clFollowDialog) {
    clFollowDialog.setAttribute("aria-describedby", "subscribe-scope");
    clFollowDialog.innerHTML =
      '<div class="cl-follow-head"><h2 id="subscribe-title">Follow</h2><button type="button" data-close aria-label="Close subscribe dialog">\u00d7</button></div><p id="subscribe-scope"></p><p id="subscribe-search-note" hidden>Search text is not part of the feed.</p><fieldset><legend>How often?</legend><div class="cl-choice-grid cl-cadence"><label class="cl-choice"><input type="radio" name="cadence" value="now" checked><span class="cl-choice-title">Instant</span><span class="cl-choice-detail">Posts within about 20–30 minutes of a change</span></label><label class="cl-choice"><input type="radio" name="cadence" value="daily"><span class="cl-choice-title">Daily digest</span><span class="cl-choice-detail">One summary per day, around 00:30 UTC</span></label><label class="cl-choice"><input type="radio" name="cadence" value="weekly"><span class="cl-choice-title">Weekly digest</span><span class="cl-choice-detail">One summary every Monday, around 00:30 UTC</span></label></div></fieldset><div class="cl-feed-command"><p>Paste this command into your Slack channel:</p><div class="cl-follow-copy"><code id="subscription-command"></code><button type="button" id="copy-command" data-copy-from="subscription-command">Copy</button></div><p class="cl-first-time">First time? <a class="cl-text-link" href="https://slack.com/marketplace/A0F81R7U7-rss" target="_blank" rel="noopener">Add the RSS app</a> to your Slack workspace.</p><p class="cl-first-time cl-feed-stop">To stop: <code>/feed list</code>, then <code>/feed remove &lt;id&gt;</code> in that channel.</p><p>Or paste this URL into any feed reader:</p><div class="cl-follow-copy"><code id="subscription-url"></code><button type="button" id="copy-url" data-copy-from="subscription-url">Copy</button></div></div><p class="cl-follow-view"><button type="button" id="copy-view">Copy link to this view</button></p>';
    const style = document.createElement("style");
    style.id = "changelog-minimal-follow";
    style.textContent =
      '#subscribe-dialog{width:min(520px,calc(100% - 32px))!important;padding:28px!important;border-radius:0!important;max-height:calc(100dvh - 32px)!important}#subscribe-dialog::backdrop{background:#0003;backdrop-filter:none}#subscribe-dialog .cl-follow-head{display:flex;align-items:center;justify-content:space-between;gap:24px}#subscribe-dialog h2{font:400 30px/1.1 "Focal Web",Arial,sans-serif;letter-spacing:-.02em;margin:0}#subscribe-dialog [data-close]{font:400 26px/1 Arial;padding:0;background:none;width:28px;height:32px}#subscribe-dialog #subscribe-scope{font:400 13px/1.4 "Hal Timezone Mono",monospace;color:#58625b;margin:10px 0 26px}#subscribe-dialog #subscribe-search-note{font:400 12px/1.4 "Hal Timezone Mono",monospace;color:#58625b;margin:-20px 0 26px}#subscribe-dialog fieldset{border:0;padding:0;margin:0 0 24px;min-width:0}#subscribe-dialog legend{font-size:16px;font-weight:500;margin-bottom:12px}#subscribe-dialog .cl-follow-copy{display:flex;align-items:center;gap:16px;background:#f3f5f2;padding:14px}#subscribe-dialog .cl-follow-copy code{flex:1;min-width:0;overflow-wrap:anywhere;font:400 13px/1.5 "Hal Timezone Mono",monospace}#subscribe-dialog [data-copy-from]{flex:none;padding:3px 5px;background:#e5ece7;font:400 14px/1.4 "Hal Timezone Mono",monospace}#subscribe-dialog [data-copy-from]:hover{background:var(--cl-page-accent,#e5ece7);color:var(--cl-page-accent-ink,#000)}#subscribe-dialog .cl-feed-command .cl-first-time{margin:10px 0 22px}#subscribe-dialog .cl-feed-command .cl-feed-stop{margin-top:-14px}#subscribe-dialog .cl-feed-stop code{font:400 12px/1.4 "Hal Timezone Mono",monospace}#subscribe-dialog .cl-follow-view{margin:22px 0 0}#subscribe-dialog #copy-view{padding:0;background:none;color:inherit;font:400 14px/1.4 "Hal Timezone Mono",monospace;text-decoration:underline;text-underline-offset:3px;cursor:pointer}@media(max-width:480px){#subscribe-dialog{padding:22px!important}#subscribe-dialog h2{font-size:26px}#subscribe-dialog .cl-follow-copy{align-items:flex-start;gap:10px}}';
    document.head.append(style);
  }
  const ne = document.querySelector(".cl-removal-trigger > span:nth-child(2)");
  ne && ne.classList.add("cl-next-removal"),
    document
      .querySelector(".cl-feed-command > p:last-child")
      ?.classList.add("cl-first-time");
  const oe = document.querySelector("#toast");
  oe && (oe.hidden = !0);
  function Le({
    getData: e,
    getState: a,
    card: c,
    matchQuery: d,
    unavailable: m,
  }) {
    const o = (n) => document.querySelector(n),
      f = (n) =>
        String(n).replace(
          /[&<>"']/g,
          (i) =>
            ({
              "&": "&amp;",
              "<": "&lt;",
              ">": "&gt;",
              '"': "&quot;",
              "'": "&#39;",
            }[i])
        ),
      Y = new URLSearchParams(location.search);
    let L = Y.get("view") === "calendar" ? "calendar" : "grid",
      g = /^\d{4}-(0[1-9]|1[0-2])$/.test(Y.get("month") || "")
        ? Y.get("month")
        : new Intl.DateTimeFormat("en-CA", {
            timeZone: "America/Los_Angeles",
            year: "numeric",
            month: "2-digit",
          }).format(new Date()),
      y = g + "-01",
      x = null,
      H = !1,
      W,
      J = !1,
      ve = 0;
    const ye = (n) =>
        new Intl.DateTimeFormat("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
          year: "numeric",
          timeZone: "UTC",
        }).format(new Date(n + "T12:00:00Z")),
      be = (n) => n.toISOString().slice(0, 10),
      _ = (n, i) => be(new Date(Date.parse(n + "T12:00:00Z") + i * 864e5)),
      A = document.createElement("div");
    (A.className = "cl-changelog-view-tools"),
      (A.innerHTML =
        '<div class="cl-changelog-view-tabs" role="tablist" aria-label="Changelog view"><button type="button" role="tab" id="view-grid" data-changelog-view="grid" aria-controls="changelog-grid-panel"><svg viewBox="0 0 20 20" aria-hidden="true"><rect x="2" y="2" width="6" height="6"/><rect x="12" y="2" width="6" height="6"/><rect x="2" y="12" width="6" height="6"/><rect x="12" y="12" width="6" height="6"/></svg>Grid</button><button type="button" role="tab" id="view-calendar" data-changelog-view="calendar" aria-controls="changelog-calendar-panel"><svg viewBox="0 0 20 20" aria-hidden="true"><rect x="2" y="4" width="16" height="14" rx="1"/><path d="M2 8h16M6 1v6M14 1v6"/></svg>Calendar</button></div>');
    const we = o(".cl-date-context");
    we.before(A), A.prepend(we);
    const q = document.createElement("div");
    (q.id = "changelog-grid-panel"),
      q.setAttribute("role", "tabpanel"),
      q.setAttribute("aria-labelledby", "view-grid");
    const Te = o(".cl-removal-trigger"),
      Me = o(".cl-feed-layout");
    Te.before(q), q.append(Te, Me);
    const h = document.createElement("div");
    (h.id = "changelog-calendar-panel"),
      h.setAttribute("role", "tabpanel"),
      h.setAttribute("aria-labelledby", "view-calendar"),
      (h.hidden = !0),
      q.after(h),
      (h.innerHTML =
        '<div class="cl-calendar-toolbar"><div class="cl-calendar-month-controls"><button type="button" class="cl-calendar-arrow" data-month-step="-1" aria-label="Previous month">\u2190</button><h2 id="combined-calendar-month" aria-live="polite"></h2><button type="button" class="cl-calendar-arrow" data-month-step="1" aria-label="Next month">\u2192</button><button type="button" class="cl-text-button cl-calendar-today" id="combined-calendar-today">Today</button></div><div class="cl-calendar-legend" aria-label="Event types"><span class="cl-legend-launch">New Releases</span><span class="cl-legend-removal">Removals</span><span class="cl-legend-platform">Platform</span></div></div><p class="cl-calendar-help" id="combined-calendar-help">Hover over a date to preview its cards. Click or tap to keep them open.</p><div id="combined-calendar-days"></div><p id="combined-calendar-status" class="cl-calendar-month-status" role="status"></p>');
    const clLayoutStyle = document.createElement("style");
    (clLayoutStyle.id = "changelog-cms-layout"),
      (clLayoutStyle.textContent =
        '.cl-root #changelog-calendar-panel{grid-column:3/13;grid-row:3;min-width:0}@media(max-width:991px){.cl-root #changelog-calendar-panel{grid-column:2/13}}@media(max-width:767px){.cl-root #changelog-calendar-panel{grid-column:1/13}}.cl-root .cl-preview-categories #active-endpoints{padding:0}.cl-root #active-endpoints .cl-url-filter{font:400 12px/14.4px "Hal Timezone Mono",monospace;text-transform:uppercase;text-decoration:none;padding:0 4px 2px;background:#fff;color:#000;border:1px dashed #000;cursor:pointer}.cl-root #active-endpoints .cl-url-filter:hover{background:#e5ece7}'),
      document.head.append(clLayoutStyle);
    const u = document.createElement("div");
    (u.id = "day-card-popover"),
      (u.className = "cl-day-card-popover"),
      u.setAttribute("popover", "manual"),
      u.setAttribute("role", "dialog"),
      u.setAttribute("aria-labelledby", "day-card-title"),
      (u.innerHTML =
        '<div class="cl-day-card-header"><h2 id="day-card-title"></h2><button type="button" aria-label="Close date preview">\xD7</button></div><div class="cl-day-card-body"></div>'),
      document.querySelector(".cl-dialog-root").append(u);
    let F = [];
    const D = () => u.matches(":popover-open");
    function Ee(n) {
      L === "calendar" && (n.set("view", "calendar"), n.set("month", g));
    }
    function B() {
      const n = new URLSearchParams(location.search);
      n.delete("view"),
        n.delete("month"),
        Ee(n),
        history.replaceState(
          null,
          "",
          location.pathname + (n.size ? "?" + n : "") + location.hash
        );
    }
    function R(n = !1) {
      clearTimeout(W);
      const i = x;
      (J = !0),
        n && (ve = performance.now() + 250),
        D() && u.hidePopover(),
        i?.setAttribute("aria-expanded", "false"),
        (x = null),
        (H = !1),
        n && i?.focus({ preventScroll: !0 }),
        (J = !1);
    }
    function ee() {
      if (!x || !D()) return;
      const n = 12,
        i = u.offsetWidth,
        s = u.offsetHeight,
        l = x.getBoundingClientRect();
      if (innerWidth <= 767) {
        (u.style.left = n + "px"),
          (u.style.top = Math.max(n, innerHeight - s - n) + "px");
        return;
      }
      let v = l.right + 10,
        b = l.top;
      v + i > innerWidth - n && (v = l.left - i - 10),
        v < n &&
          ((v = Math.max(n, Math.min(l.left, innerWidth - i - n))),
          (b = l.bottom + 10),
          b + s > innerHeight - n && (b = l.top - s - 10)),
        (u.style.left = Math.max(n, Math.min(v, innerWidth - i - n)) + "px"),
        (u.style.top = Math.max(n, Math.min(b, innerHeight - s - n)) + "px");
    }
    function te(n, i = !1, s = !1) {
      if ((clearTimeout(W), !(H && !i && x !== n))) {
        if (x !== n) {
          x?.setAttribute("aria-expanded", "false"), (x = n);
          const l = n.dataset.date,
            v = F.filter((b) => b.day === l);
          (o("#day-card-title").textContent = ye(l)),
            (o(".cl-day-card-body").innerHTML = v.length
              ? v
                  .map((b, V) =>
                    c({ ...b.entry, id: `calendar-preview-${b.entry.id}-${V}` })
                  )
                  .join("")
              : '<p class="cl-day-card-empty">No updates on this date.</p>'),
            (u.scrollTop = 0);
        }
        (H = i || H),
          n.setAttribute("aria-expanded", "true"),
          D() || u.showPopover(),
          ee(),
          s && u.querySelector("button").focus({ preventScroll: !0 });
      }
    }
    function xe() {
      clearTimeout(W),
        !H &&
          (W = setTimeout(() => {
            !u.matches(":hover") && !u.contains(document.activeElement) && R();
          }, 200));
    }
    function Ne() {
      const n = e(),
        i = a();
      return [
        ...n.entries
          .filter((s) => !["deprecated", "removed"].includes(s.kind))
          .map((s) => ({
            day: s.date.slice(0, 10),
            title: s.title,
            treatment: s.variant,
            entry: s,
          })),
        ...n.schedule.map((s) => ({
          day: s.date,
          title: s.title,
          treatment: "removal",
          entry: n.entries.find((l) => l.id === s.id),
        })),
      ].filter(
        ({ entry: s }) =>
          s &&
          (!m || !["deprecated", "removed"].includes(s.kind)) &&
          (!i.stream || i.stream === s.stream) &&
          (!i.category || s.categories.includes(i.category)) &&
          (!i.change || s.kind === i.change) &&
          (!i.action || s.impact === "action") &&
          (!i.endpoints.length ||
            s.endpoints.some((l) => i.endpoints.includes(l.id))) &&
          d(
            [
              s.title,
              s.summary,
              ...s.tags,
              ...s.endpoints.map((l) => l.moveToTitle || ""),
            ],
            s.endpoints.flatMap((l) => [l.id, l.moveTo || ""]),
            i.query
          )
      );
    }
    function U() {
      if (
        (R(),
        (q.hidden = L !== "grid"),
        (h.hidden = L !== "calendar"),
        A.querySelectorAll("[role=tab]").forEach((w) => {
          const O = w.dataset.changelogView === L;
          w.setAttribute("aria-selected", String(O)), (w.tabIndex = O ? 0 : -1);
        }),
        L !== "calendar")
      )
        return;
      F = Ne();
      const n = g + "-01",
        [i, s] = g.split("-").map(Number),
        l = new Date(n + "T12:00:00Z").getUTCDay(),
        v = Math.ceil((l + new Date(Date.UTC(i, s, 0)).getUTCDate()) / 7) * 7,
        b = _(n, -l),
        V = [];
      o("#combined-calendar-month").textContent = new Intl.DateTimeFormat(
        "en-US",
        { month: "long", year: "numeric", timeZone: "UTC" }
      ).format(new Date(n + "T12:00:00Z"));
      for (let w = 0; w < v; w += 7) {
        const O = [];
        for (let ae = 0; ae < 7; ae++) {
          const P = _(b, w + ae),
            M = F.filter((S) => S.day === P),
            z = P === e().asOf;
          O.push(
            `<td><button type="button" class="cl-calendar-day${
              P.slice(0, 7) !== g ? " cl-is-outside" : ""
            }${z ? " cl-is-today" : ""}${
              M.some((S) => S.treatment === "removal") ? " cl-has-removal" : ""
            }" data-date="${P}" aria-haspopup="dialog" aria-controls="day-card-popover" aria-expanded="false" aria-label="${f(
              ye(P) +
                (z ? ", today" : "") +
                (M.length
                  ? ", " + M.map((S) => S.title).join(", ")
                  : ", no updates")
            )}" ${z ? 'aria-current="date"' : ""} tabindex="${
              P === y ? 0 : -1
            }"><span class="cl-calendar-day-number"><span>${Number(
              P.slice(-2)
            )}</span>${
              z ? "<small>Today</small>" : ""
            }</span><span class="cl-calendar-events" aria-hidden="true">${M.slice(
              0,
              2
            )
              .map(
                (S) =>
                  `<span class="cl-calendar-event cl-is-${S.treatment}">${f(
                    S.title
                  )}</span>`
              )
              .join("")}${
              M.length > 2
                ? `<span class="cl-calendar-more">+${M.length - 2}</span>`
                : ""
            }</span></button></td>`
          );
        }
        V.push("<tr>" + O.join("") + "</tr>");
      }
      o(
        "#combined-calendar-days"
      ).innerHTML = `<table class="cl-calendar-table" aria-labelledby="combined-calendar-month" aria-describedby="combined-calendar-help"><thead><tr>${[
        "Sun",
        "Mon",
        "Tue",
        "Wed",
        "Thu",
        "Fri",
        "Sat",
      ]
        .map((w) => `<th scope="col">${w}</th>`)
        .join("")}</tr></thead><tbody>${V.join("")}</tbody></table>`;
      const $e = F.filter((w) => w.day.startsWith(g)).length;
      o("#combined-calendar-status").textContent = m
        ? "Removal dates could not be loaded. Available updates are shown."
        : `${$e} ${
            $e === 1 ? "event" : "events"
          } this month \xB7 Updates in UTC; removals at 00:00 PT.`;
    }
    function ke(n, i = !1) {
      (L = n), U(), B(), i && o("#view-" + L).focus();
    }
    return (
      A.addEventListener("click", (n) => {
        const i = n.target.closest("[data-changelog-view]");
        i && ke(i.dataset.changelogView);
      }),
      A.addEventListener("keydown", (n) => {
        ["ArrowLeft", "ArrowRight", "Home", "End"].includes(n.key) &&
          (n.preventDefault(),
          ke(
            n.key === "Home"
              ? "grid"
              : n.key === "End" || L === "grid"
              ? "calendar"
              : "grid",
            !0
          ));
      }),
      h.addEventListener("click", (n) => {
        const i = n.target.closest("[data-month-step]"),
          s = n.target.closest("[data-date]");
        if (i) {
          const [l, v] = g.split("-").map(Number);
          (g = be(
            new Date(Date.UTC(l, v - 1 + Number(i.dataset.monthStep), 1))
          ).slice(0, 7)),
            (y = g + "-01"),
            U(),
            B();
        } else
          s &&
            ((y = s.dataset.date),
            h
              .querySelectorAll("[data-date]")
              .forEach((l) => (l.tabIndex = l === s ? 0 : -1)),
            te(s, !0, !0));
      }),
      o("#combined-calendar-today").addEventListener("click", () => {
        (y = e().asOf),
          (g = y.slice(0, 7)),
          U(),
          B(),
          h.querySelector(`[data-date="${y}"]`)?.focus();
      }),
      h.addEventListener("pointerover", (n) => {
        const i = n.target.closest("[data-date]");
        i && n.pointerType !== "touch" && performance.now() > ve && te(i);
      }),
      h.addEventListener("pointerout", (n) => {
        const i = n.target.closest("[data-date]");
        i && !i.contains(n.relatedTarget) && xe();
      }),
      h.addEventListener("focusin", (n) => {
        const i = n.target.closest("[data-date]");
        i && !J && te(i);
      }),
      h.addEventListener("keydown", (n) => {
        const i = n.target.closest("[data-date]"),
          s = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
        !i ||
          !(n.key in s) ||
          (n.preventDefault(),
          R(),
          (y = _(i.dataset.date, s[n.key])),
          y.slice(0, 7) !== g && ((g = y.slice(0, 7)), U(), B()),
          h
            .querySelectorAll("[data-date]")
            .forEach((l) => (l.tabIndex = l.dataset.date === y ? 0 : -1)),
          h.querySelector(`[data-date="${y}"]`)?.focus());
      }),
      u.addEventListener("pointerenter", () => clearTimeout(W)),
      u.addEventListener("pointerleave", xe),
      u.querySelector("button").addEventListener("click", () => R(!0)),
      document.addEventListener("pointerdown", (n) => {
        D() && !u.contains(n.target) && !x?.contains(n.target) && R();
      }),
      document.addEventListener("keydown", (n) => {
        n.key === "Escape" && D() && (n.preventDefault(), R(!0));
      }),
      document.addEventListener("focusin", (n) => {
        D() &&
          !u.contains(n.target) &&
          !x?.contains(n.target) &&
          !n.target.closest("[data-date]") &&
          R();
      }),
      window.addEventListener("resize", ee),
      window.addEventListener(
        "scroll",
        () => {
          D() && ee();
        },
        { passive: !0 }
      ),
      U(),
      { render: U, addURLState: Ee }
    );
  }
  const r = (e, a = document) => a.querySelector(e),
    T = (e, a = document) => [...a.querySelectorAll(e)],
    p = (e = "") =>
      String(e).replace(
        /[&<>"']/g,
        (a) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
          }[a])
      ),
    ie = {
      launch: "New Releases",
      updated: "Updates",
      deprecated: "Deprecations",
      removed: "Removals",
      platform: "Platform",
      api: "API",
    },
    clChangeForPill = {
      "new release": "launch",
      updates: "updated",
      deprecations: "deprecated",
      removals: "removed",
      platform: "platform",
    },
    clCategoryLabel = (a) =>
      a === "api"
        ? "API"
        : a === "3d"
        ? "3D"
        : a === "worlds"
        ? "World Models"
        : a[0].toUpperCase() + a.slice(1),
    Se = (e) =>
      new Intl.DateTimeFormat("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      }).format(new Date(e)),
    re = (e) =>
      new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      }).format(new Date(e)),
    Ce = (e) =>
      new Intl.DateTimeFormat("en-US", {
        weekday: "long",
        timeZone: "UTC",
      }).format(new Date(e)),
    E = new URLSearchParams(location.search),
    t = {
      stream: E.get("type") || "",
      category: E.get("category") || "",
      change: E.get("change") || "",
      action: E.get("impact") === "action",
      query: E.get("q") || "",
      endpoints: (E.get("endpoint") || "")
        .split(",")
        .map((e) => e.trim().toLowerCase())
        .filter(Boolean),
      schedule: "upcoming",
      removedQuery: "",
    },
    Ae = E.get("preview") === "all-types",
    k = E.get("preview") === "unavailable",
    j = r("#subscribe-dialog"),
    C = r("#removals-dialog"),
    se = r("#removals-panel"),
    qe = r(".cl-removal-rail");
  let I = { entries: [], schedule: [], asOf: "2026-11-02" },
    Q,
    ce;
  const de = Le({
    getData: () => I,
    getState: () => t,
    card: me,
    matchQuery: K,
    unavailable: k,
  });
  function G(e = !1) {
    const a = new URLSearchParams(),
      c = clChangeForPill[clCategory] || t.change;
    return (
      t.stream && a.set("type", t.stream),
      t.category && a.set("category", t.category),
      c && a.set("change", c),
      (t.action || clCategory === "action required") &&
        a.set("impact", "action"),
      t.endpoints.length && a.set("endpoint", t.endpoints.join(",")),
      e && t.query.trim() && a.set("q", t.query.trim()),
      a
    );
  }
  function De() {
    const e = G(!0);
    E.has("preview") && e.set("preview", E.get("preview")),
      de.addURLState(e),
      history.replaceState(
        null,
        "",
        location.pathname + (e.size ? "?" + e : "") + location.hash
      );
  }
  function K(e, a, c) {
    const d = c.trim().toLowerCase();
    if (!d) return !0;
    const m = clQueryId(d);
    return a.some((o) => o.toLowerCase() === m)
      ? !0
      : d
          .split(/\s+/)
          .every((o) => [...e, ...a].join(" ").toLowerCase().includes(o));
  }
  function le(e, a) {
    return e.moveTo
      ? `<a class="cl-text-link" href="/models/${p(
          e.moveTo
        )}">Migrate to <span class="cl-replacement-model">${p(
          e.moveToTitle || e.moveTo
        )}</span><span class="cl-arrow" aria-hidden="true">\u2197</span></a>`
      : `<span class="cl-no-replacement">${
          a === "deprecated"
            ? "No direct replacement yet"
            : "No direct replacement."
        }</span>`;
  }
  function me(e) {
    const a = ["deprecated", "removed"].includes(e.kind),
      c = [],
      timeHTML =
        e.stream === "models"
          ? `<time class="cl-entry-time" datetime="${p(
              e.date
            )}">${new Intl.DateTimeFormat("en-GB", {
              hour: "2-digit",
              minute: "2-digit",
              timeZone: "UTC",
            }).format(new Date(e.date))} UTC</time>`
          : "";
    const d = e.endpoints.length
      ? `<div class="cl-entry-endpoints">${e.endpoints
          .map(
            (o) =>
              `<div class="cl-endpoint-row${
                a ? " cl-removal-endpoint" : ""
              }"><code>${p(o.id)}</code><div class="cl-endpoint-actions">${
                a
                  ? le(o, e.kind)
                  : `<a class="cl-model-endpoint-link" href="/models/${p(
                      o.id
                    )}">Playground \u2197</a><a class="cl-model-endpoint-link" href="/models/${p(
                      o.id
                    )}/api">API \u2197</a>`
              }</div></div>`
          )
          .join("")}</div>`
      : "";
    let m = "";
    return (
      e.kind === "deprecated" &&
        (m = `<div class="cl-entry-footer"><span>Available until <strong>${re(
          e.retiresOn
        )}</strong></span><span>00:00 PT</span></div>`),
      e.link &&
        (m = `<div class="cl-entry-footer"><a class="cl-text-link" href="${p(
          e.link.href
        )}">${p(
          e.link.label
        )}<span class="cl-arrow" aria-hidden="true">\u2197</span></a></div>`),
      `<article class="cl-entry cl-entry-${e.variant}" id="${p(
        e.id
      )}" data-variant="${
        e.variant
      }"><div class="cl-entry-top">${timeHTML}${e.tags
        .filter((o) => o !== "Action required")
        .map((o) => `<span class="cl-kind-badge">${p(ie[e.kind] || o)}</span>`)
        .join("")}${
        e.impact === "action"
          ? '<span class="cl-action-badge">Action required</span>'
          : ""
      }${c
        .map((o) => `<span class="cl-entry-meta">${p(o)}</span>`)
        .join("")}</div><div class="cl-entry-main"><h3>${p(e.title)}</h3>${
        e.bodyHTML
          ? '<div class="cl-import-body">' + e.bodyHTML + "</div>"
          : '<p class="cl-entry-summary">' + p(e.summary) + "</p>"
      }${d}</div>${m}</article>`
    );
  }
  function Re() {
    T("[data-stream]").forEach((a) =>
      a.setAttribute("aria-pressed", String(a.dataset.stream === t.stream))
    ),
      (r("#category").value = t.category),
      (r("#change").value = t.change),
      (r("#action-only").checked = t.action),
      (r("#type-control").hidden = t.stream === "platform"),
      (r("#action-control").hidden = t.stream === "platform"),
      T("#category option").forEach((a) => {
        a.hidden =
          !!a.value &&
          (t.stream === "platform"
            ? !["api", "dashboard"].includes(a.value)
            : t.stream === "models"
            ? ["api", "dashboard"].includes(a.value)
            : !1);
      });
    const e = r("#active-endpoints"),
      a = clUrlFilterLabel();
    (e.hidden = !a),
      (e.innerHTML = a
        ? `<button type="button" class="cl-url-filter" data-clear-url-filters aria-label="Remove filter from link: ${p(
            a
          )}">From link: ${p(a)} <span aria-hidden="true">\xD7</span></button>`
        : "");
  }
  // Filters that came with the page URL and have no pill of their own.
  function clUrlFilterLabel() {
    const release = clCategory === "new release";
    return [
      t.stream === "models"
        ? "Models"
        : t.stream === "platform"
        ? ie.platform
        : "",
      t.category && !release ? clCategoryLabel(t.category) : "",
      t.change && !release ? ie[t.change] || t.change : "",
      t.action && clCategory !== "action required" ? "Action required" : "",
      ...t.endpoints,
    ]
      .filter(Boolean)
      .join(" \xB7 ");
  }
  // keepPill: keep the New release type, it shows in its own pill.
  function clClearUrlFilters(keepPill = !1) {
    (t.stream = ""), (t.action = !1), (t.endpoints = []);
    (keepPill && clCategory === "new release") ||
      ((t.category = ""), (t.change = ""));
  }
  // A filter in the page URL selects its pill; the pill then owns it.
  let clCategory =
    Object.keys(clChangeForPill).find((k) => clChangeForPill[k] === t.change) ||
    (t.stream === "platform"
      ? "platform"
      : t.action
      ? "action required"
      : "all");
  clCategory === "platform" && (t.stream = "");
  clCategory === "action required" && (t.action = !1);
  ["all", "new release"].includes(clCategory) || (t.change = "");
  document.querySelectorAll("[data-cl-filter]").forEach((n) => {
    const k = clChangeForPill[n.dataset.clFilter];
    k && (n.textContent = ie[k]);
  });
  const clUrlFilterSlot = r("#active-endpoints");
  clUrlFilterSlot && r(".cl-preview-categories")?.append(clUrlFilterSlot);
  const releaseTrigger = document.querySelector(
    '[data-cl-filter="new release"]'
  );
  const releaseGroup = document.createElement("div");
  releaseGroup.className = "cl-release-filter";
  releaseTrigger.before(releaseGroup);
  releaseGroup.append(releaseTrigger);
  releaseTrigger.removeAttribute("data-cl-filter");
  releaseTrigger.setAttribute("data-cl-release-trigger", "");
  releaseTrigger.setAttribute("aria-expanded", "false");
  releaseTrigger.setAttribute("aria-controls", "cl-release-types");
  const releaseMenu = document.createElement("div");
  releaseMenu.id = "cl-release-types";
  releaseMenu.className = "cl-release-types";
  releaseMenu.hidden = true;
  releaseMenu.setAttribute("role", "group");
  releaseMenu.setAttribute("aria-label", "New release type");
  releaseMenu.innerHTML = ["All", "Image", "Video", "3D", "Audio"]
    .map(
      (label) =>
        '<button type="button" class="cl-release-type" data-release-type="' +
        label.toLowerCase() +
        '" aria-pressed="false">' +
        label +
        "</button>"
    )
    .join("");
  releaseGroup.append(releaseMenu);
  let releaseWidthMotion = null,
    releaseLabelReady = false;
  function closeReleaseMenu() {
    releaseMenu.hidden = true;
    releaseTrigger.setAttribute("aria-expanded", "false");
    syncReleaseFilter();
  }
  function syncReleaseFilter() {
    const selected = clCategory === "new release" ? t.category : "";
    releaseTrigger.setAttribute(
      "aria-pressed",
      String(clCategory === "new release")
    );
    releaseTrigger.classList.toggle(
      "cl-preview-category-active",
      clCategory === "new release"
    );
    releaseTrigger.style.backgroundColor =
      clCategory === "new release" ? "#000" : "#e5ece7";
    releaseTrigger.style.color = clCategory === "new release" ? "#fff" : "#000";
    const label = {
      image: "Image",
      video: "Video",
      "3d": "3D",
      audio: "Audio",
    }[selected];
    const markup =
      "<span>" +
      ie.launch.toUpperCase() +
      (label ? " / " + label : "") +
      '</span><span class="cl-release-plus" aria-hidden="true">+</span>';
    if (releaseTrigger.innerHTML !== markup) {
      const from = releaseTrigger.getBoundingClientRect().width;
      releaseWidthMotion?.cancel();
      releaseTrigger.innerHTML = markup;
      const to = releaseTrigger.getBoundingClientRect().width;
      if (
        releaseLabelReady &&
        Math.abs(from - to) > 0.5 &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        const motion = releaseTrigger.animate(
          [{ width: from + "px" }, { width: to + "px" }],
          { duration: 300, easing: "cubic-bezier(.22,1,.36,1)" }
        );
        releaseWidthMotion = motion;
        motion.finished.then(
          () => {
            if (releaseWidthMotion === motion) releaseWidthMotion = null;
          },
          () => {}
        );
      }
    }
    releaseLabelReady = true;
    releaseMenu
      .querySelectorAll("button")
      .forEach((button) =>
        button.setAttribute(
          "aria-pressed",
          String(
            clCategory === "new release" &&
              button.dataset.releaseType === (selected || "all")
          )
        )
      );
    document.querySelectorAll("[data-cl-filter]").forEach((button) => {
      const active = button.dataset.clFilter === clCategory;
      button.setAttribute("aria-pressed", String(active));
      button.classList.toggle("cl-preview-category-active", active);
      button.style.backgroundColor = active ? "#000" : "#e5ece7";
      button.style.color = active ? "#fff" : "#000";
    });
  }
  releaseMenu.addEventListener("click", (event) => {
    const option = event.target.closest("[data-release-type]");
    if (!option) return;
    const x = scrollX,
      y = scrollY;
    clClearUrlFilters();
    t.category =
      option.dataset.releaseType === "all" ? "" : option.dataset.releaseType;
    t.change = "launch";
    clCategory = "new release";
    document.dispatchEvent(
      new CustomEvent("cl-release-type-change", {
        detail: { type: t.category },
      })
    );
    closeReleaseMenu();
    $();
    scrollTo({ left: x, top: y, behavior: "instant" });
    releaseTrigger.focus({ preventScroll: true });
  });
  releaseGroup.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeReleaseMenu();
      releaseTrigger.focus({ preventScroll: true });
      event.preventDefault();
    } else if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
      event.preventDefault();
      releaseMenu.hidden = false;
      releaseTrigger.setAttribute("aria-expanded", "true");
      syncReleaseFilter();
      const options = [...releaseMenu.querySelectorAll("button")];
      const index = options.indexOf(document.activeElement);
      const next =
        event.key === "Home"
          ? 0
          : event.key === "End"
          ? options.length - 1
          : (index + (event.key === "ArrowUp" ? -1 : 1) + options.length) %
            options.length;
      options[next].focus({ preventScroll: true });
    }
  });
  document.addEventListener("click", (event) => {
    if (!releaseGroup.contains(event.target)) closeReleaseMenu();
  });
  releaseGroup.addEventListener("focusout", (event) => {
    if (!releaseGroup.contains(event.relatedTarget)) closeReleaseMenu();
  });
  releaseTrigger.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopImmediatePropagation();
    releaseMenu.hidden = !releaseMenu.hidden;
    releaseTrigger.setAttribute("aria-expanded", String(!releaseMenu.hidden));
    syncReleaseFilter();
  });
  document.querySelectorAll("[data-cl-filter]").forEach((link) =>
    link.addEventListener(
      "click",
      (event) => {
        event.preventDefault();
        event.stopImmediatePropagation();
        const x = scrollX,
          y = scrollY;
        clClearUrlFilters();
        clCategory = link.dataset.clFilter;
        closeReleaseMenu();
        syncReleaseFilter();
        $();
        scrollTo({ left: x, top: y, behavior: "instant" });
      },
      true
    )
  );
  syncReleaseFilter();

  function clMergeSourceHistory(data) {
    const source = document.getElementById("cl-source-history");
    if (!source) {
      data.entries.push(
        ...(window.clCreateDeprecationEntries?.(data.schedule) || [])
      );
      return;
    }
    const snapshot = JSON.parse(source.textContent);
    const knownIds = new Set(data.entries.map((entry) => entry.id));
    const existingById = new Map(
      data.entries.map((entry) => [entry.id, entry])
    );
    const titleKey = (entry) =>
      entry.date.slice(0, 10) + "|" + entry.title.trim().toLowerCase();
    const knownPlatform = new Set(
      data.entries.filter((entry) => entry.stream !== "models").map(titleKey)
    );
    let added = 0;
    for (const entry of snapshot.entries) {
      const id = entry.id.replace(/[^a-zA-Z0-9_-]/g, "-");
      if (knownIds.has(id)) {
        const existing = existingById.get(id);
        if (entry.kind === "launch" && !existing.categories.length)
          existing.categories = entry.categories;
        if (/…$/.test(existing.summary) && !/…$/.test(entry.summary)) {
          existing.summary = entry.summary;
          existing.bodyHTML = "";
        }
        continue;
      }
      if (entry.stream === "platform" && knownPlatform.has(titleKey(entry)))
        continue;
      const kind = entry.kind === "updated" ? "api" : entry.kind;
      data.entries.push({
        ...entry,
        id,
        sourceId: entry.id,
        kind,
        variant: kind,
        url: entry.url?.startsWith("/")
          ? "" + entry.url
          : entry.url,
        tags: entry.stream === "platform" ? entry.tags : [ie[entry.kind]],
        sourceTags: entry.tags,
        endpoints: entry.endpoints || [],
      });
      knownIds.add(id);
      added++;
    }
    data.entries.sort((a, b) => b.date.localeCompare(a.date));
    document.documentElement.dataset.clHistoryImport = JSON.stringify({
      captured: snapshot.capture.date,
      sourceEntries: snapshot.entries.length,
      added,
    });
  }
  const clImportClasses = {
    P: "cl-import-paragraph",
    UL: "cl-import-list",
    OL: "cl-import-list",
    LI: "cl-import-list-item",
    A: "cl-import-link",
    CODE: "cl-import-code",
    PRE: "cl-import-pre",
    IMG: "cl-import-image",
    BLOCKQUOTE: "cl-import-quote",
    H1: "cl-import-subheading",
    H2: "cl-import-subheading",
    H3: "cl-import-subheading",
    H4: "cl-import-subheading",
    H5: "cl-import-subheading",
    H6: "cl-import-subheading",
    TABLE: "cl-import-table",
    STRONG: "cl-mono-emphasis",
  };
  function clStyleImportBody(body) {
    body?.querySelectorAll("*").forEach((el) => {
      const c = clImportClasses[el.tagName];
      c && !(el.tagName === "CODE" && el.closest("pre")) && el.classList.add(c);
    });
    return body;
  }
  function clMatch(d, c = clCategory) {
    if (c === "all") return true;
    if (c === "new release") return d.kind === "launch";
    if (c === "updates") return d.kind === "updated";
    if (c === "platform") return d.kind === "platform";
    if (c === "removals") return d.kind === "removed";
    if (c === "deprecations") return d.kind === "deprecated";
    if (c === "action required") return d.impact === "action";
    return (d.tags || []).some((t) => t.toLowerCase() === c);
  }
  function $() {
    Re(), De();
    const e =
        clCategory !== "all" ||
        t.change ||
        t.action ||
        t.endpoints.length ||
        t.query.trim() ||
        Ae,
      a = I.entries.filter(
        (d) =>
          clMatch(d) &&
          (!k || !["deprecated", "removed"].includes(d.kind)) &&
          (d.kind !== "deprecated" || e) &&
          (!t.stream || d.stream === t.stream) &&
          (!t.category || d.categories.includes(t.category)) &&
          (!t.change || d.kind === t.change) &&
          (!t.action || d.impact === "action") &&
          (!t.endpoints.length ||
            d.endpoints.some((m) => t.endpoints.includes(m.id))) &&
          K(
            [
              d.title,
              d.summary,
              ...d.tags,
              ...d.endpoints.map((m) => m.moveToTitle || ""),
            ],
            d.endpoints.flatMap((m) => [m.id, m.moveTo || ""]),
            t.query
          )
      ),
      c = new Map();
    a.forEach((d) => {
      const m = d.date.slice(0, 10);
      c.has(m) || c.set(m, []), c.get(m).push(d);
    }),
      (r("#feed").innerHTML =
        (k
          ? '<div class="cl-source-warning" role="alert">Some updates could not be loaded. Try again in a few minutes.</div>'
          : "") +
        (a.length
          ? [...c]
              .map(
                ([d, m]) =>
                  `<section class="cl-day-group" aria-labelledby="day-${d}"><h2 class="cl-day-heading" id="day-${d}"><time datetime="${d}">${Se(
                    d
                  )}</time><span>${Ce(
                    d
                  )}</span></h2><div class="cl-day-entries">${m
                    .map(me)
                    .join("")}</div></section>`
              )
              .join("")
          : k
          ? ""
          : `<div class="cl-empty-state"><h2>${
              t.query.trim()
                ? `No updates match \u201C${p(t.query.trim())}\u201D`
                : "Nothing in this view yet."
            }</h2><p>${
              t.query.trim()
                ? "Search covers all changelog updates."
                : "When something matches, it shows up here and in your feed."
            }</p>${
              t.query.trim()
                ? '<button type="button" class="cl-button cl-button-sage" data-clear-search>Clear search</button>'
                : ""
            }</div>`)),
      (r("#feed-status").textContent = `${a.length} updates shown`),
      document
        .querySelectorAll(
          '.cl-endpoint-actions .cl-text-link:not([href$="/api"])'
        )
        .forEach((a) => {
          if (a.textContent.includes("Playground"))
            a.textContent = a.href.split("/models/")[1] + " ↗";
        });
    const dateNav = document.querySelector(".cl-preview-date-index");
    if (dateNav) {
      const previousRows = new Map(
        [
          ...dateNav.querySelectorAll(
            ".cl-date-preview, .cl-date-year > summary"
          ),
        ].map((node) => [node, node.getBoundingClientRect().top])
      );
      const rowAnimations =
        dateNav.clFilterRowAnimations ||
        (dateNav.clFilterRowAnimations = new Map());
      rowAnimations.forEach((animation) => animation.cancel());
      rowAnimations.clear();
      dateNav.classList.add("cl-filter-updating");
      const previousGroups = [...dateNav.querySelectorAll("details")];
      const expanded = new Set(
        previousGroups.filter((n) => n.open).map((n) => n.dataset.navGroup)
      );
      const userClosed = new Set(
        previousGroups
          .filter((n) => n.hasAttribute("data-cl-user-closed"))
          .map((n) => n.dataset.navGroup)
      );
      const months = new Map();
      const fmt = (day, options) =>
        new Intl.DateTimeFormat("en-US", {
          ...options,
          timeZone: "UTC",
        }).format(new Date(day + "T12:00:00Z"));
      for (const time of document.querySelectorAll(
        "#feed .cl-day-heading time"
      )) {
        const day = time.getAttribute("datetime");
        const month = day.slice(0, 7);
        if (!months.has(month)) months.set(month, []);
        const titles = [
          ...time.closest(".cl-day-group").querySelectorAll(".cl-entry h3"),
        ]
          .map(
            (n) =>
              '<div class="cl-date-summary-item"><span>' +
              p(n.textContent) +
              "</span></div>"
          )
          .join("");
        months
          .get(month)
          .push(
            '<div class="cl-date-preview"><a class="cl-preview-date-link" href="#day-' +
              day +
              '">' +
              fmt(day, { month: "short", day: "numeric" }) +
              '</a><div class="cl-date-summary">' +
              titles +
              "</div></div>"
          );
      }
      const latestMonth = months.keys().next().value;
      const hasVisibleOpenMonth = [...months.keys()].some((month) =>
        expanded.has(month)
      );
      let track = dateNav.querySelector(".cl-date-index-track");
      if (!track) {
        dateNav.innerHTML =
          '<div class="cl-date-index-scroll" aria-label="Changelog dates"><div class="cl-date-index-track"></div></div>';
        track = dateNav.querySelector(".cl-date-index-track");
      }
      function reconcile(parent, wanted) {
        let cursor = parent.firstElementChild;
        for (const node of wanted) {
          if (node === cursor) cursor = cursor.nextElementSibling;
          else parent.insertBefore(node, cursor);
        }
        const keep = new Set(wanted);
        [...parent.children].forEach((node) => {
          if (!keep.has(node)) node.remove();
        });
      }
      const existingMonths = new Map(
        [...track.children].map((group) => [group.dataset.navGroup, group])
      );
      const wantedMonths = [...months].map(([month, links]) => {
        let group = existingMonths.get(month);
        if (!group) {
          group = document.createElement("details");
          group.className = "cl-date-year";
          group.dataset.navGroup = month;
          group.open =
            expanded.has(month) ||
            (!hasVisibleOpenMonth &&
              month === latestMonth &&
              !userClosed.has(month));
          group.toggleAttribute("data-cl-user-closed", userClosed.has(month));
          group.innerHTML =
            '<summary class="cl-preview-date-link cl-date-year-toggle">' +
            fmt(month + "-01", { month: "long", year: "numeric" }) +
            '</summary><div class="cl-date-year-dates"></div>';
        }
        const days = group.querySelector(".cl-date-year-dates");
        const existingDays = new Map(
          [...days.children].map((day) => [
            day.querySelector("a").getAttribute("href"),
            day,
          ])
        );
        const template = document.createElement("template");
        template.innerHTML = links.join("");
        const wantedDays = [...template.content.children].map((day) => {
          const existing = existingDays.get(
            day.querySelector("a").getAttribute("href")
          );
          if (!existing) return day;
          const summary = existing.querySelector(".cl-date-summary");
          const nextSummary = day.querySelector(".cl-date-summary");
          if (summary.textContent !== nextSummary.textContent) {
            const titles = new Map();
            [...summary.children].forEach((item) => {
              const key = item.textContent;
              if (!titles.has(key)) titles.set(key, []);
              titles.get(key).push(item);
            });
            const items = [...nextSummary.children].map(
              (item) => titles.get(item.textContent)?.shift() || item
            );
            reconcile(summary, items);
          }
          return existing;
        });
        reconcile(days, wantedDays);
        return group;
      });
      reconcile(track, wantedMonths);
      dateNav.dispatchEvent(new Event("cl-filter-render"));
      dateNav.dispatchEvent(new Event("cl-active-date"));
      // Finish layout before painting; existing labels stay visible throughout.
      const nextRows = [
        ...dateNav.querySelectorAll(
          ".cl-date-preview, .cl-date-year > summary"
        ),
      ];
      const nextPositions = new Map(
        nextRows.map((node) => [node, node.getBoundingClientRect().top])
      );
      dateNav.classList.remove("cl-filter-updating");
      if (
        previousRows.size &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        nextRows.forEach((node) => {
          if (!node.getClientRects().length) return;
          const previous = previousRows.get(node);
          const delta =
            previous === undefined ? 0 : previous - nextPositions.get(node);
          if (previous !== undefined && Math.abs(delta) < 0.5) return;
          const frames =
            previous === undefined
              ? [
                  { opacity: 0, transform: "translateY(-4px)" },
                  { opacity: 1, transform: "translateY(0)" },
                ]
              : [
                  { transform: "translateY(" + delta + "px)" },
                  { transform: "translateY(0)" },
                ];
          const animation = node.animate(frames, {
            duration: 280,
            easing: "cubic-bezier(.22,1,.36,1)",
          });
          rowAnimations.set(node, animation);
          animation.finished.then(
            () => {
              if (rowAnimations.get(node) === animation)
                rowAnimations.delete(node);
            },
            () => {}
          );
        });
      }
    }
    Z(), de.render();
  }
  function ue() {
    return I.schedule.filter(
      (e) =>
        t.stream !== "platform" &&
        (!t.category || e.category === t.category) &&
        (!t.endpoints.length || t.endpoints.includes(e.endpoint))
    );
  }
  function pe(e) {
    return Math.round((Date.parse(e) - Date.parse(I.asOf)) / 864e5);
  }
  function Z() {
    const e = ue(),
      a = e
        .filter((o) => !o.removed)
        .sort((o, f) => o.date.localeCompare(f.date));
    T(".cl-removal-count").forEach((o) => {
      (o.hidden = k), (o.textContent = a.length);
    });
    const c = a[0];
    (r(".cl-next-removal").textContent =
      !k && c ? `Next: ${c.title}, in ${Math.max(0, pe(c.date))} days` : ""),
      T(".cl-panel-tabs button").forEach((o) => {
        o.setAttribute(
          "aria-selected",
          String(o.dataset.schedule === t.schedule)
        ),
          (o.tabIndex = o.dataset.schedule === t.schedule ? 0 : -1);
      }),
      r("#schedule-results").setAttribute(
        "aria-labelledby",
        `tab-${t.schedule}`
      ),
      (r(".cl-removed-search").hidden = t.schedule !== "removed" || k),
      (r("#copy-schedule").hidden =
        t.schedule !== "upcoming" || !a.length || k);
    const d =
        t.schedule === "upcoming"
          ? a
          : e
              .filter((o) => o.removed)
              .sort((o, f) => f.date.localeCompare(o.date)),
      m = d.filter(
        (o) =>
          t.schedule === "upcoming" ||
          K([o.title], [o.endpoint], t.removedQuery)
      );
    r("#schedule-results").innerHTML = k
      ? '<p class="cl-schedule-empty">Removals could not be loaded. Try again in a few minutes.</p>'
      : m.length
      ? m
          .map((o) => {
            const f = pe(o.date);
            return `<section class="cl-schedule-item"><div class="cl-schedule-date"><time datetime="${
              o.date
            }">${re(o.date)}</time>${
              o.removed
                ? ""
                : `<span class="cl-days-pill cl-${
                    f <= 7 ? "soon" : f <= 30 ? "later" : ""
                  }">${
                    f <= 0 ? "today" : f === 1 ? "1 day" : f + " days"
                  }</span>`
            }</div><h3>${p(o.title)}${
              o.endpointCount > 1
                ? ` <span class="cl-model-meta">${o.endpointCount} endpoints</span>`
                : ""
            }</h3>${o.removed ? `<code>${p(o.endpoint)}</code>` : ""}${
              o.endpoints?.length &&
              (o.title === "Wan" ||
                new Set(o.endpoints.map((v) => v.moveTo)).size > 1)
                ? o.endpoints
                    .map(
                      (v) =>
                        `<div class="cl-model-schedule-endpoint"><code title="${p(
                          v.id
                        )}" aria-label="${p(v.id)}">${p(
                          ".../" +
                            v.id
                              .split("/")
                              .slice(
                                /\/(?:lora|distill|turbo|fast-wan|move|replace)$/.test(
                                  v.id
                                )
                                  ? -2
                                  : -1
                              )
                              .join("/")
                        )}</code>${le(v, "deprecated")}</div>`
                    )
                    .join("")
                : le(o, o.removed ? "removed" : "deprecated")
            }</section>`;
          })
          .join("")
      : `<p class="cl-schedule-empty">${
          t.schedule === "upcoming"
            ? "Nothing is scheduled to deprecate."
            : d.length
            ? "No matching removed endpoints."
            : "Nothing has been removed yet."
        }</p>`;
  }
  function Pe() {
    const e = new URL(Ue()).searchParams,
      a = e.get("category") || "",
      c = (e.get("endpoint") || "").split(",").filter(Boolean);
    return (
      [
        ie[e.get("change")] || "",
        a ? clCategoryLabel(a) : "",
        e.get("type") === "models"
          ? "Models"
          : e.get("type") === "platform"
          ? ie.platform
          : "",
        e.has("impact") ? "Action required" : "",
        c.length > 1 ? c.length + " endpoints" : c[0] || "",
      ]
        .filter(Boolean)
        .join(" \xB7 ") || "Everything"
    );
  }
  function Ue(digest = "") {
    const e = G(),
      c = [...new Set([...t.endpoints, clSearchEndpoint()].filter(Boolean))];
    return (
      c.length && e.set("endpoint", c.join(",")),
      digest && e.set("digest", digest),
      "/changelog/rss.xml" +
        (e.size
          ? "?" + String(e).replace(/%2F/gi, "/").replace(/%2C/gi, ",")
          : "")
    );
  }
  function clQueryId(d) {
    try {
      return new URL(d).pathname
        .replace(/^\/(?:models\/)?/, "")
        .replace(/\/(?:requests|status|result)\/.*$/, "");
    } catch {
      return d;
    }
  }
  function clSearchEndpoint() {
    const d = clQueryId(t.query.trim().toLowerCase());
    return d &&
      I.entries.some((m) => m.endpoints.some((o) => o.id.toLowerCase() === d))
      ? d
      : "";
  }
  function he() {
    const e = r("input[name=cadence]:checked").value,
      a = Ue(e === "now" ? "" : e);
    (r("#subscribe-scope").textContent =
      Pe() +
      " \xB7 " +
      {
        now: "each change within about 20–30 minutes",
        daily: "daily, around 00:30 UTC",
        weekly: "weekly, Mondays around 00:30 UTC",
      }[e]),
      (r("#subscribe-search-note").hidden =
        !t.query.trim() || !!clSearchEndpoint()),
      (r("#subscription-command").textContent = "/feed subscribe " + a),
      (r("#subscription-url").textContent = a),
      T("#subscribe-dialog [data-copy-from]").forEach(
        (c) => (c.textContent = "Copy")
      );
  }
  function fe(e, a) {
    (Q = a), e.showModal(), document.body.classList.add("cl-modal-open");
  }
  function ge(e) {
    const a = r("#toast");
    clearTimeout(ce),
      (a.textContent = e),
      (a.hidden = !1),
      (ce = setTimeout(() => (a.hidden = !0), 2600));
  }
  async function X(e, a) {
    try {
      await navigator.clipboard.writeText(e);
      const c = a.textContent;
      (a.textContent = "Copied"),
        setTimeout(() => (a.textContent = c), 1800),
        ge("Copied to clipboard");
    } catch {
      ge("Copy unavailable. Select and copy the text manually.");
    }
  }
  (r("#feed-search").value = t.query),
    r("#feed-search").addEventListener("input", (e) => {
      (t.query = e.target.value), $();
    }),
    T("[data-stream]").forEach((e) =>
      e.addEventListener("click", () => {
        (t.stream = e.dataset.stream),
          (t.category = ""),
          t.stream === "platform" && ((t.change = ""), (t.action = !1)),
          $();
      })
    ),
    r("#category").addEventListener("change", (e) => {
      (t.category = e.target.value), $();
    }),
    r("#change").addEventListener("change", (e) => {
      (t.change = e.target.value), $();
    }),
    r("#action-only").addEventListener("change", (e) => {
      (t.action = e.target.checked), $();
    }),
    r("#removed-query").addEventListener("input", (e) => {
      (t.removedQuery = e.target.value), Z();
    }),
    document.addEventListener("click", (e) => {
      e.target.closest("[data-clear-search]") &&
        ((t.query = ""),
        (r("#feed-search").value = ""),
        $(),
        r("#feed-search").focus()),
        e.target.closest("[data-clear-url-filters]") &&
          (clClearUrlFilters(!0), $());
    }),
    T("[data-schedule]").forEach((e) =>
      e.addEventListener("click", () => {
        (t.schedule = e.dataset.schedule), Z();
      })
    ),
    r(".cl-panel-tabs").addEventListener("keydown", (e) => {
      ["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key) &&
        (e.preventDefault(),
        (t.schedule =
          e.key === "Home"
            ? "upcoming"
            : e.key === "End" || t.schedule === "upcoming"
            ? "removed"
            : "upcoming"),
        Z(),
        r(`#tab-${t.schedule}`).focus());
    }),
    T("[data-subscribe]").forEach((e) =>
      e.addEventListener("click", (event) => {
        event.preventDefault();
        if (e.dataset.subscribe === "rss") {
          window.open(Ue(), "_blank", "noopener,noreferrer");
          return;
        }
        he(), fe(j, e);
      })
    ),
    T("input[name=cadence]").forEach((e) => e.addEventListener("change", he)),
    T("[data-close]").forEach((e) =>
      e.addEventListener("click", () => j.close())
    ),
    T("[data-copy-from]").forEach((e) =>
      e.addEventListener("click", () =>
        X(r("#" + e.dataset.copyFrom).textContent, e)
      )
    ),
    r("#copy-view")?.addEventListener("click", (e) =>
      X(location.href, e.currentTarget)
    ),
    r("#copy-schedule").addEventListener("click", (e) => {
      const a = [
        "Model	Removal date	Endpoint	Replacement",
        ...ue()
          .filter((c) => !c.removed)
          .flatMap((c) =>
            (c.endpoints?.length ? c.endpoints : [c]).map((v) =>
              [
                c.title,
                c.date,
                v.id || v.endpoint || "Not listed in source",
                v.moveTo || "No direct replacement yet",
              ].join("	")
            )
          ),
      ].join(`
`);
      X(a, e.currentTarget);
    }),
    r(".cl-removal-trigger").addEventListener("click", (e) => {
      r("#drawer-slot").append(se), fe(C, e.currentTarget);
    }),
    r(".cl-drawer-close").addEventListener("click", () => C.close()),
    [j, C].forEach((e) => {
      e.addEventListener("click", (a) => {
        if (a.target !== e) return;
        const c = e.getBoundingClientRect();
        (a.clientX < c.left ||
          a.clientX > c.right ||
          a.clientY < c.top ||
          a.clientY > c.bottom) &&
          e.close();
      }),
        e.addEventListener("close", () => {
          e === C && qe.append(se),
            document.body.classList.remove("cl-modal-open"),
            Q?.isConnected && Q.focus();
        });
    }),
    matchMedia("(min-width:992px)").addEventListener("change", (e) => {
      e.matches && C.open && C.close();
    }),
    document.addEventListener("keydown", (e) => {
      e.key === "/" &&
        !e.metaKey &&
        !e.ctrlKey &&
        !["INPUT", "TEXTAREA", "SELECT"].includes(
          document.activeElement?.tagName
        ) &&
        !document.activeElement?.isContentEditable &&
        !j.open &&
        !C.open &&
        !document.querySelector(".fm-menu.is-open") &&
        (e.preventDefault(), r("#feed-search").focus());
    });
  try {
    (I = {
      asOf: new Intl.DateTimeFormat("en-CA", {
        timeZone: "America/Los_Angeles",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }).format(new Date()),
      entries: [...document.querySelectorAll("#feed [data-cl-import]")]
        .filter(
          (n) =>
            n.dataset.clStream !== "models" ||
            !window.clNovemberAudit?.excludedIds.includes(n.id)
        )
        .map((n) => {
          const tags = [
              ...n.querySelectorAll(
                ".cl-entry-top>span:not(.cl-entry-meta):not(.w-condition-invisible)"
              ),
            ]
              .map((x) => x.textContent.replace(/^! */, "").trim())
              .map((t) => (/action required/i.test(t) ? "Action required" : t)),
            body = clStyleImportBody(n.querySelector(".cl-import-body"));
          return {
            id: n.id,
            date: n.dataset.clTimestamp || n.dataset.clDate + "T00:00:00Z",
            title: n.dataset.clTitle,
            url: n.dataset.clUrl,
            tags,
            categories: JSON.parse(n.dataset.clTags || "[]").map((t) =>
              t.toLowerCase()
            ),
            summary: (body?.textContent || "").replace(/\s+/g, " ").trim(),
            bodyHTML: body?.innerHTML || "",
            kind:
              n.dataset.clKind ||
              (tags.includes("New release") || tags.includes("New Releases")
                ? "launch"
                : tags.includes("Removals")
                ? "removed"
                : tags.includes("API")
                ? "api"
                : "platform"),
            stream: n.dataset.clStream || "platform",
            variant: n.dataset.clKind || "platform",
            retiresOn: n.dataset.clRetiresOn || void 0,
            impact: tags.includes("Action required") ? "action" : "info",
            endpoints:
              window.clNovemberAudit?.endpointOverrides[n.id] ||
              JSON.parse(n.dataset.clEndpoints || "[]"),
          };
        })
        .sort((a, b) => b.date.localeCompare(a.date)),
      schedule:
        window.clVerifiedRemovalSchedule ||
        [...document.querySelectorAll("[data-cl-schedule]")].map((n) =>
          JSON.parse(n.dataset.clSchedule)
        ),
    }),
      clMergeSourceHistory(I),
      document.querySelectorAll("[data-cl-filter]").forEach((n) => {
        if (!I.entries.some((d) => clMatch(d, n.dataset.clFilter))) n.remove();
      }),
      $(),
      location.hash &&
        document
          .getElementById(decodeURIComponent(location.hash.slice(1)))
          ?.scrollIntoView();
  } catch (e) {
    (r("#feed").innerHTML =
      '<div class="cl-empty-state"><h2>Some updates could not be loaded.</h2><p>Try again in a few minutes.</p></div>'),
      (r("#schedule-results").textContent =
        "Removals could not be loaded. Try again in a few minutes."),
      T(".cl-removal-count").forEach((a) => (a.hidden = !0)),
      console.error(e);
  }
})();
