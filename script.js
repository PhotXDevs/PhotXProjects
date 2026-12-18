const APP_NAME = "PhotX";
const APP_VERSION = "1.0.0";
const APK_FILE = "PhotX.apk";

document.addEventListener("DOMContentLoaded", () => {

  const versionElement =
    document.getElementById("appVersion");

  const downloadButtons =
    document.querySelectorAll(".download-btn");

  if (versionElement) {
    versionElement.textContent = APP_VERSION;
  }

  downloadButtons.forEach(button => {
    button.href = APK_FILE;
    button.setAttribute("download", APK_FILE);
  });

});