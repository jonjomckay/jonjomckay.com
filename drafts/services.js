const options = document.querySelector("#estimate-options");
const price = document.querySelector("#estimate-range");
const scope = document.querySelector("#estimate-scope");
const form = document.querySelector("#enquiry-form");
const include = document.querySelector("#include-estimate");
const preview = document.querySelector("#enquiry-preview");
const summary = document.querySelector("#enquiry-summary");
const status = document.querySelector("#enquiry-status");
const submit = form.querySelector('button[type="submit"]');

const isPublicSite = location.protocol === "https:" &&
  ["jonjomckay.com", "www.jonjomckay.com"].includes(location.hostname);
const endpoint = isPublicSite ? "https://formspree.io/f/xyejejjz" : null;

if (endpoint) {
  document.querySelector("#enquiry-note").hidden = true;
  submit.textContent = "Send enquiry";
}

if (options) {
  const size = document.querySelector("#project-size");
  const addOns = [...options.querySelectorAll('input[type="checkbox"]')];
  const attach = document.querySelector("#attach-estimate");
  const attachment = include.querySelector("input");
  const includedRange = document.querySelector("#included-range");
  const pounds = new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: 0,
  });

  function updateEstimate() {
    const project = size.selectedOptions[0];
    const selected = addOns.filter((option) => option.checked);
    let low = Number(project.dataset.low);
    let high = Number(project.dataset.high);

    for (const option of selected) {
      low += Number(option.dataset.low);
      high += Number(option.dataset.high);
    }

    scope.textContent = [project.text, ...selected.map((option) => option.value)].join(" + ");
    price.textContent = `${pounds.format(low)}–${pounds.format(high)}`;
    includedRange.textContent = price.textContent;
  }

  options.addEventListener("change", updateEstimate);
  attach.addEventListener("click", () => {
    include.hidden = false;
    attachment.checked = true;
  });
  updateEstimate();
  options.hidden = false;
  attach.hidden = false;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (submit.disabled) return;

  const details = new FormData(form);
  const budgets = [];
  for (const [field, label] of [
    ["upfront_budget", "Upfront budget"],
    ["monthly_budget", "Monthly budget"],
  ]) {
    const value = details.get(field)?.trim();
    if (value) {
      details.set(field, value);
      budgets.push(`${label}: ${value}`);
    } else {
      details.delete(field);
    }
  }

  if (details.has("include-estimate")) {
    details.delete("include-estimate");
    details.set("scope", scope.textContent);
    details.set("estimate", price.textContent);
  }

  if (endpoint) {
    details.set("service", form.dataset.service);

    submit.disabled = true;
    status.textContent = "Sending your enquiry…";
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: details,
        redirect: "error",
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw new Error("Enquiry not accepted");

      form.reset();
      if (include) include.hidden = true;
      status.textContent = "Thanks, your enquiry has been sent.";
    } catch {
      status.textContent = "I couldn’t confirm your enquiry was sent. Try again or use the email link.";
    } finally {
      submit.disabled = false;
    }
    return;
  }

  const lines = [
    `${details.get("name")} (${details.get("email")})`,
  ];
  if (details.get("type")) {
    lines.push(`Project: ${details.get("type")}`);
  }
  lines.push(details.get("message"));
  if (budgets.length) {
    lines.push(budgets.join("\n"));
  }

  if (details.has("estimate")) {
    lines.push(`Estimate: ${details.get("estimate")}\n${details.get("scope")}`);
  }

  summary.textContent = lines.join("\n\n");
  preview.hidden = false;
  preview.focus();
});

form.hidden = false;

const viewer = document.querySelector("#example-viewer");

if (viewer) {
  const title = viewer.querySelector("#viewer-title");
  const frame = viewer.querySelector(".viewer-frame");
  const shot = frame.querySelector("img");
  const viewButtons = [...viewer.querySelectorAll("button[data-view]")];
  const narrowScreen = matchMedia("(max-width: 40rem)");
  const motionAllowed = matchMedia("(prefers-reduced-motion: no-preference)");
  const loading = new Map();
  let example;
  let switchCount = 0;

  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const startView = () => (narrowScreen.matches ? "phone" : "desktop");

  // Fetch and decode a screenshot once, so it can appear without a blank frame.
  function load(url) {
    if (!loading.has(url)) {
      const image = new Image();
      image.src = url;
      loading.set(url, image.decode().catch(() => {}));
    }
    return loading.get(url);
  }

  const loadsWithin = (url, ms) =>
    Promise.race([load(url).then(() => true), wait(ms).then(() => false)]);

  function showView(view) {
    const [width, height] = example.dataset[`${view}Size`].split("x");
    shot.src = example.dataset[view];
    shot.width = width;
    shot.height = height;
    shot.alt = `The whole ${example.dataset.title} page at ${view} width`;
    frame.dataset.view = view;
    if (shot.complete) frame.removeAttribute("aria-busy");
    else frame.setAttribute("aria-busy", "true");
    frame.scrollTop = 0;
  }

  function pressButton(view) {
    for (const button of viewButtons) {
      button.setAttribute("aria-pressed", String(button.dataset.view === view));
    }
  }

  async function openViewer(link) {
    example = link.closest("[data-title]");
    title.textContent = example.dataset.title;
    const view = startView();
    const thumbnail = example.querySelector(".service-cover img");
    const open = () => {
      pressButton(view);
      showView(view);
      viewer.showModal();
      frame.scrollTop = 0;
    };

    // On wide screens the screenshot grows into the viewer. Its top matches the
    // top of the full-page image, so the two line up during the move.
    const morph = document.startViewTransition && motionAllowed.matches &&
      view === "desktop" && await loadsWithin(example.dataset.desktop, 300);

    if (morph) {
      thumbnail.style.viewTransitionName = "example-shot";
      viewer.classList.add("is-morphing");
      const transition = document.startViewTransition(async () => {
        thumbnail.style.viewTransitionName = "";
        frame.style.viewTransitionName = "example-shot";
        open();
        await Promise.race([shot.decode().catch(() => {}), wait(200)]);
      });
      transition.finished.finally(() => {
        frame.style.viewTransitionName = "";
        viewer.classList.remove("is-morphing");
      });
    } else {
      open();
    }

    load(example.dataset[view === "desktop" ? "phone" : "desktop"]);
  }

  async function switchView(view) {
    if (view === frame.dataset.view) return;
    const thisSwitch = ++switchCount;
    pressButton(view);
    const url = example.dataset[view];
    load(url);

    if (!motionAllowed.matches) {
      showView(view);
      return;
    }

    const fadeOut = shot.animate(
      [{ opacity: 1 }, { opacity: 0, transform: "translateY(0.5rem)" }],
      { duration: 140, easing: "ease-in", fill: "forwards" },
    );
    await Promise.all([fadeOut.finished.catch(() => {}), loadsWithin(url, 1500)]);
    if (thisSwitch !== switchCount) return;

    showView(view);
    await Promise.race([shot.decode().catch(() => {}), wait(200)]);
    fadeOut.cancel();
    shot.animate(
      [{ opacity: 0, transform: "translateY(0.5rem)" }, { opacity: 1, transform: "none" }],
      { duration: 240, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)" },
    );
  }

  for (const done of ["load", "error"]) {
    shot.addEventListener(done, () => frame.removeAttribute("aria-busy"));
  }

  function preload(event) {
    const link = event.target.closest?.("a[data-viewer]");
    if (link) load(link.closest("[data-title]").dataset[startView()]);
  }

  document.addEventListener("pointerover", preload);
  document.addEventListener("focusin", preload);

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-viewer]");
    if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (!viewer.open) openViewer(link);
  });

  for (const button of viewButtons) {
    button.addEventListener("click", () => switchView(button.dataset.view));
  }

  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) viewer.close();
  });
}
