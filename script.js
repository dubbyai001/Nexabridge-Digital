/* NexaBridge Digital | content-driven renderer.
   All visible copy is read from content/site.json, which the content editor controls. */
(function () {
  "use strict";

  var C = null;
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var LOGO = '<svg viewBox="0 0 34 26" aria-hidden="true" focusable="false"><path d="M2 22 Q17 -2 32 22" fill="none" stroke="#06B6D4" stroke-width="3.5" stroke-linecap="round"/><path d="M2 22 H32" stroke="#06B6D4" stroke-width="3.5" stroke-linecap="round"/></svg>';
  var WORDMARK = '<span class="wordmark"><span class="wm-name">NexaBridge</span><span class="wm-sub">DIGITAL</span></span>';

  var ICONS = {
    web: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    crm: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-5 6-5s6 1.7 6 5"/><path d="M16 11a3 3 0 1 0 0-6"/>',
    auto: '<circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><path d="M7 6h10M6 8l5 8M18 8l-5 8"/>',
    mkt: '<path d="M3 17l6-6 4 4 8-8"/><path d="M14 7h7v7"/>',
    support: '<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4"/>'
  };
  var SERVICE_ICON = {
    "website-development": "web",
    "crm-solutions": "crm",
    "ai-business-automation": "auto",
    "digital-marketing": "mkt",
    "technical-support-maintenance": "support"
  };
  var NAV = [
    { key: "home", label: "Home", href: "index.html" },
    { key: "about", label: "About", href: "about.html" },
    { key: "services", label: "Services", href: "services.html", sub: true },
    { key: "approach", label: "Our Approach", href: "approach.html" },
    { key: "projects", label: "Projects", href: "projects.html" },
    { key: "insights", label: "Insights", href: "insights.html" }
  ];

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function lines(s) {
    return String(s == null ? "" : s).split(/\r?\n/).map(function (x) { return x.trim(); }).filter(Boolean);
  }
  function paras(s) {
    return lines(s).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
  }
  function bullets(s) {
    return '<ul class="check-list">' + lines(s).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
  }
  function icon(name) {
    return '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[name] || ICONS.spark) + "</svg></span>";
  }
  function btn(href, label, kind) {
    return '<a class="btn ' + (kind || "btn-primary") + '" href="' + esc(href) + '">' + esc(label) + "</a>";
  }
  function serviceFile(slug) { return "service-" + slug + ".html"; }
  function eyebrowHTML(t) { return '<span class="eyebrow">' + esc(t) + "</span>"; }
  function section(cls, inner) {
    return '<section class="section ' + (cls || "") + '"><div class="container">' + inner + "</div></section>";
  }
  function sectionHead(label, heading, copy) {
    return '<div class="section-head reveal">' + eyebrowHTML(label) + "<h2>" + esc(heading) + "</h2>" + (copy ? paras(copy) : "") + "</div>";
  }
  function pageHero(eyebrow, headline, sub, actions) {
    return '<section class="page-hero"><div class="container">' +
      (eyebrow ? eyebrowHTML(eyebrow) : "") +
      "<h1>" + esc(headline) + "</h1>" +
      (sub ? '<p class="lead">' + esc(sub) + "</p>" : "") +
      (actions ? '<div class="btn-row">' + actions + "</div>" : "") +
      "</div></section>";
  }
  function ctaBand(heading, copy, p1, h1, p2, h2) {
    return '<section class="section section-navy cta-band"><div class="container reveal"><h2>' + esc(heading) + "</h2>" +
      (copy ? "<p>" + esc(copy) + "</p>" : "") +
      '<div class="btn-row center-row">' + btn(h1, p1, "btn-light") + (p2 ? btn(h2, p2, "btn-outline-light") : "") + "</div></div></section>";
  }
  function timeline(steps) {
    return '<ol class="timeline">' + steps.map(function (s, i) {
      return '<li class="reveal"><span class="num">' + (i + 1) + "</span><div><h3>" + esc(s.title) + "</h3><p>" + esc(s.text) + "</p></div></li>";
    }).join("") + "</ol>";
  }
  function heroSVG() {
    function node(x, y, label) {
      return '<rect x="' + (x - 62) + '" y="' + (y - 28) + '" width="124" height="56" rx="10" fill="#FFFFFF" stroke="#E2E8F0"/>' +
        '<text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" fill="#0B1220" font-family="Inter, sans-serif" font-weight="500" font-size="14">' + label + "</text>";
    }
    return '<svg viewBox="0 0 480 400" role="img" aria-label="Diagram showing connected business systems around one core platform">' +
      '<defs><linearGradient id="nbLine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2563EB"/><stop offset="1" stop-color="#06B6D4"/></linearGradient></defs>' +
      '<g fill="none" stroke="url(#nbLine)" stroke-width="2"><path d="M240 200L110 110"/><path d="M240 200L370 110"/><path d="M240 200L110 300"/><path d="M240 200L370 300"/>' +
      '<path d="M110 110V300" stroke-dasharray="4 6" opacity=".6"/><path d="M370 110V300" stroke-dasharray="4 6" opacity=".6"/></g>' +
      '<circle cx="240" cy="200" r="54" fill="#0B1220"/><circle cx="240" cy="200" r="60" fill="none" stroke="#06B6D4" stroke-opacity=".35" stroke-width="6"/>' +
      '<text x="240" y="196" text-anchor="middle" fill="#FFFFFF" font-family="Manrope, sans-serif" font-weight="800" font-size="17">NexaBridge</text>' +
      '<text x="240" y="216" text-anchor="middle" fill="#06B6D4" font-size="10" letter-spacing="3">CORE</text>' +
      node(110, 110, "Website") + node(370, 110, "CRM") + node(110, 300, "Automation") + node(370, 300, "Support") +
      "</svg>";
  }

  /* ---------- header and footer ---------- */
  function renderHeader(page) {
    var subItems = C.services.items.map(function (s) {
      return '<a href="' + serviceFile(s.slug) + '">' + esc(s.title) + "</a>";
    }).join("");
    var nav = NAV.map(function (n) {
      var current = n.key === page ? ' aria-current="page"' : "";
      if (n.sub) {
        return '<div class="has-sub"><a href="' + n.href + '"' + current + ">" + n.label + "</a>" +
          '<button class="sub-toggle" type="button" aria-expanded="false" aria-label="Show service pages"><span aria-hidden="true">+</span></button>' +
          '<div class="submenu">' + subItems + "</div></div>";
      }
      return '<a href="' + n.href + '"' + current + ">" + n.label + "</a>";
    }).join("");
    return '<div class="container nav-wrap">' +
      '<a class="brand" href="index.html" aria-label="' + esc(C.brand.name) + ' home">' + LOGO + WORDMARK + "</a>" +
      '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" aria-label="Open menu"><span></span><span></span><span></span></button>' +
      '<nav id="primary-nav" class="primary-nav" aria-label="Main">' + nav +
      '<a class="btn btn-primary btn-small" href="contact.html">Let’s Talk</a></nav></div>';
  }

  function renderFooter() {
    var c = C.contact;
    var social = [["WhatsApp", c.whatsapp ? "https://wa.me/" + c.whatsapp.replace(/\D/g, "") : ""], ["LinkedIn", c.linkedin], ["Instagram", c.instagram], ["Facebook", c.facebook], ["X", c.x]]
      .filter(function (s) { return s[1]; })
      .map(function (s) { return '<li><a href="' + esc(s[1]) + '" target="_blank" rel="noopener noreferrer">' + s[0] + "</a></li>"; })
      .join("");
    var services = C.services.items.map(function (s) {
      return '<li><a href="' + serviceFile(s.slug) + '">' + esc(s.title) + "</a></li>";
    }).join("");
    return '<div class="container">' +
      '<div class="footer-grid">' +
        '<div><a class="brand" href="index.html" aria-label="' + esc(C.brand.name) + ' home">' + LOGO + WORDMARK + "</a>" +
        "<p>" + esc(C.footer.line) + "</p></div>" +
        "<div><h3>Company</h3><ul>" +
          '<li><a href="about.html">About Us</a></li><li><a href="approach.html">Our Approach</a></li>' +
          '<li><a href="projects.html">Projects</a></li><li><a href="insights.html">Insights</a></li>' +
          '<li><a href="contact.html">Contact Us</a></li></ul>' +
          "<h3>Services</h3><ul>" + services + "</ul></div>" +
        "<div><h3>Contact</h3><ul>" +
          "<li>" + esc(c.address) + "</li>" +
          '<li><a href="mailto:' + esc(c.email) + '">' + esc(c.email) + "</a></li>" +
          '<li><a href="tel:' + esc(c.phone.replace(/\s/g, "")) + '">' + esc(c.phone) + "</a></li>" +
          "<li>" + esc(c.hours) + "</li>" + social +
          '</ul><h3>Resources</h3><ul><li><a href="faq.html">FAQs</a></li><li><a href="privacy.html">Privacy Policy</a></li><li><a href="terms.html">Terms of Service</a></li></ul></div>' +
      "</div>" +
      '<div class="footer-bottom"><span>&copy; ' + new Date().getFullYear() + " " + esc(C.brand.name) + ". All rights reserved.</span><span>" + esc(C.brand.tagline) + "</span></div>" +
      '<p class="disclaimer">' + esc(C.footer.disclaimer) + "</p></div>";
  }

  /* ---------- page views ---------- */
  function viewHome() {
    var h = C.home;
    var services = C.services.items.map(function (s) {
      return '<a class="card card-link reveal" href="' + serviceFile(s.slug) + '">' + icon(SERVICE_ICON[s.slug]) +
        "<h3>" + esc(s.title) + "</h3><p>" + esc(s.summary) + '</p><span class="more">Explore ' + esc(s.title) + " →</span></a>";
    }).join("");
    var why = h.why.items.map(function (x, i) {
      return '<div class="card card-accent reveal"><span class="tag">0' + (i + 1) + "</span><h3>" + esc(x.title) + "</h3><p>" + esc(x.text) + "</p></div>";
    }).join("");
    var projects = C.projects.items.slice(0, 3).map(function (p) {
      return '<a class="card card-link reveal" href="projects.html"><span class="tag">' + esc(p.label) + "</span><h3>" + esc(p.title) + "</h3><p>" + esc(p.overview) + "</p></a>";
    }).join("");
    var industries = h.industries.items.map(function (x) {
      return '<div class="card reveal"><h3>' + esc(x.title) + "</h3><p>" + esc(x.text) + "</p></div>";
    }).join("");
    var tools = lines(h.toolkit.tools).map(function (t) { return '<span class="tool-chip">' + esc(t) + "</span>"; }).join("");

    return '<section class="hero"><div class="container hero-grid"><div class="reveal">' +
        eyebrowHTML(h.hero.eyebrow) + "<h1>" + esc(h.hero.headline) + '</h1><p class="lead">' + esc(h.hero.sub) + "</p>" +
        '<div class="btn-row">' + btn("contact.html", h.hero.primary) + btn("services.html", h.hero.secondary, "btn-secondary") + "</div>" +
        '<p class="micro muted">' + esc(h.hero.micro) + "</p></div>" +
        '<div class="hero-visual reveal">' + heroSVG() + "</div></div></section>" +
      section("section-white", sectionHead(h.intro.label, h.intro.heading, h.intro.copy) + btn("about.html", h.intro.cta, "btn-secondary")) +
      section("", sectionHead(h.servicesIntro.label, h.servicesIntro.heading, h.servicesIntro.copy) + '<div class="grid-5">' + services + "</div>") +
      section("section-white", sectionHead(h.why.label, h.why.heading, h.why.copy) + '<div class="grid-4">' + why + "</div>") +
      section("", sectionHead(h.approachIntro.label, h.approachIntro.heading, h.approachIntro.copy) + timeline(C.approach.steps) +
        '<div class="section-cta">' + btn("approach.html", h.approachIntro.cta, "btn-secondary") + "</div>") +
      section("section-white", sectionHead(h.projectsIntro.label, h.projectsIntro.heading, h.projectsIntro.copy) + '<div class="grid-3">' + projects + "</div>" +
        '<div class="section-cta">' + btn("projects.html", "View all projects", "btn-secondary") + "</div>") +
      section("", sectionHead(h.industries.label, h.industries.heading, h.industries.copy) + '<div class="grid-4">' + industries + "</div>") +
      section("section-white", sectionHead(h.toolkit.label, h.toolkit.heading, h.toolkit.copy) + '<div class="tools-row">' + tools + "</div>" +
        '<p class="muted small">' + esc(h.toolkit.note) + "</p>") +
      section("", '<figure class="quote reveal">' + eyebrowHTML(h.testimonial.label) +
        "<blockquote>“" + esc(h.testimonial.quote) + "”</blockquote><figcaption><cite>" + esc(h.testimonial.name) + ", " + esc(h.testimonial.role) + "</cite></figcaption></figure>") +
      ctaBand(h.cta.heading, h.cta.copy, h.cta.primary, "contact.html", h.cta.secondary, "services.html");
  }

  function viewAbout() {
    var a = C.about;
    var values = a.values.map(function (v) {
      return '<div class="card reveal"><h3>' + esc(v.title) + "</h3><p>" + esc(v.text) + "</p></div>";
    }).join("");
    var team = a.team.map(function (m) {
      return '<div class="card reveal"><span class="avatar" aria-hidden="true">' + esc(m.initials) + "</span><h3>" + esc(m.name) +
        '</h3><p class="role">' + esc(m.role) + "</p><p>" + esc(m.bio) + "</p></div>";
    }).join("");
    return pageHero(a.hero.eyebrow, a.hero.headline, a.hero.sub, btn("services.html", a.hero.cta)) +
      section("section-white", '<div class="story reveal"><h2>' + esc(a.story.heading) + "</h2>" + paras(a.story.copy) + "</div>") +
      section("", '<div class="grid-2"><div class="card card-accent reveal"><h3>Our mission</h3><p>' + esc(a.mission) +
        '</p></div><div class="card card-accent reveal"><h3>Our vision</h3><p>' + esc(a.vision) + "</p></div></div>") +
      section("section-white", '<div class="section-head reveal"><h2>Our values</h2></div><div class="grid-3">' + values + "</div>") +
      section("", '<blockquote class="philosophy reveal">' + esc(a.philosophy) + "</blockquote>") +
      section("section-white", '<div class="section-head reveal"><h2>Our team</h2><p class="muted small">Team members are fictional.</p></div><div class="grid-4">' + team + "</div>") +
      ctaBand(a.cta.heading, "", a.cta.button, "contact.html", "", "");
  }

  function viewServices() {
    var s = C.services;
    var cards = s.items.map(function (x) {
      return '<a class="card card-link reveal" href="' + serviceFile(x.slug) + '">' + icon(SERVICE_ICON[x.slug]) +
        "<h3>" + esc(x.title) + "</h3><p>" + esc(x.summary) + '</p><p class="muted small"><strong>Best for:</strong> ' + esc(x.bestFor) +
        '</p><span class="more">View service →</span></a>';
    }).join("");
    return pageHero("SERVICES", s.hero.headline, s.hero.sub, btn("contact.html", s.hero.cta)) +
      section("section-white", '<div class="grid-3">' + cards + "</div>") +
      section("", '<div class="section-head reveal"><h2>How we work</h2></div><p class="muted">Discover, Design, Build, Launch, Support.</p>') +
      ctaBand("Let’s talk about your requirements.", "Share your goals and we will suggest a practical next step.", "Start a Conversation", "contact.html", "Request a Consultation", "consultation.html");
  }

  function viewService() {
    var slug = document.body.dataset.slug;
    var s = C.services.items.filter(function (x) { return x.slug === slug; })[0];
    if (!s) return viewNotFound();
    return '<section class="page-hero"><div class="container">' + eyebrowHTML("SERVICES") + "<h1>" + esc(s.headline) + "</h1>" +
      '<p class="lead">' + esc(s.description) + "</p>" +
      '<div class="btn-row">' + btn("contact.html", s.cta) + btn("services.html", "All services", "btn-secondary") + "</div></div></section>" +
      section("section-white",
        '<div class="service-cols"><div class="reveal"><h2>Deliverables</h2>' + bullets(s.deliverables) + '</div>' +
        '<div class="reveal"><h2>Business benefits</h2>' + bullets(s.benefits) + "</div></div>" +
        '<div class="best-for reveal">' + eyebrowHTML("Best for") + "<p>" + esc(s.bestFor) + "</p></div>") +
      ctaBand("Ready to discuss " + s.title + "?", "Tell us about your situation and we will suggest a practical next step.", "Start a Conversation", "contact.html", "Explore other services", "services.html");
  }

  function viewApproach() {
    var a = C.approach;
    return pageHero("OUR APPROACH", a.hero.headline, a.hero.sub, "") +
      section("section-white", timeline(a.steps)) +
      section("", '<div class="section-head reveal"><h2>How we keep projects on track</h2></div>' + bullets(a.principles)) +
      ctaBand(a.cta.heading, "", a.cta.button, "contact.html", "", "");
  }

  function viewProjects() {
    var p = C.projects;
    var cards = p.items.map(function (x) {
      return '<details class="project reveal"><summary><span class="tag">' + esc(x.label) + '</span><span class="proj-title">' + esc(x.title) +
        '</span><span class="muted proj-cat">' + esc(x.category) + "</span></summary>" +
        '<div class="more-body"><p>' + esc(x.overview) + '</p><dl class="proj-dl">' +
        "<dt>Problem</dt><dd>" + esc(x.problem) + "</dd><dt>Approach</dt><dd>" + esc(x.approach) + "</dd>" +
        "<dt>Tools</dt><dd>" + esc(x.tools) + "</dd><dt>Outcome</dt><dd>" + esc(x.outcome) + "</dd></dl></div></details>";
    }).join("");
    return pageHero("PORTFOLIO", p.hero.headline, p.hero.sub, "") +
      section("section-white", '<div class="project-list">' + cards + "</div>" + '<p class="muted small">' + esc(p.note) + "</p>") +
      ctaBand(p.cta.heading, "", p.cta.button, "contact.html", "", "");
  }

  function viewInsights() {
    var i = C.insights;
    var chips = lines(i.categories).map(function (c) { return '<span class="tag">' + esc(c) + "</span>"; }).join("");
    var cards = i.articles.map(function (a) {
      return '<a class="card card-link reveal" href="article.html?slug=' + encodeURIComponent(a.slug) + '"><span class="tag">' + esc(a.category) + "</span>" +
        "<h3>" + esc(a.title) + "</h3><p>" + esc(a.excerpt) + '</p><span class="article-meta-inline muted">' + esc(a.date) + " · " + esc(a.readingTime) +
        '</span><span class="more">Read article →</span></a>';
    }).join("");
    var upcoming = lines(i.upcoming).map(function (u) { return "<li>" + esc(u) + "</li>"; }).join("");
    return pageHero("INSIGHTS", i.hero.headline, i.hero.sub, "") +
      section("section-white", '<div class="chips">' + chips + "</div>" + '<div class="grid-2">' + cards + "</div>") +
      section("", '<div class="section-head reveal"><h2>Coming soon</h2></div><ul class="upcoming">' + upcoming + "</ul>");
  }

  function viewArticle() {
    var slug = new URLSearchParams(window.location.search).get("slug");
    var a = C.insights.articles.filter(function (x) { return x.slug === slug; })[0];
    if (!a) return viewNotFound();
    return '<section class="page-hero"><div class="container narrow"><a class="back" href="insights.html">← Insights</a>' +
      '<div>' + '<span class="tag">' + esc(a.category) + "</span></div><h1>" + esc(a.title) + "</h1>" +
      '<div class="article-meta"><span>' + esc(a.author) + "</span><span>" + esc(a.date) + "</span><span>" + esc(a.readingTime) + "</span></div></div></section>" +
      section("section-white", '<article class="article-body narrow">' + paras(a.body) + "</article>") +
      ctaBand("Want to talk about your systems?", "", "Start a Conversation", "contact.html", "Read more insights", "insights.html");
  }

  function viewFaq() {
    var f = C.faq;
    var items = f.items.map(function (x) {
      return "<details><summary>" + esc(x.q) + "</summary><p>" + esc(x.a) + "</p></details>";
    }).join("");
    return pageHero("FAQ", f.hero.headline, f.hero.sub, "") +
      section("section-white", '<div class="faq">' + items + "</div>") +
      ctaBand("Still have a question?", "", "Start a Conversation", "contact.html", "", "");
  }

  function viewLegal() {
    var doc = C.legal[document.body.dataset.doc];
    if (!doc) return viewNotFound();
    var body = doc.sections.map(function (s) { return "<h2>" + esc(s.h) + "</h2>" + paras(s.p); }).join("");
    return '<section class="page-hero"><div class="container narrow"><h1>' + esc(doc.title) + '</h1><p class="muted">Last updated: ' + esc(doc.updated) + "</p>" +
      '<p class="notice-draft">' + esc(doc.notice) + "</p></div></section>" +
      section("section-white", '<div class="legal narrow">' + body + "</div>");
  }

  function viewNotFound() {
    var n = C.notFound;
    return '<section class="notfound"><div class="container"><div class="code" aria-hidden="true">404</div><h1>' + esc(n.headline) + "</h1>" +
      '<p class="lead center-p">' + esc(n.text) + "</p>" +
      '<div class="btn-row center-row">' + btn("index.html", n.primary) + btn("services.html", n.secondary, "btn-secondary") + "</div></div></section>";
  }

  /* ---------- contact and consultation forms ---------- */
  function fieldHTML(f) {
    var id = "f-" + f.name;
    var req = f.required ? " required" : "";
    var msg = ' data-msg="Please complete this field."';
    var label = '<label for="' + id + '">' + esc(f.label) + (f.required ? ' <span class="req" aria-hidden="true">*</span>' : "") + "</label>";
    var control;
    if (f.type === "select") {
      control = '<select id="' + id + '" name="' + f.name + '" data-control' + req + msg + '><option value="">Select an option</option>' +
        f.options.map(function (o) { return "<option>" + esc(o) + "</option>"; }).join("") + "</select>";
    } else if (f.type === "textarea") {
      control = '<textarea id="' + id + '" name="' + f.name + '" rows="5" data-control' + req + msg + "></textarea>";
    } else {
      control = '<input id="' + id + '" name="' + f.name + '" type="' + f.type + '" data-control' + req + msg + ' autocomplete="' + (f.auto || "off") + '">';
    }
    return '<div class="field' + (f.type === "textarea" || f.full ? " full" : "") + '">' + label + control + '<span class="error" role="alert"></span></div>';
  }

  function formHTML(fields, submitLabel, subject, successText) {
    return '<div class="form-wrap"><form class="form" novalidate data-subject="' + esc(subject) + '">' +
      '<div class="form-grid">' + fields.map(fieldHTML).join("") + "</div>" +
      '<div class="field check"><label><input type="checkbox" name="consent" data-control required data-msg="Please confirm before sending."> <span>' +
      esc(C.forms.privacy) + "</span></label><span class=\"error\" role=\"alert\"></span></div>" +
      '<input class="hp" type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<button class="btn btn-primary" type="submit">' + esc(submitLabel) + "</button>" +
      '<div class="form-status" role="status" aria-live="polite"></div></form>' +
      '<div class="success-box" tabindex="-1"><h2>Thank you.</h2><p>' + esc(successText) + "</p></div></div>";
  }

  function viewContact() {
    var cp = C.contactPage;
    var fields = [
      { name: "name", label: "Full name", type: "text", required: true, auto: "name" },
      { name: "email", label: "Business email", type: "email", required: true, auto: "email" },
      { name: "company", label: "Company or organization", type: "text", auto: "organization" },
      { name: "job_title", label: "Your position in the company", type: "text", auto: "organization-title" },
      { name: "phone", label: "Phone number", type: "tel", auto: "tel" },
      { name: "service", label: "Service of interest", type: "select", required: true, options: lines(cp.serviceOptions) },
      { name: "budget", label: "Project budget", type: "select", options: lines(cp.budgetOptions) },
      { name: "timeline", label: "Project timeline", type: "select", options: lines(cp.timelineOptions) },
      { name: "contact_method", label: "Preferred contact method", type: "select", options: lines(cp.methodOptions) },
      { name: "subject", label: "Subject", type: "text", required: true },
      { name: "message", label: "Project details", type: "textarea", required: true, full: true }
    ];
    return pageHero("CONTACT", cp.hero.headline, cp.hero.sub, "") +
      section("section-white", '<div class="contact-grid"><div>' +
        formHTML(fields, "Send enquiry", "New website enquiry", cp.successMessage) + "</div>" +
        '<aside class="details-card reveal">' + detailsList() + "</aside></div>");
  }

  function viewConsultation() {
    var cp = C.consultationPage;
    var fields = [
      { name: "name", label: "Full name", type: "text", required: true, auto: "name" },
      { name: "email", label: "Email address", type: "email", required: true, auto: "email" },
      { name: "business", label: "Business name", type: "text", auto: "organization" },
      { name: "website", label: "Business website", type: "url" },
      { name: "service", label: "Service of interest", type: "select", required: true, options: lines(C.contactPage.serviceOptions) },
      { name: "challenge", label: "Main business challenge", type: "textarea", required: true, full: true },
      { name: "outcome", label: "Desired outcome", type: "textarea", full: true },
      { name: "format", label: "Preferred consultation format", type: "select", options: lines(cp.formatOptions) },
      { name: "preferred_date", label: "Preferred date (optional)", type: "date" },
      { name: "details", label: "Additional information", type: "textarea", full: true }
    ];
    return pageHero("CONSULTATION", cp.hero.headline, cp.hero.sub, "") +
      section("section-white", '<div class="contact-grid"><div>' +
        formHTML(fields, "Request a Consultation", "Consultation request", cp.successMessage) + "</div>" +
        '<aside class="details-card reveal">' + detailsList() + "</aside></div>");
  }

  function detailsList() {
    var c = C.contact;
    var handle = c.instagram ? "@" + c.instagram.split("/").filter(Boolean).pop() : "";
    return '<ul class="details-list">' +
      "<li><strong>Address</strong><span>" + esc(c.address) + "</span></li>" +
      '<li><strong>Email</strong><a href="mailto:' + esc(c.email) + '">' + esc(c.email) + "</a></li>" +
      '<li><strong>Phone</strong><a href="tel:' + esc(c.phone.replace(/\s/g, "")) + '">' + esc(c.phone) + "</a></li>" +
      "<li><strong>Hours</strong><span>" + esc(c.hours) + "</span></li>" +
      (c.whatsapp ? '<li><strong>WhatsApp</strong><a href="https://wa.me/' + esc(c.whatsapp.replace(/\D/g, "")) + '" target="_blank" rel="noopener noreferrer">' + esc(c.whatsapp) + "</a></li>" : "") +
      (c.instagram ? '<li><strong>Instagram</strong><a href="' + esc(c.instagram) + '" target="_blank" rel="noopener noreferrer">' + esc(handle) + "</a></li>" : "") +
      "</ul>";
  }

  /* ---------- behaviour ---------- */
  function validate(form) {
    var first = null;
    form.querySelectorAll("[data-control]").forEach(function (control) {
      var value = control.type === "checkbox" ? control.checked : control.value.trim();
      var msg = "";
      if (control.required && (value === "" || value === false)) {
        msg = control.dataset.msg || "This field is required.";
      } else if (control.type === "email" && value && !EMAIL.test(value)) {
        msg = "Please enter a valid email address.";
      } else if (control.tagName === "TEXTAREA" && value && value.length < 10) {
        msg = "Please add a little more detail.";
      }
      var wrap = control.closest(".field");
      wrap.classList.toggle("invalid", !!msg);
      wrap.querySelector(".error").textContent = msg;
      control.setAttribute("aria-invalid", String(!!msg));
      if (msg && !first) first = control;
    });
    return first;
  }

  function setupForms(root) {
    root.querySelectorAll("form.form").forEach(function (form) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        var status = form.querySelector(".form-status");
        status.className = "form-status";
        status.textContent = "";

        var first = validate(form);
        if (first) { first.focus(); return; }

        var key = C.contact.web3formsKey;
        if (!key || key.indexOf("YOUR_") === 0) {
          status.className = "form-status notice";
          status.textContent = C.forms.demoMessage;
          return;
        }

        var button = form.querySelector('button[type="submit"]');
        var label = button.textContent;
        button.disabled = true;
        button.textContent = "Sending...";

        var data = new FormData(form);
        data.append("access_key", key);
        data.append("from_name", C.brand.name);
        // Also send the enquiry to n8n. The Web3Forms flow below is unchanged.
var payload = {};
new FormData(form).forEach(function (value, key) {
  if (key !== "botcheck") payload[key] = value;
});
fetch("https://dubbysocialsaitest.duckdns.org/webhook/nexabridge-lead", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(payload)
}).catch(function () {
  // If n8n is unreachable, the visitor still gets the Web3Forms confirmation.
});

        fetch("https://api.web3forms.com/submit", { method: "POST", body: data, headers: { Accept: "application/json" } })
          .then(function (r) { return r.json(); })
          .then(function (j) {
            if (!j.success) throw new Error("rejected");
            form.reset();
            form.hidden = true;
            var ok = form.parentNode.querySelector(".success-box");
            ok.classList.add("show");
            ok.focus();
          })
          .catch(function () {
            status.className = "form-status error-box";
            status.textContent = C.forms.errorMessage;
            button.disabled = false;
            button.textContent = label;
          });
      });
    });
  }

  function setupNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("primary-nav");
    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        var open = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!open));
        toggle.setAttribute("aria-label", open ? "Open menu" : "Close menu");
        nav.classList.toggle("open", !open);
      });
    }
    document.querySelectorAll(".sub-toggle").forEach(function (b) {
      b.addEventListener("click", function () {
        var parent = b.closest(".has-sub");
        var open = !parent.classList.contains("open");
        parent.classList.toggle("open", open);
        b.setAttribute("aria-expanded", String(open));
      });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav && nav.classList.contains("open")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  function setupReveal() {
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return;
    document.documentElement.classList.add("js-reveal");
    var observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function (el) { observer.observe(el); });
  }

  var VIEWS = {
    home: viewHome, about: viewAbout, services: viewServices, service: viewService,
    approach: viewApproach, projects: viewProjects, insights: viewInsights, article: viewArticle,
    faq: viewFaq, contact: viewContact, consultation: viewConsultation, legal: viewLegal, notfound: viewNotFound
  };

  function init() {
    fetch("content/site.json")
      .then(function (r) { if (!r.ok) throw new Error("content"); return r.json(); })
      .then(function (data) {
        C = data;
        var page = document.body.dataset.page || "";
        var header = document.getElementById("site-header");
        var footer = document.getElementById("site-footer");
        header.innerHTML = renderHeader(page);
        footer.innerHTML = renderFooter();
        var main = document.getElementById("main");
        var view = VIEWS[document.body.dataset.view] || viewNotFound;
        main.innerHTML = view();
        setupNav();
        setupForms(main);
        setupReveal();
      })
      .catch(function () {
        document.getElementById("main").innerHTML =
          '<section class="section"><div class="container"><p>This page is temporarily unavailable. Please try again shortly.</p></div></section>';
      });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
