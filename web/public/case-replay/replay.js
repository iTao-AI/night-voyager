const steps = Array.from(document.querySelectorAll(".step"));
const navigation = document.querySelectorAll(".progress a");
const locationUrl = new URL(window.location.href);
const english = locationUrl.searchParams.get("lang") === "en";

if (english) {
  document.documentElement.lang = "en";
  document.querySelectorAll("[data-en]").forEach((element) => {
    element.textContent = element.dataset.en;
  });
  document.querySelectorAll("[data-en-label]").forEach((element) => {
    element.setAttribute("aria-label", element.dataset.enLabel);
  });
  document.querySelectorAll("[data-en-alt]").forEach((element) => {
    element.alt = element.dataset.enAlt;
  });
}

const localeLink = document.querySelector("#locale");
localeLink.lang = english ? "zh-CN" : "en";
localeLink.hreflang = localeLink.lang;

function showCurrentStep(moveFocus = false) {
  const requestedStep = steps.find(({ id }) => window.location.hash === `#${id}`);
  const current = requestedStep ?? steps[0];
  steps.forEach((step) => {
    step.hidden = step !== current;
  });
  navigation.forEach((link) => {
    if (link.hash === `#${current.id}`) {
      link.setAttribute("aria-current", "step");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  const localeUrl = new URL(window.location.href);
  if (english) {
    localeUrl.searchParams.delete("lang");
  } else {
    localeUrl.searchParams.set("lang", "en");
  }
  localeLink.href = localeUrl.href;

  if (requestedStep || moveFocus) {
    const focusHeading = () => {
      current.querySelector("h2").focus({ preventScroll: true });
      current.scrollIntoView({ block: "nearest" });
    };
    focusHeading();

    // A native fragment jump during load can return focus to the body.
    if (document.readyState !== "complete") {
      window.addEventListener("load", () => {
        if (!current.hidden && document.activeElement === document.body) focusHeading();
      }, { once: true });
    }
  }
}

showCurrentStep();
window.addEventListener("hashchange", () => showCurrentStep(true));
