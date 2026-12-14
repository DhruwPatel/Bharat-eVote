/* Set a new password from the reset email link */
(async function () {
  const form = document.getElementById("resetForm");
  const errorBox = document.getElementById("rpError");
  const successBox = document.getElementById("rpSuccess");
  const blockedBox = document.getElementById("rpBlocked");
  const sub = document.getElementById("rpSub");

  document.querySelectorAll("#authMark, #authMarkMobile").forEach((el) => (el.innerHTML = window.BRAND_MARK_SVG));

  await DB.init();
  UI.icons();

  const showError = (msg) => { errorBox.textContent = msg; errorBox.hidden = false; };
  const busy = (on) => {
    const btn = document.getElementById("rpSubmit");
    btn.disabled = on;
    if (on) { btn.dataset.label = btn.textContent; btn.textContent = "Saving…"; }
    else if (btn.dataset.label) btn.textContent = btn.dataset.label;
  };

  let ready = false;
  try {
    ready = await DB.hasResetSession();
  } catch (_) { ready = false; }

  if (!ready) {
    form.hidden = true;
    successBox.hidden = true;
    blockedBox.hidden = false;
    sub.textContent = "Open the link from your reset email in this browser, or request a new link.";
    return;
  }

  form.hidden = false;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    errorBox.hidden = true;
    const pass = document.getElementById("rpPassword").value;
    const confirm = document.getElementById("rpConfirm").value;
    if (pass.length < 8) return showError("Use a password of at least 8 characters.");
    if (pass !== confirm) return showError("The passwords do not match.");
    busy(true);
    try {
      await DB.setNewPassword(pass);
      form.hidden = true;
      blockedBox.hidden = true;
      successBox.hidden = false;
      sub.textContent = "You can now sign in with your new password.";
      setTimeout(() => (location.href = "login.html"), 1600);
    } catch (ex) {
      showError(ex.message);
      busy(false);
    }
  });
})();
