document.querySelectorAll(".author__flip").forEach(async (button) => {
  const [front, back] = button.parentElement.querySelectorAll("img");

  // Keep the travel photo visible until both sides are ready to paint.
  try {
    await Promise.all([front.decode(), back.decode()]);
  } catch {
    return;
  }

  button.addEventListener("click", () => {
    const showBack = button.getAttribute("aria-pressed") !== "true";
    button.setAttribute("aria-pressed", String(showBack));
    front.setAttribute("aria-hidden", String(showBack));
    back.setAttribute("aria-hidden", String(!showBack));
  });
  button.hidden = false;
});
