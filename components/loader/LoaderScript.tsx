export default function LoaderScript() {
  const script = `
    (function () {
      var root = document.documentElement;
      var STORAGE_KEY = "portfolio-intro-played";

      function applyResolvedState(persistPlayed) {
        if (window.__portfolioLoaderFailsafe) {
          window.clearTimeout(window.__portfolioLoaderFailsafe);
          window.__portfolioLoaderFailsafe = undefined;
        }

        if (persistPlayed) {
          try {
            window.sessionStorage.setItem(STORAGE_KEY, "1");
          } catch (e) {}
        }

        var wasReady = root.getAttribute("data-ready") === "true";
        var wasComplete = root.getAttribute("data-loader-complete") === "true";

        root.removeAttribute("data-loader");
        root.setAttribute("data-ready", "true");
        root.setAttribute("data-loader-complete", "true");

        var shell = document.getElementById("site-shell");
        if (shell) {
          shell.removeAttribute("inert");
        }

        if (!wasReady) {
          window.dispatchEvent(new Event("app:ready"));
        }
        if (!wasComplete) {
          window.dispatchEvent(new Event("app:loader-complete"));
        }
      }

      window.__portfolioLoaderEmergencyComplete = function () {
        if (root.getAttribute("data-loader-complete") !== "true") {
          applyResolvedState(true);
        }
      };

      window.addEventListener("pageshow", function (event) {
        if (event.persisted && root.getAttribute("data-loader") === "active") {
          applyResolvedState(false);
        }
      });

      try {
        var path = window.location.pathname || "/";
        var isHome = path === "/" || path === "";
        var hasHash = Boolean(window.location.hash && window.location.hash.length > 1);
        var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        var navEntries =
          typeof performance !== "undefined" && performance.getEntriesByType
            ? performance.getEntriesByType("navigation")
            : [];
        var isBackForward =
          navEntries.length > 0 && navEntries[0].type === "back_forward";

        var storageAvailable = false;
        var alreadyPlayed = false;
        try {
          var probeKey = "__portfolio_storage_probe__";
          window.sessionStorage.setItem(probeKey, "1");
          window.sessionStorage.removeItem(probeKey);
          storageAvailable = true;
          alreadyPlayed = window.sessionStorage.getItem(STORAGE_KEY) === "1";
        } catch (storageErr) {
          storageAvailable = false;
        }

        if (
          !isHome ||
          hasHash ||
          reducedMotion ||
          isBackForward ||
          !storageAvailable ||
          alreadyPlayed
        ) {
          applyResolvedState(false);
          return;
        }

        root.setAttribute("data-loader", "active");
        root.setAttribute("data-ready", "false");
        root.setAttribute("data-loader-complete", "false");

        try {
          window.scrollTo(0, 0);
        } catch (scrollErr) {}

        window.__portfolioLoaderFailsafe = window.setTimeout(function () {
          window.__portfolioLoaderEmergencyComplete();
        }, 4000);
      } catch (err) {
        applyResolvedState(false);
      }
    })();
  `;

  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}