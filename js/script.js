const API_KEY = "IfrvL1AFWW0sRg";

const captureBtn = document.getElementById("captureBtn");
const clearBtn = document.getElementById("clearBtn");
const urlInput = document.getElementById("urlInput");
const fullpageToggle = document.getElementById("fullpageToggle");

const status = document.getElementById("status");
const resultSection = document.getElementById("result");
const screenshotImg = document.getElementById("screenshotImg");
const loader = document.getElementById("loader");
const downloadBtn = document.getElementById("downloadBtn");

function setStatus(text, isError = false) {
  status.textContent = text;
  status.className = isError
    ? "mt-4 text-sm text-red-600"
    : "mt-4 text-sm text-gray-600";
}

captureBtn.addEventListener("click", () => {
  const url = urlInput.value.trim();
  if (!url) {
    setStatus("Please enter a valid URL first", true);
    return;
  }

  setStatus("Generating screenshot...");
  resultSection.classList.remove("hidden");
  screenshotImg.classList.add("hidden");
  loader.classList.remove("hidden");
  downloadBtn.classList.add("hidden");

  const endpoint = `https://api.screenshotone.com/take?url=${encodeURIComponent(
    url
  )}&access_key=${API_KEY}&full_page=${
    fullpageToggle.checked ? "true" : "false"
  }`;

  const img = new Image();
  img.src = endpoint;
  img.alt = "screenshot preview";

  img.onload = () => {
    screenshotImg.src = endpoint;
    screenshotImg.classList.remove("hidden");
    loader.classList.add("hidden");
    downloadBtn.classList.remove("hidden");
    setStatus("Screenshot generated successfully!");
  };

  img.onerror = () => {
    loader.classList.add("hidden");
    setStatus("Error loading screenshot", true);
  };
});

clearBtn.addEventListener("click", () => {
  resultSection.classList.add("hidden");
  screenshotImg.src = "";
  screenshotImg.classList.add("hidden");
  loader.classList.add("hidden");
  downloadBtn.classList.add("hidden");
  setStatus("");
});

downloadBtn.addEventListener("click", () => {
  window.open(screenshotImg.src, "_blank");
});
