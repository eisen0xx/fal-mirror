(function () {
  var KEY = "phc_BkrygUwvQjwRHnwDjFQtoY77ts2fse3HVTHQUJk5BNO";
  if (!KEY) return;
  // Guard against double execution if the tag is included twice on one page
  // (a common Webflow slip: site-wide + per-page). Stops the click/pageview
  // listeners below from registering twice and double-counting events.
  if (window.__falMarketingAnalytics) return;
  window.__falMarketingAnalytics = true;
  var HOST = "https://eisencode.tech/relay-eisencode";

  !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagPayload isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug getPageViewId captureTraceFeedback captureTraceMetric".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);

  posthog.init(KEY, {
    api_host: HOST,
    ui_host: "https://us.posthog.com",
    person_profiles: "identified_only",
    // PostHog's modern config bundle — matches the existing serverless Webflow
    // site. Enables SPA-aware pageviews, pageleave, autocapture, dead clicks,
    // and web vitals (the richer granularity we want on marketing pages).
    defaults: "2025-05-24",
    // Deliberate deviation from serverless: never record sessions on marketing
    // pages. There is no consent gate here yet and it would be high volume; the
    // app gates replay the same way (disabled by default).
    disable_session_recording: true,
    // The app reads consent from this cookie at init. Without a stored grant
    // it starts cookieless, and its own opt-in then resets the visitor, so a
    // Webflow → app navigation lands in a new session with a new distinct id.
    opt_out_capturing_persistence_type: "cookie",
    // Same cross-session cookie_id the app registers (its first anonymous
    // distinct id), so Webflow pageviews join the cookie-grain spine. Runs
    // before the initial pageview. The app keeps this value through its
    // consent-gated init; see preInitAnonymousId in app/_setup.tsx.
    loaded: function (ph) {
      var id = ph.get_distinct_id();
      if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) {
        ph.register_once({ cookie_id: id });
      }
      // After cookie_id: opting in can capture the initial pageview at once.
      syncPerformanceConsent(ph);
    }
  });

  // Attribution: set gclid as a person property (what the server-side Google
  // Ads conversion reads) and persist it across the multi-page session. A fresh
  // URL gclid always wins; otherwise reuse a stored one only while it is inside
  // Google's 90-day attribution window (matches the app's captureGclid TTL, so
  // we never re-attribute to a stale click). Persistence is best-effort and
  // isolated so a localStorage failure can't drop attribution for this pageview.
  var GCLID_TTL_MS = 90 * 24 * 60 * 60 * 1000;
  var gclid = new URLSearchParams(location.search).get("gclid");
  if (gclid) {
    try {
      localStorage.setItem(
        "fal_gclid",
        JSON.stringify({ value: gclid, ts: Date.now() })
      );
    } catch (e) {}
  } else {
    try {
      var raw = localStorage.getItem("fal_gclid");
      if (raw) {
        var saved = JSON.parse(raw);
        if (saved && saved.value && Date.now() - saved.ts < GCLID_TTL_MS) {
          gclid = saved.value;
        } else {
          localStorage.removeItem("fal_gclid");
        }
      }
    } catch (e) {}
  }
  if (gclid) posthog.setPersonProperties({ gclid: gclid });

  // Signup attribution cookies. Signups read fal_attribution (first/last touch)
  // and fal_gclid server-side, and the app only writes them from its own JS, so
  // a visitor who lands on a Webflow page needs them written here. Mirrors
  // captureGclid (~/lib/gclid.ts) and writeAttributionCookie
  // (~/lib/analytics/attribution.ts); route.test.ts holds the two in lockstep.
  // The app's cookies are host-only on eisencode.tech, so other hosts leave them alone.
  var ATTRIBUTION_COOKIE = "fal_attribution";
  var GCLID_COOKIE = "fal_gclid";
  var ATTRIBUTION_MAX_AGE_SECONDS = 90 * 24 * 60 * 60;
  var ATTRIBUTION_FIELDS = [
    "initial_referring_domain",
    "initial_utm_source",
    "initial_utm_medium",
    "initial_utm_campaign",
    "initial_utm_content",
    "initial_utm_term",
    "session_referring_domain",
    "last_utm_source",
    "last_utm_medium",
    "last_utm_campaign",
    "last_utm_content",
    "last_utm_term",
    "internal_utm_source",
    "internal_utm_medium",
    "internal_utm_campaign",
    "internal_utm_content",
    "fbc"
  ];

  // "pending" until DataGrail loads (isDataGrailReady), then granted or denied.
  // A denial is acted on; pending is not, as in the app.
  function marketingConsent() {
    var api = window.DG_BANNER_API;
    if (!api || typeof api.categoryEnabled !== "function") return "pending";
    try {
      return api.categoryEnabled("marketing") === true ? "granted" : "denied";
    } catch (e) {
      return "denied";
    }
  }

  function performanceConsent() {
    var api = window.DG_BANNER_API;
    if (!api || typeof api.categoryEnabled !== "function") return "pending";
    try {
      return api.categoryEnabled("performance") === true ? "granted" : "denied";
    } catch (e) {
      return "denied";
    }
  }

  // Mirror DataGrail's performance decision into PostHog's consent cookie,
  // which the app, Sentry and server-side analytics trust before DataGrail
  // initializes. A denial must overwrite an earlier grant; pending is not
  // acted on, as in the app. Sites without DataGrail record nothing.
  // Nothing is sent to the snippet stub: it replays its queue after `loaded`,
  // so a queued grant would overwrite a later denial. Comparing against the
  // SDK's own state lets each poll correct any drift.
  function syncPerformanceConsent(ph) {
    if (!ph.__loaded) return;
    var consent = performanceConsent();
    if (consent === "pending" || consent === ph.get_explicit_consent_status()) return;
    if (consent === "granted") ph.opt_in_capturing({ captureEventName: null });
    else ph.opt_out_capturing();
  }

  function readCookie(name) {
    var target = name + "=";
    var parts = document.cookie.split("; ");
    for (var i = 0; i < parts.length; i++) {
      if (parts[i].indexOf(target) === 0) {
        try {
          return decodeURIComponent(parts[i].slice(target.length));
        } catch (e) {
          return undefined;
        }
      }
    }
    return undefined;
  }

  // Same acceptance as attributionSchema: any wrong-typed field rejects the
  // whole cookie, and unknown fields are dropped.
  function parseAttribution(json) {
    if (!json) return {};
    var parsed;
    try {
      parsed = JSON.parse(json);
    } catch (e) {
      return {};
    }
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    var version = parsed.attribution_cookie_version;
    if (version !== undefined && version !== 2) return {};
    var data = {};
    if (version !== undefined) data.attribution_cookie_version = version;
    for (var i = 0; i < ATTRIBUTION_FIELDS.length; i++) {
      var value = parsed[ATTRIBUTION_FIELDS[i]];
      if (value === undefined) continue;
      if (typeof value !== "string") return {};
      data[ATTRIBUTION_FIELDS[i]] = value;
    }
    return data;
  }

  function readString(value) {
    return typeof value === "string" && value.length > 0 ? value : undefined;
  }

  function extractDomain(url) {
    if (!url) return undefined;
    try {
      return new URL(url).hostname;
    } catch (e) {
      return undefined;
    }
  }

  function externalDomain(domain) {
    if (!domain) return undefined;
    var d = domain.toLowerCase();
    if (
      d === location.hostname.toLowerCase() ||
      d === "eisencode.tech" || /\.eisencode\.ai$/.test(d) ||
      d === "eisencode.dev" || /\.eisencode\.dev$/.test(d) ||
      d === "$direct" ||
      d === "accounts.google.com" ||
      d === "checkout.stripe.com"
    ) return undefined;
    return d;
  }

  function isInternalCampaign(source) {
    return ["landing","model_page","learn"].indexOf(source) !== -1;
  }

  function campaignFrom(data, prefix) {
    return {
      source: data[prefix + "_utm_source"],
      medium: data[prefix + "_utm_medium"],
      campaign: data[prefix + "_utm_campaign"],
      content: data[prefix + "_utm_content"],
      term: prefix === "internal" ? undefined : data[prefix + "_utm_term"]
    };
  }

  function hasCampaignValue(c) {
    return !!(c.source || c.medium || c.campaign || c.content || c.term);
  }

  function previousInternalCampaign(data) {
    if (data.internal_utm_source) return campaignFrom(data, "internal");
    if (isInternalCampaign(data.last_utm_source)) return campaignFrom(data, "last");
    if (isInternalCampaign(data.initial_utm_source)) return campaignFrom(data, "initial");
    return {};
  }

  function firstDefined(a, b) {
    return a !== undefined ? a : b;
  }

  // Mirrors the app's metaClickFrom.
  var META_CLICK_MAX_AGE_MS = 90 * 24 * 60 * 60 * 1000;
  function metaClickFrom(fbclid, existing) {
    var now = Date.now();
    var clickMatch = existing ? /^fb\.1\.(\d+)\.[A-Za-z0-9_-]+$/.exec(existing) : null;
    var clickMs = clickMatch ? Number(clickMatch[1]) : NaN;
    var stored = now - clickMs < META_CLICK_MAX_AGE_MS ? existing : undefined;
    if (!fbclid || !/^[A-Za-z0-9_-]+$/.test(fbclid)) return stored;
    if (stored && stored.slice(-(fbclid.length + 1)) === "." + fbclid) return stored;
    return "fb.1." + now + "." + fbclid;
  }

  function writeGclidCookie(params) {
    var value = params.get("gclid");
    if (!value || readCookie(GCLID_COOKIE) === value) return;
    document.cookie = GCLID_COOKIE + "=" + encodeURIComponent(value) +
      "; path=/; max-age=" + ATTRIBUTION_MAX_AGE_SECONDS + "; sameSite=lax";
  }

  function writeAttribution(params) {
    var current = {
      source: readString(params.get("utm_source")),
      medium: readString(params.get("utm_medium")),
      campaign: readString(params.get("utm_campaign")),
      content: readString(params.get("utm_content")),
      term: readString(params.get("utm_term"))
    };
    // Landing on Webflow, the document referrer is the session's entry
    // referrer, which the app reads from its PostHog session instead.
    var referrerDomain = externalDomain(extractDomain(document.referrer));
    var existingCookie = readCookie(ATTRIBUTION_COOKIE);
    var existing = parseAttribution(existingCookie);

    var internalCampaign = isInternalCampaign(current.source);
    var hasCampaign = !internalCampaign && hasCampaignValue(current);
    var hasInitialCampaign = !isInternalCampaign(existing.initial_utm_source) &&
      hasCampaignValue(campaignFrom(existing, "initial"));
    var first = hasInitialCampaign ? campaignFrom(existing, "initial")
      : hasCampaign ? current : {};
    var last = hasCampaign ? current
      : isInternalCampaign(existing.last_utm_source) ? {}
      : campaignFrom(existing, "last");
    var internal = internalCampaign ? current : previousInternalCampaign(existing);

    var decoded = JSON.stringify({
      attribution_cookie_version: 2,
      initial_referring_domain: firstDefined(
        externalDomain(existing.initial_referring_domain), referrerDomain),
      initial_utm_source: first.source,
      initial_utm_medium: first.medium,
      initial_utm_campaign: first.campaign,
      initial_utm_content: first.content,
      initial_utm_term: first.term,
      session_referring_domain: firstDefined(
        referrerDomain, externalDomain(existing.session_referring_domain)),
      last_utm_source: last.source,
      last_utm_medium: last.medium,
      last_utm_campaign: last.campaign,
      last_utm_content: last.content,
      last_utm_term: last.term,
      internal_utm_source: internal.source,
      internal_utm_medium: internal.medium,
      internal_utm_campaign: internal.campaign,
      internal_utm_content: internal.content,
      fbc: metaClickFrom(readString(params.get("fbclid")), existing.fbc)
    });
    if (existingCookie === decoded) return;

    var secure = location.protocol === "https:" ? "; Secure" : "";
    document.cookie = ATTRIBUTION_COOKIE + "=" + encodeURIComponent(decoded) +
      "; path=/; max-age=" + ATTRIBUTION_MAX_AGE_SECONDS + "; SameSite=Lax" + secure;
  }

  function syncAttributionCookies(consent) {
    if (consent === "granted") {
      var params = new URLSearchParams(location.search);
      writeGclidCookie(params);
      writeAttribution(params);
    } else if (consent === "denied") {
      // Withdrawn attribution must stop reaching the server; mirrors the app's
      // clearAttributionCookie and clearGclid on a resolved denial.
      document.cookie = ATTRIBUTION_COOKIE + "=; path=/; max-age=0; SameSite=Lax";
      document.cookie = GCLID_COOKIE + "=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    }
  }

  // Re-sync only when the consent state changes, like the app's
  // subscribeToDataGrailConsent (~/lib/consent/datagrail.ts).
  var lastConsent;
  function onConsentChange() {
    syncPerformanceConsent(posthog);
    // The app's attribution cookies are host-only on eisencode.tech.
    if (location.hostname !== "eisencode.tech") return;
    var consent = marketingConsent();
    if (consent === lastConsent) return;
    lastConsent = consent;
    syncAttributionCookies(consent);
  }

  onConsentChange();
  // DataGrail loads after this tag and consent can change mid-visit. Listen
  // for the app's consent-change events (DATAGRAIL_CONSENT_CHANGE_EVENTS),
  // and poll as the app does, since late SDK init and some consent updates
  // emit no event.
  ["dg:scriptinjected", "dg:scriptcontrolcomplete", "dg:compliantscriptnotinjected"]
    .forEach(function (type) {
      document.addEventListener(type, onConsentChange);
      window.addEventListener(type, onConsentChange);
    });
  window.addEventListener("storage", onConsentChange);
  window.setInterval(onConsentChange, 1000);

  // Conversion: lead form submit. The form needs id="contact-form", or keep
  // Webflow's default id for a form named "Contact Us". Hidden source,
  // mql_category and mql_reason inputs carry the lead source, so this matches
  // the app's ContactForm event and its existing insights and conversions.
  var CONTACT_FORM_FIELDS = {
    source: "source",
    mql_category: "mql_category",
    mql_reason: "mql_reason",
    company: "company",
    company_size: "employee_range"
  };
  function wireContactForm() {
    var form =
      document.getElementById("contact-form") ||
      document.getElementById("wf-form-Contact-Us");
    if (!form || form.__falWired) return;
    form.__falWired = true;
    // The id can sit on Webflow's wrapper div (.w-form) rather than the form,
    // so read fields from the form that was actually submitted.
    form.addEventListener("submit", function (ev) {
      var page = "webflow:" + location.host + location.pathname;
      var props = { source: page, page: page };
      var elements = (ev && ev.target && ev.target.elements) || {};
      for (var name in CONTACT_FORM_FIELDS) {
        var field = elements[name];
        var value = field && field.value ? String(field.value).trim() : "";
        if (value) props[CONTACT_FORM_FIELDS[name]] = value;
      }
      if (window.crypto && crypto.randomUUID) props.event_id = crypto.randomUUID();
      posthog.capture("contact_form_submitted", props);
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", wireContactForm);
  } else {
    wireContactForm();
  }

  // Named CTA clicks: any element (or descendant) with data-track="event_name".
  document.addEventListener("click", function (ev) {
    var el = ev.target && ev.target.closest ? ev.target.closest("[data-track]") : null;
    if (!el) return;
    var name = el.getAttribute("data-track");
    if (!name) return;
    posthog.capture(name, {
      text: (el.innerText || "").trim().slice(0, 100),
      href: el.getAttribute("href") || undefined
    });
  }, true);
})();
