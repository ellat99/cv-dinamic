document.getElementById("download-btn").addEventListener("click", () => {
  window.print();
});

function formatTextarea(idInput, idPreview) {
  const value = document.getElementById(idInput).value.trim();

  if (!value) {
    document.getElementById(idPreview).innerHTML = "-";
    return;
  }
  const blocks = value.split(/\n\s*\n/);

  let html = "";

  blocks.forEach(block => {
    const lines = block.split("\n").filter(line => line.trim() !== "");
    if (lines.length > 0) {
      // prima linie = titlu (h3)
      html += `<h4>${lines[0]}</h4>`;
      // restul = paragrafe (p)
      if (lines.length > 1) {
        html += lines.slice(1).map(line => `<p>${line}</p>`).join("");
      }
    }
  });

  document.getElementById(idPreview).innerHTML = html;
}


// Actualizare preview și salvare localStorage
function updatePreview() {
  // Nume
  const nameVal = document.getElementById("name").value || "-";
  document.getElementById("cv-name-right").innerText = nameVal;

  // Date personale
  document.getElementById("cv-email").innerText = document.getElementById("email").value || "-";
  document.getElementById("cv-phone").innerText = document.getElementById("phone").value || "-";
  document.getElementById("cv-address").innerText = document.getElementById("address").value || "-";

  // Experiență, educație, competențe
  formatTextarea("experience", "cv-experience");
  formatTextarea("education", "cv-education");
  formatTextarea("skills", "cv-skills");

  // Salvare în localStorage
  document.querySelectorAll("input, textarea").forEach(el => {
    if(el.type !== "file") {
      localStorage.setItem(el.id, el.value);
    }
  });
}

// Încarcă datele din localStorage și inițializează evenimentele
window.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("input, textarea").forEach(el => {
    if(el.type !== "file" && localStorage.getItem(el.id)) {
      el.value = localStorage.getItem(el.id);
    }
    el.addEventListener("input", updatePreview);
  });

  // Încarcă fotografia salvată
  const savedPhoto = localStorage.getItem("photo");
  if(savedPhoto){
    const img = document.getElementById("cv-photo");
    img.src = savedPhoto;
    img.style.display = "block";
  }

  updatePreview(); // apel inițial
});

// Upload fotografie
document.getElementById("photo").addEventListener("change", function() {
  const file = this.files[0];
  if(file){
    const reader = new FileReader();
    reader.onload = function(e){
      const img = document.getElementById("cv-photo");
      img.src = e.target.result;
      img.style.display = "block";
      localStorage.setItem("photo", e.target.result);
    }
    reader.readAsDataURL(file);
  }
});
