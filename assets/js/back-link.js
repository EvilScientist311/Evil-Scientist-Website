(function () {
  "use strict";

  document.addEventListener("click", function (event) {
    var link = event.target.closest("[data-back-link]");
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    var referrer = document.referrer && new URL(document.referrer);
    if (link.dataset.backLink === "physics") {
      if (window.navigation?.currentEntry) {
        var previous = window.navigation.entries().slice(0, window.navigation.currentEntry.index)
          .reverse().find(function (entry) {
            return !entry.url || new URL(entry.url).pathname !== location.pathname;
          });
        if (previous?.url && new URL(previous.url).origin === link.origin && new URL(previous.url).pathname === link.pathname) {
          event.preventDefault();
          window.navigation.traverseTo(previous.key);
        }
        return;
      }
      if (!referrer || referrer.pathname !== link.pathname || location.hash) return;
    }

    var internal = referrer && referrer.origin === location.origin && referrer.pathname.startsWith(document.querySelector(".mobile-home").pathname);
    if (window.history.length > 1 && (window.history.state?.siteNavigation || internal)) {
      event.preventDefault();
      window.history.back();
    }
  });
})();
