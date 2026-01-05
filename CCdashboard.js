const user = JSON.parse(localStorage.getItem("currentUser"));

if (!user) {
  alert("Please login first");
  window.location.href = "CClogin.html";
}

document.getElementById("usernameText").innerText = user.name;

// TRANSLATIONS
const translations = {
  en: {
    role: "ROLE: RESIDENT",
    reportIncident: "Report Safety Incident",
    reportCivic: "Report Civic Issue",
    viewAlerts: "View Alerts",
    communityPolls: "Community Polls",
    trackReports: "Track Submitted Reports",
    updateProfile: "Update Profile",
    logout: "Logout"
  },
  hi: {
    role: "भूमिका: निवासी",
    reportIncident: "सुरक्षा घटना की रिपोर्ट करें",
    reportCivic: "नागरिक समस्या की रिपोर्ट करें",
    viewAlerts: "सूचनाएं देखें",
    communityPolls: "सामुदायिक मतदान",
    trackReports: "रिपोर्ट की स्थिति देखें",
    updateProfile: "प्रोफ़ाइल अपडेट करें",
    logout: "लॉगआउट"
  },
  te: {
    role: "పాత్ర: నివాసితుడు",
    reportIncident: "భద్రతా ఘటన నివేదించండి",
    reportCivic: "పౌర సమస్య నివేదించండి",
    viewAlerts: "హెచ్చరికలు చూడండి",
    communityPolls: "సముదాయ పోల్స్",
    trackReports: "నివేదికలను ట్రాక్ చేయండి",
    updateProfile: "ప్రొఫైల్ నవీకరించండి",
    logout: "లాగ్ అవుట్"
  }
};

// LANGUAGE SWITCH
const languageSelect = document.getElementById("languageSelect");
const savedLang = localStorage.getItem("language") || "en";
languageSelect.value = savedLang;
applyLanguage(savedLang);

languageSelect.addEventListener("change", function () {
  localStorage.setItem("language", this.value);
  applyLanguage(this.value);
});

function applyLanguage(lang) {
  document.querySelectorAll("[data-key]").forEach(el => {
    el.innerText = translations[lang][el.dataset.key];
  });
}

// PROFILE DROPDOWN
const profileBtn = document.getElementById("profileBtn");
const dropdown = document.getElementById("profileDropdown");

profileBtn.addEventListener("click", e => {
  e.stopPropagation();
  dropdown.style.display =
    dropdown.style.display === "block" ? "none" : "block";
});

document.addEventListener("click", () => {
  dropdown.style.display = "none";
});

// ACTIONS
function updateProfile() {
  window.location.href = "CCProfile.html";
}

function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "CClogin.html";
}
