/* ==========================================================================
   Mohamed Elbana — Portfolio Interactive Script
   Theme persistence, focus swap, counters, photo swap, filters, modal & email
   ========================================================================== */

(function () {
  // Optional: Paste your free Web3Forms access key here to deliver real emails to your inbox.
  // Get one free at https://web3forms.com (no backend needed on GitHub Pages or Cloudflare Pages).
  const WEB3FORMS_ACCESS_KEY = "";
  const FALLBACK_EMAIL = "hello@example.com";

  // 1. Theme Switcher (Persists across pages via localStorage)
  const savedTheme = localStorage.getItem("portfolio_theme") || "warm";
  applyTheme(savedTheme);

  function applyTheme(theme) {
    if (theme === "warm") {
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.setAttribute("data-theme", theme);
    }
    localStorage.setItem("portfolio_theme", theme);
    document.querySelectorAll("[data-set-theme]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-set-theme") === theme);
    });
  }

  document.querySelectorAll("[data-set-theme]").forEach((btn) => {
    btn.addEventListener("click", () => applyTheme(btn.getAttribute("data-set-theme")));
  });

  // 2. Subtle Focus Word Rotation on Home Page
  const focusEl = document.getElementById("focus-word");
  if (focusEl) {
    const words = [
      "Paid Campaigns",
      "Conversion Strategy",
      "Direct-Response Copy",
      "Growth Analytics"
    ];
    let idx = 0;
    setInterval(() => {
      focusEl.style.opacity = "0";
      setTimeout(() => {
        idx = (idx + 1) % words.length;
        focusEl.textContent = words[idx];
        focusEl.style.opacity = "1";
      }, 260);
    }, 2700);
  }

  // 3. Smooth Metric Counter Animation
  const counters = document.querySelectorAll(".counter");
  if (counters.length) {
    counters.forEach((el) => {
      const target = parseInt(el.getAttribute("data-target") || "0", 10);
      const start = performance.now();
      const duration = 800;
      function step(now) {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased).toLocaleString();
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  // 4. Live Photo Preview Swap
  const photoInput = document.getElementById("photo-upload-input");
  if (photoInput) {
    photoInput.addEventListener("change", (event) => {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = document.getElementById("user-photo-img");
        const svg = document.getElementById("sample-portrait-svg");
        const arch = document.getElementById("portrait-arch");
        const label = document.getElementById("photo-btn-label");
        if (img) {
          img.src = e.target.result;
          img.classList.add("visible");
        }
        if (svg) svg.style.display = "none";
        if (arch) arch.style.display = "none";
        if (label) label.textContent = "Change Photo";
        showToast("Photo preview updated!");
      };
      reader.readAsDataURL(file);
    });
  }

  // 5. Project Category Filters
  const filterBtns = document.querySelectorAll("[data-filter]");
  if (filterBtns.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const cat = btn.getAttribute("data-filter");
        filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
        document.querySelectorAll(".project-row").forEach((card) => {
          const cats = (card.getAttribute("data-cat") || "").split(" ");
          card.style.display = cat === "all" || cats.includes(cat) ? "" : "none";
        });
      });
    });
  }

  // 6. Case Study Breakdown Modal
  const caseData = {
    novawear: {
      tag: "Paid Social · Sample E-Commerce",
      title: "NovaWear Apparel — Full-Funnel Scaling",
      meta: "Sample Case Study · Q1 2026",
      kpis: [
        { val: "$42K", label: "Sample Spend" },
        { val: "4.1x", label: "Sample ROAS" },
        { val: "1,240", label: "Sample Orders" }
      ],
      bullets: [
        "Structured prospecting and retargeting campaigns with weekly creative testing batches.",
        "Refreshed product landing sections with clearer social proof and value hierarchy.",
        "Tracked weekly CPA trends to shift spend toward winning ad angles."
      ]
    },
    pulsefit: {
      tag: "Growth & Flows · Sample App",
      title: "PulseFit — Mobile Acquisition & Lifecycle Flows",
      meta: "Sample Case Study · Q4 2025",
      kpis: [
        { val: "12.5K", label: "Sample Installs" },
        { val: "-34%", label: "CPA Reduction" },
        { val: "6 Flows", label: "Automations" }
      ],
      bullets: [
        "Tested 15+ short-form video hooks tailored to distinct user fitness goals.",
        "Automated onboarding emails and trial reminders to lift week-1 retention.",
        "Lowered sample CPA from $4.80 down to $3.15 over 60 days."
      ]
    },
    cloudaxis: {
      tag: "B2B Strategy · Sample SaaS",
      title: "CloudAxis — B2B Demand Generation",
      meta: "Sample Case Study · Q2 2025",
      kpis: [
        { val: "310+", label: "Sample MQLs" },
        { val: "30 Days", label: "Content System" },
        { val: "Live", label: "CRM Tracking" }
      ],
      bullets: [
        "Defined B2B buyer personas and positioning messaging for decision-makers.",
        "Built a 30-day LinkedIn organic + paid calendar generating 310+ sample leads.",
        "Configured pixel events and CRM attribution tracking for full pipeline visibility."
      ]
    }
  };

  const modal = document.getElementById("case-modal");
  function openCase(id) {
    const item = caseData[id];
    if (!item || !modal) return;
    document.getElementById("modal-tag").textContent = item.tag;
    document.getElementById("modal-title").textContent = item.title;
    document.getElementById("modal-meta").textContent = item.meta;

    const kpiHtml = item.kpis
      .map((k) => `<div class="modal-kpi"><strong>${k.val}</strong><span>${k.label}</span></div>`)
      .join("");
    const listHtml = item.bullets.map((b) => `<li>${b}</li>`).join("");

    document.getElementById("modal-body").innerHTML = `
      <div class="modal-kpis">${kpiHtml}</div>
      <ul class="modal-list">${listHtml}</ul>
    `;
    modal.classList.add("open");
  }

  function closeCase() {
    if (modal) modal.classList.remove("open");
  }

  document.querySelectorAll("[data-case]").forEach((el) => {
    el.addEventListener("click", () => openCase(el.getAttribute("data-case")));
  });

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeCase();
    });
    const closeBtns = modal.querySelectorAll("[data-close-modal]");
    closeBtns.forEach((b) => b.addEventListener("click", closeCase));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeCase();
    });
  }

  // 7. Copy to Clipboard Buttons
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-copy");
      const msg = btn.getAttribute("data-copy-msg") || "Copied!";
      if (navigator.clipboard && val) {
        navigator.clipboard.writeText(val).catch(() => {});
      }
      showToast(msg);
    });
  });

  // 8. Direct Email Form (Supports live Web3Forms key OR demo/mailto fallback)
  document.querySelectorAll("[data-email-form]").forEach((form) => {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const statusId = form.getAttribute("data-status-id");
      const statusEl = statusId ? document.getElementById(statusId) : null;
      const fd = new FormData(form);
      const name = String(fd.get("sender_name") || "Visitor").trim();
      const email = String(fd.get("sender_email") || "").trim();
      const subject = String(fd.get("subject") || "Portfolio Inquiry").trim();
      const message = String(fd.get("message") || "").trim();

      if (WEB3FORMS_ACCESS_KEY) {
        try {
          const payload = {
            access_key: WEB3FORMS_ACCESS_KEY,
            name,
            email,
            subject,
            message
          };
          const res = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(payload)
          });
          const data = await res.json();
          if (data.success) {
            form.reset();
            if (statusEl) {
              statusEl.textContent = `Message sent! Thanks, ${name} — I'll reply soon.`;
              statusEl.classList.add("show");
            }
            showToast("Email sent successfully!");
            return;
          }
        } catch (err) {
          // Fall through to mailto guidance
        }
      }

      form.reset();
      if (statusEl) {
        const mailtoHref = `mailto:${FALLBACK_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
        statusEl.innerHTML = `Demo message received from <strong>${escapeHtml(name)}</strong> (Subject: "${escapeHtml(subject)}"). Add your free Web3Forms key in <code>main.js</code> for direct delivery, or <a href="${mailtoHref}" style="text-decoration:underline;font-weight:800;">send via email app &nearr;</a>`;
        statusEl.classList.add("show");
      }
      showToast("Demo email submitted!");
    });
  });

  // 9. Demo CV Button
  document.querySelectorAll("[data-demo-cv]").forEach((btn) => {
    btn.addEventListener("click", () => {
      showToast("Replace this link with your PDF CV file in the repo!");
    });
  });

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  let toastTimer;
  function showToast(msg) {
    const t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }
})();
