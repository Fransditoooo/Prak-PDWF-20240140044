const nameInput = document.getElementById("name");
const positionInput = document.getElementById("position");
const divisionInput = document.getElementById("division");
const employeeIdInput = document.getElementById("employeeId");
const phoneInput = document.getElementById("phone");
const photoInput = document.getElementById("photo");

const cardName = document.getElementById("cardName");
const cardPosition = document.getElementById("cardPosition");
const cardDivision = document.getElementById("cardDivision");
const cardEmployeeId = document.getElementById("cardEmployeeId");
const cardPhone = document.getElementById("cardPhone");
const previewPhoto = document.getElementById("previewPhoto");

nameInput.addEventListener("input", () => {
  cardName.textContent =
    nameInput.value || "Nama Karyawan";
});

positionInput.addEventListener("input", () => {
  cardPosition.textContent =
    positionInput.value || "Jabatan";
});

divisionInput.addEventListener("input", () => {
  cardDivision.textContent =
    divisionInput.value || "Creative Team";
});

employeeIdInput.addEventListener("input", () => {
  cardEmployeeId.textContent =
    employeeIdInput.value || "EMP-0000";
});

phoneInput.addEventListener("input", () => {
  cardPhone.textContent =
    phoneInput.value || "+62xxxxxxxx";
});

photoInput.addEventListener("change", (e) => {

  const file = e.target.files[0];

  if (file) {
    const reader = new FileReader();

    reader.onload = function(event) {
      previewPhoto.src = event.target.result;
    };

    reader.readAsDataURL(file);
  }

});

document
  .getElementById("downloadBtn")
  .addEventListener("click", () => {

    html2canvas(document.getElementById("idCard"))
      .then(canvas => {

        const link = document.createElement("a");

        link.download = "office-id-card.png";
        link.href = canvas.toDataURL();

        link.click();

      });

  });