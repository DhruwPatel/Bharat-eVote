/* Supabase can send a password reset link back to the home or sign-in page
   when the reset page is not on the Redirect URLs allow list. Forward any
   recovery link to reset-password.html and keep its tokens. Runs in <head>
   before the page scripts so the page does not sign the user in first. */
(function () {
  if (/\/reset-password\.html$/.test(location.pathname)) return;
  var h = location.hash || "";
  var q = location.search || "";
  var both = h + "&" + q;
  var recovery =
    /(?:^|[#&?])type=recovery(?:&|$)/.test(both) ||
    (/access_token=/.test(h) && /refresh_token=/.test(h)) ||
    /error_code=otp_expired/.test(both);
  if (!recovery) return;
  location.replace("reset-password.html" + q + h);
})();
