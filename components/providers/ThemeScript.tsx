export default function ThemeScript() {
  const script = `
    (function () {
      try {
        var stored = localStorage.getItem("portfolio-theme");
        var theme =
          stored === "bone" || stored === "graphite"
            ? stored
            : window.matchMedia("(prefers-color-scheme: light)").matches
              ? "bone"
              : "graphite";
        document.documentElement.setAttribute("data-theme", theme);
        document.documentElement.style.colorScheme =
          theme === "bone" ? "light" : "dark";
      } catch (e) {
        document.documentElement.setAttribute("data-theme", "graphite");
        document.documentElement.style.colorScheme = "dark";
      }
    })();
  `;

  return (
    <script
      dangerouslySetInnerHTML={{ __html: script }}
    />
  );
}