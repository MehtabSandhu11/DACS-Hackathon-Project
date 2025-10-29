// SOS Alert Simulation (your existing functionality)
document.getElementById("sosButton").addEventListener("click", async () => {
  const alertMessage = document.getElementById("alertMessage");
  alertMessage.textContent = "Sending SOS alert...";

  setTimeout(() => {
    alertMessage.textContent = "✅ SOS alert simulated successfully!";
  }, 1500);
});

// Responsive Navbar Toggle
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navLinks.classList.toggle("active");
});

// Auto-close menu when a link is clicked
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navLinks.classList.remove("active");
  });
});

const sheetName = 'Sheet1';
const scriptProp = PropertiesService.getScriptProperties();

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(sheetName);
  sheet.appendRow([new Date(), data.name, data.email, data.items, data.message]);
  return ContentService.createTextOutput('Success');
}

