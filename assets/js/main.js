(function () {
  "use strict";

  const config = window.SITE_CONFIG || {};

  // Calendly: upgrade the call-to-action links once a URL is set.
  if (config.calendlyUrl) {
    document.querySelectorAll("[data-book-call]").forEach((link) => {
      link.href = config.calendlyUrl;
      link.target = "_blank";
      link.rel = "noopener";
    });
    document.querySelectorAll("[data-needs-calendly]").forEach((el) => {
      el.hidden = false;
    });
  }

  // Mobile menu
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");
  if (toggle && nav) {
    const isOpen = () => toggle.getAttribute("aria-expanded") === "true";
    const setMenu = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      nav.classList.toggle("is-open", open);
    };
    toggle.addEventListener("click", () => setMenu(!isOpen()));
    nav.addEventListener("click", (e) => e.target.closest("a") && setMenu(false));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && isOpen()) {
        setMenu(false);
        toggle.focus();
      }
    });
    document.addEventListener("click", (e) => {
      if (isOpen() && !e.target.closest(".site-header")) setMenu(false);
    });
  }

  // Reveal on scroll
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        // Also show anything already scrolled past, e.g. after a jump link.
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }),
    { rootMargin: "0px 0px -8% 0px" },
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  // Contact form (Web3Forms)
  const form = document.querySelector("#contact-form");
  if (form) {
    const status = form.querySelector("[data-form-status]");
    const button = form.querySelector("button[type=submit]");
    const say = (text, isError) => {
      status.textContent = text;
      status.classList.toggle("text-red-700", Boolean(isError));
    };

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!config.web3formsKey) {
        say("This form isn't connected yet, so your message was not sent. Please check back soon.", true);
        return;
      }

      const data = Object.fromEntries(new FormData(form));
      data.access_key = config.web3formsKey;
      data.from_name = "ZonuLabs website";
      data.subject = `ZonuLabs website: ${data.topic}`;

      button.disabled = true;
      say("Sending…");
      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data),
        });
        const result = await response.json();
        if (!response.ok || !result.success) throw new Error(result.message);
        form.reset();
        say("Message sent. We'll reply to the email address you gave us.");
      } catch (error) {
        say("Your message wasn't sent. Check your connection and try again.", true);
      } finally {
        button.disabled = false;
      }
    });
  }
})();
