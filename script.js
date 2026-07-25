(function () {
  "use strict";

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Mobile nav toggle ---------- */
  var nav = document.querySelector(".sysnav");
  var navToggle = document.getElementById("navToggle");
  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      nav.classList.toggle("open");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
      });
    });
  }

  /* ---------- Scroll-spy: highlight active section in nav ---------- */
  var sections = document.querySelectorAll("main section[id]");
  var navLinks = document.querySelectorAll(".sysnav__list a");

  function setActive(id) {
    navLinks.forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("href") === "#" + id);
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach(function (s) { observer.observe(s); });
  }

  /* ---------- Boot overlay cleanup (avoid blocking clicks) ---------- */
  var boot = document.getElementById("boot-overlay");
  if (boot) {
    setTimeout(function () {
      boot.style.display = "none";
    }, 3200);
  }

  /* =========================================================
     SECBOT — a small rule-based assistant answering questions
     about Dilki using keyword matching. Fully client-side,
     no external API or key required.
  ========================================================= */
  var KB = {
    greeting: "Hi, I'm SecBot 👋 Ask me about Dilki's education, projects, skills, achievements, or how to get in touch.",
    education: "Dilki is a Cybersecurity undergraduate at SLTC Research University (2023–Present), with prior studies in the Physical Science stream at A/L. See the 'education' section for the full record.",
    projects: "Dilki has worked on a network intrusion detection toolkit, a secure login portal demonstrating safe authentication practices, and this very portfolio site. Check the 'projects' section for details and links.",
    skills: "Core interests include network security, web application security, Python, Linux, and CTF-style challenges. See the 'who_i_am' section for more.",
    achievements: "Dilki's certificates, awards, and event participation are logged in the 'achievements' section — take a look there for specifics.",
    contact: "You can reach Dilki by email, GitHub, or LinkedIn — all linked in the 'contact' section at the bottom of the page.",
    cv: "You can grab Dilki's CV using the 'Download CV' button at the top of the page.",
    who: "Dilki Tharushika is a Cybersecurity undergraduate at SLTC Research University, interested in both offensive thinking and defensive engineering.",
    thanks: "Happy to help! Anything else you'd like to know?",
    fallback: "I'm a simple assistant focused on Dilki's portfolio — try asking about education, projects, skills, achievements, or contact details."
  };

  var RULES = [
    { keys: ["hello", "hi", "hey"], reply: KB.greeting },
    { keys: ["education", "university", "degree", "study", "sltc", "school"], reply: KB.education },
    { keys: ["project", "work", "built", "portfolio"], reply: KB.projects },
    { keys: ["skill", "stack", "tech", "language", "tool"], reply: KB.skills },
    { keys: ["achievement", "award", "certificate", "certification"], reply: KB.achievements },
    { keys: ["contact", "email", "linkedin", "github", "reach"], reply: KB.contact },
    { keys: ["cv", "resume"], reply: KB.cv },
    { keys: ["who", "about", "you", "dilki"], reply: KB.who },
    { keys: ["thanks", "thank you", "cheers"], reply: KB.thanks }
  ];

  function findReply(raw) {
    var text = raw.toLowerCase();
    for (var i = 0; i < RULES.length; i++) {
      var rule = RULES[i];
      for (var j = 0; j < rule.keys.length; j++) {
        if (text.indexOf(rule.keys[j]) !== -1) return rule.reply;
      }
    }
    return KB.fallback;
  }

  var toggleBtn = document.getElementById("chatbotToggle");
  var closeBtn = document.getElementById("chatbotClose");
  var panel = document.getElementById("chatbotPanel");
  var messages = document.getElementById("chatbotMessages");
  var form = document.getElementById("chatbotForm");
  var input = document.getElementById("chatbotInput");
  var quick = document.getElementById("chatbotQuick");

  var greeted = false;

  function addMessage(text, who) {
    var el = document.createElement("div");
    el.className = "msg msg--" + who;
    el.textContent = text;
    messages.appendChild(el);
    messages.scrollTop = messages.scrollHeight;
  }

  function botReplyTo(text) {
    addMessage(text, "user");
    // small delay makes the bot feel like it's "thinking"
    setTimeout(function () {
      addMessage(findReply(text), "bot");
    }, 350);
  }

  function openPanel() {
    panel.hidden = false;
    toggleBtn.setAttribute("aria-expanded", "true");
    if (!greeted) {
      addMessage(KB.greeting, "bot");
      greeted = true;
    }
    input.focus();
  }

  function closePanel() {
    panel.hidden = true;
    toggleBtn.setAttribute("aria-expanded", "false");
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      if (panel.hidden) openPanel(); else closePanel();
    });
  }
  if (closeBtn) closeBtn.addEventListener("click", closePanel);

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var value = input.value.trim();
      if (!value) return;
      botReplyTo(value);
      input.value = "";
    });
  }

  if (quick) {
    quick.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-q]");
      if (!btn) return;
      botReplyTo(btn.textContent);
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && panel && !panel.hidden) closePanel();
  });
})();
