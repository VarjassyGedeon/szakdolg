let pdfTableGlobal = [];
let pdfSubjectsGlobal = [];
let currentEditingKod = null;
let selectedSubjects = [];
let approvedEquivalencies = {};

// -------------------- LOAD SZAKOK --------------------
async function loadSzakok() {
  const select = document.getElementById("szakSelect");
  const res = await fetch("http://localhost:8080/api/v1/szak");
  const szakok = await res.json();

  select.innerHTML = "";

  szakok.forEach(s => {
    const opt = document.createElement("option");
    opt.value = s.id;
    opt.textContent = s.nev;
    select.appendChild(opt);
  });
}

// -------------------- UPLOAD PDF --------------------
async function uploadPdf() {
  const fileInput = document.getElementById("pdfFile");
  const szakId = document.getElementById("szakSelect").value;
  const resultDiv = document.getElementById("pdf-result");
  const tableBody = document.querySelector("#pdf-table tbody");

  if (!fileInput.files.length || !szakId) {
    resultDiv.textContent = "Válassz szakot és PDF fájlt!";
    return;
  }

  const formData = new FormData();
  formData.append("file", fileInput.files[0]);

  resultDiv.textContent = "Feldolgozás...";
  tableBody.innerHTML = "";

  try {
    const res = await fetch(
      `http://localhost:8080/api/v1/pdf/extract-links/${szakId}`,
      { method: "POST", body: formData }
    );

    const data = await res.json();

    pdfTableGlobal = data.rows;
    pdfSubjectsGlobal = data.allPdfSubjects || [];

    let html = "";

    pdfTableGlobal.forEach(row => {

      const subjectsHtml =
        row.matchedSubjects?.length
          ? row.matchedSubjects
              .map(code => {
                const sub = pdfSubjectsGlobal.find(s => s.code === code);
                return sub ? `${sub.code} (${sub.grade})` : code;
              })
              .join(" + ")
          : "-";

      html += `
        <tr>
          <td>${row.tantargyKod}</td>
          <td id="subjects-${row.tantargyKod}">
            ${subjectsHtml}
          </td>
          <td>
            <button class="btn btn-sm btn-warning"
              onclick="editRow('${row.tantargyKod}')">
              Edit
            </button>
          </td>
        </tr>
      `;
    });

    tableBody.innerHTML = html;
    resultDiv.textContent = "Kész!";

  } catch (err) {
    resultDiv.textContent = "Hiba: " + err.message;
  }
}

// -------------------- EDIT MODAL --------------------
function editRow(kod) {
  currentEditingKod = kod;

  selectedSubjects = approvedEquivalencies[kod]
    ? [...approvedEquivalencies[kod]]
    : [];

  const body = document.getElementById("pdfModalBody");
  body.innerHTML = "";

  pdfSubjectsGlobal.forEach(sub => {

    const checked = selectedSubjects.includes(sub.code) ? "checked" : "";

    body.innerHTML += `
      <tr>
        <td>
          <input type="checkbox"
                 value="${sub.code}"
                 onchange="toggleSubject(this)"
                 ${checked}>
        </td>
        <td>${sub.code}</td>
        <td>${sub.name}</td>
        <td>${sub.grade}</td>
      </tr>
    `;
  });

  new bootstrap.Modal(
    document.getElementById("pdfSelectModal")
  ).show();
}

// -------------------- TOGGLE --------------------
function toggleSubject(cb) {
  const value = cb.value;

  if (cb.checked) {
    if (!selectedSubjects.includes(value)) {
      selectedSubjects.push(value);
    }
  } else {
    selectedSubjects = selectedSubjects.filter(s => s !== value);
  }
}

// -------------------- SAVE --------------------
function saveSelectedPdfSubjects() {

  const targetKod = currentEditingKod;

  if (!targetKod) return;

  approvedEquivalencies[targetKod] = [...selectedSubjects];

  const cell = document.getElementById(`subjects-${targetKod}`);

  cell.innerHTML = selectedSubjects.length
    ? selectedSubjects.join(" + ")
    : "-";

  bootstrap.Modal.getInstance(
    document.getElementById("pdfSelectModal")
  ).hide();
}
//-----------Export---------------
function exportPdf() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  doc.setFontSize(14);
  doc.text("Kreditátvitel - Szak vs PDF megfeleltetés", 14, 15);

  const rows = [];

  pdfTableGlobal.forEach(row => {
    const szakKod = row.tantargyKod;

    const matched = approvedEquivalencies[szakKod]
      || row.matchedSubjects
      || [];

    const matchedText = matched.length ? matched.join(" + ") : "-";

    rows.push([
      szakKod,
      matchedText
    ]);
  });

  doc.autoTable({
    head: [["Szak tantárgy", "PDF megfeleltetés"]],
    body: rows,
    startY: 25
  });

  doc.save("kreditatvitel_export.pdf");
}

// -------------------- INIT --------------------
document.addEventListener("DOMContentLoaded", loadSzakok);