// Sends phones straight to their store; anything else stays on the page and picks a store button.
(function () {
  var APP_STORE = "https://apps.apple.com/in/app/id6836234045";
  var PLAY = "https://play.google.com/store/apps/details?id=tech.innocentrix.vaultrix";
  var ua = navigator.userAgent || "";
  // iPadOS 13+ reports a Mac user agent; touch support tells it apart from a real Mac.
  var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  if (ios) location.replace(APP_STORE);
  else if (/Android/i.test(ua)) location.replace(PLAY);
})();
