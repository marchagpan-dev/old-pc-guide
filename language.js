/* Keep language choice in this tab while linking to canonical locale paths. */
(function () {
  "use strict";

  const routes = {
    "/": { en: "/", it: "/it/" },
    "/lm-studio-old-pc/": { en: "/lm-studio-old-pc/", it: "/it/lm-studio-pc-vecchio/" },
    "/linux-old-pcs/": { en: "/linux-old-pcs/", it: "/it/linux-per-pc-datati/" },
    "/best-local-ai-models/": { en: "/best-local-ai-models/", it: "/it/migliori-modelli-ai-locali/" },
    "/ollama-vs-lm-studio/": { en: "/ollama-vs-lm-studio/", it: "/it/ollama-vs-lm-studio/" },
    "/about/": { en: "/about/", it: "/it/chi-siamo/" },
    "/privacy-policy/": { en: "/privacy-policy/", it: "/it/privacy-policy/" },
    "/methodology/": { en: "/methodology/", it: "/it/metodo-stime/" }
  };
  const englishToItalian = Object.fromEntries(
    Object.values(routes).map(route => [route.en, route.it])
  );
  const italianToEnglish = Object.fromEntries(
    Object.values(routes).map(route => [route.it, route.en])
  );
  const preferenceKey = "oldpcguide-language";
  const isLanguage = value => value === "it" || value === "en";

  function normalizePath(path) {
    path = path.replace(/index\.html$/i, "");
    if (path === "" || path === "/") return "/";
    if (path === "/it") return "/it/";
    if (!path.endsWith("/") && (englishToItalian[path + "/"] || italianToEnglish[path + "/"])) {
      path += "/";
    }
    return path;
  }

  function routeForLanguage(path, language) {
    if (language === "it") return englishToItalian[path] || path;
    return italianToEnglish[path] || path;
  }

  function savePreference(language) {
    if (isLanguage(language)) window.sessionStorage.setItem(preferenceKey, language);
  }

  function cleanUrl(path, search, hash) {
    return path + search + hash;
  }

  const url = new URL(window.location.href);
  const requested = url.searchParams.get("lang");
  const requestedLanguage = isLanguage(requested) ? requested : null;
  if (url.searchParams.has("lang")) {
    url.searchParams.delete("lang");
    if (requestedLanguage) {
      savePreference(requestedLanguage);
      const currentPath = normalizePath(url.pathname);
      const targetPath = routeForLanguage(currentPath, requestedLanguage);
      if (targetPath !== currentPath) {
        window.location.replace(cleanUrl(targetPath, url.search, url.hash));
        return;
      }
    }
    window.history.replaceState(null, "", cleanUrl(url.pathname, url.search, url.hash));
  }

  let preferredLanguage = requestedLanguage || window.sessionStorage.getItem(preferenceKey);
  const currentPath = normalizePath(url.pathname);
  const isItalianPath = /^\/it(?:\/|$)/i.test(currentPath);

  if (!requestedLanguage && currentPath !== "/") {
    const pathLanguage = isItalianPath ? "it"
      : englishToItalian[currentPath] ? "en"
      : null;
    if (pathLanguage) preferredLanguage = pathLanguage;
  }
  if (preferredLanguage && (requestedLanguage || currentPath !== "/")) {
    savePreference(preferredLanguage);
  }

  if (!preferredLanguage && currentPath === "/") {
    const browserLanguage = (window.navigator.languages && window.navigator.languages[0])
      || window.navigator.language
      || "en";
    preferredLanguage = /^it(?:-|$)/i.test(browserLanguage) ? "it" : "en";
    savePreference(preferredLanguage);
  }

  if (currentPath === "/" && preferredLanguage === "it") {
    window.location.replace("/it/" + url.search + url.hash);
    return;
  }

  function localizeAnchor(anchor) {
    if (!anchor || anchor.hasAttribute("hreflang")) return;
    const destination = new URL(anchor.href, window.location.href);
    if (destination.origin !== window.location.origin) return;

    destination.searchParams.delete("lang");
    const destinationPath = normalizePath(destination.pathname);
    if (destinationPath === currentPath && destination.hash) {
      anchor.href = cleanUrl(destinationPath, destination.search, destination.hash);
      return;
    }
    destination.pathname = routeForLanguage(destinationPath, preferredLanguage);
    anchor.href = cleanUrl(destination.pathname, destination.search, destination.hash);
  }

  function localizeLinks() {
    document.querySelectorAll("a[href]").forEach(localizeAnchor);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", localizeLinks, { once: true });
  } else {
    localizeLinks();
  }

  document.addEventListener("click", function (event) {
    const anchor = event.target && event.target.closest
      ? event.target.closest("a[href][hreflang]")
      : null;
    if (!anchor) return;
    const language = anchor.getAttribute("hreflang");
    const destination = new URL(anchor.href, window.location.href);
    if (isLanguage(language) && destination.origin === window.location.origin) {
      savePreference(language);
    }
  }, true);
})();
