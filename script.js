document.getElementById("year").textContent = new Date().getFullYear();

const form = document.querySelector(".form");
const statusEl = document.getElementById("form-status");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const btn = form.querySelector("button");
  btn.disabled = true;
  btn.textContent = "Sending...";
  statusEl.textContent = "";

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(form),
      signal: controller.signal,
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.message);
    form.reset();
    statusEl.textContent = "Thanks! Your message has been sent.";
  } catch (err) {
    statusEl.textContent =
      "Could not send. Please email me at shubhrazope@gmail.com instead.";
  } finally {
    clearTimeout(timer);
    btn.disabled = false;
    btn.textContent = "Send message";
  }
});
