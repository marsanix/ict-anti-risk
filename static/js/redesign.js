(() => {
    const root = document.documentElement,
      toggle = document.getElementById("themeToggle");
    const $ = (id) => document.getElementById(id);
    function sync() {
      const dark = root.dataset.theme === "dark";
      toggle.setAttribute("aria-pressed", String(dark));
      toggle.querySelector("i").className =
        "fa-solid " + (dark ? "fa-sun" : "fa-moon");
      toggle.querySelector("span").textContent = dark
        ? "Mode terang"
        : "Mode gelap";
    }
    toggle.addEventListener("click", () => {
      root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
      try {
        localStorage.setItem("raksana-theme", root.dataset.theme);
      } catch {}
      sync();
    });
    sync();
    const result = $("resultsCard"),
      actions = $("actionResults"),
      advanced = $("advancedResults");
    $("resetBtn").addEventListener("click", () => {
      actions.open = true;
      advanced.open = false;
    });
    document.addEventListener("DOMContentLoaded", () => {
      const tabs = [...document.querySelectorAll(".nav-tab")];
      function syncNav() {
        tabs.forEach((tab) => {
          if (tab.classList.contains("active"))
            tab.setAttribute("aria-current", "page");
          else tab.removeAttribute("aria-current");
        });
      }
      tabs.forEach((tab) =>
        tab.addEventListener("click", () => {
          syncNav();
          window.scrollTo(0, 0);
        }),
      );
      syncNav();
    });
    new MutationObserver(() => {
      if (result.style.display !== "none") {
        actions.open = true;
        advanced.open = false;
      }
    }).observe(result, { attributes: true, attributeFilter: ["style"] });
    let printState = null;
    window.addEventListener("beforeprint", () => {
      printState = [actions.open, advanced.open];
      actions.open = advanced.open = true;
    });
    window.addEventListener("afterprint", () => {
      if (printState) {
        [actions.open, advanced.open] = printState;
        printState = null;
      }
    });
    const icons = {
      "🚨": "triangle-exclamation",
      "⚠️": "triangle-exclamation",
      "⚠": "triangle-exclamation",
      "🛡️": "shield-halved",
      "🛡": "shield-halved",
      "⏳": "spinner",
      "⚡": "magnifying-glass",
      "❌": "circle-xmark",
      "✓": "check",
      "▸": "chevron-right",
    };
    const pattern = new RegExp("(" + Object.keys(icons).join("|") + ")", "gu");
    function normalize(el) {
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT),
        nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      for (const node of nodes) {
        const parts = node.data.split(pattern);
        if (parts.length === 1) continue;
        const frag = document.createDocumentFragment();
        for (const part of parts) {
          if (icons[part]) {
            const i = document.createElement("i");
            i.className = "fa-solid fa-" + icons[part];
            i.setAttribute("aria-hidden", "true");
            frag.append(i);
          } else frag.append(document.createTextNode(part));
        }
        node.replaceWith(frag);
      }
    }
    for (const id of [
      "riskLevelIcon",
      "analyzeBtn",
      "toastNotification",
      "indicatorsList",
      "recommendationsList",
    ]) {
      const el = $(id);
      const config = { childList: true, subtree: true, characterData: true };
      const update = () => {
        normalize(el);
        if (id === "analyzeBtn" && !el.disabled) {
          el.replaceChildren();
          const i = document.createElement("i");
          i.className = "fa-solid fa-magnifying-glass";
          i.setAttribute("aria-hidden", "true");
          el.append(i, " Periksa pesan");
        }
        if (
          id === "riskLevelIcon" &&
          $("riskLevelBadge").textContent === "RENDAH (AMAN)"
        )
          $("riskLevelBadge").textContent = "RISIKO RENDAH";
      };
      const observer = new MutationObserver(() => {
        observer.disconnect();
        update();
        observer.observe(el, config);
      });
      update();
      observer.observe(el, config);
    }
  })();
  