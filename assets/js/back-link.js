(function () {
  "use strict";

  document.addEventListener("click", function (event) {
    var link = event.target.closest("[data-back-link]");
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    var referrer = document.referrer && new URL(document.referrer);
    var internal = referrer && referrer.origin === location.origin && referrer.pathname.startsWith(document.querySelector(".mobile-home").pathname);
    if (window.history.length > 1 && (window.history.state?.siteNavigation || internal)) {
      event.preventDefault();
      window.history.back();
    }
  });
})();
