let header = document.querySelector("header");
const headerHTML = header.innerHTML;
function adjustHeader() {
  if (window.innerWidth < 768) {
    // Elementləri əvvəl götür
    let logo = document.querySelector(".logo");
    let supportBtn = document.querySelector(".support");
    let searchBarContainer = document.querySelector(".search-bar-container");

    // Elementlərin hamısı mövcuddursa davam et
    if (!logo || !supportBtn || !searchBarContainer) return;

    // Header-i təmizlə
    let header = document.querySelector("header");
    header.innerHTML = "";

    let topHeader = document.createElement("div");
    topHeader.className = "top-header";

    let bottomHeader = document.createElement("div");
    bottomHeader.className = "bottom-header";

    topHeader.appendChild(logo);
    topHeader.appendChild(supportBtn);

    bottomHeader.appendChild(searchBarContainer);

    header.appendChild(topHeader);
    header.appendChild(bottomHeader);
  } else {
    let header = document.querySelector("header");
    header.innerHTML = headerHTML;
  }
}

window.addEventListener("resize", adjustHeader);
document.addEventListener("DOMContentLoaded", adjustHeader);
//       })
