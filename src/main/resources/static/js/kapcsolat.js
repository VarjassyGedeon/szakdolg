async function fetchKapcsolatok() {
  try {
    const response = await fetch('http://localhost:8080/api/v1/kapcsolat/rules');
    if (!response.ok) throw new Error(`HTTP hiba: ${response.status}`);

    const rules = await response.json();
    const list = document.getElementById('kapcsolat-list');
    list.innerHTML = '';

    if (rules.length === 0) {
      list.innerHTML = '<li class="list-group-item">Nincs kapcsolat.</li>';
      return;
    }

    rules.forEach(rule => {
      const li = document.createElement('li');
      li.className = 'list-group-item';

      li.textContent = `${rule.target} = ${rule.subjects.join(' + ')}`;

      list.appendChild(li);
    });

  } catch (error) {
    document.getElementById('kapcsolat-list').innerHTML =
      `<li class="list-group-item text-danger">Nem sikerült betölteni: ${error.message}</li>`;
  }
}

async function addKapcsolatRule() {
  const target = document.getElementById('targetKod').value.trim();
  const subjectsInput = document.getElementById('subjectList').value.trim();
  const resultElem = document.getElementById('kapcsolat-add-result');

  if (!target || !subjectsInput) {
    resultElem.textContent = 'Minden mező kitöltése kötelező!';
    return;
  }

  const subjects = subjectsInput
    .split(';')
    .map(s => s.trim())
    .filter(s => s.length > 0);

  const payload = {
    target: target,
    subjects: subjects
  };

  try {
    const response = await fetch('http://localhost:8080/api/v1/kapcsolat/rules', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (response.ok) {
      resultElem.textContent = 'Szabály sikeresen hozzáadva!';
      fetchKapcsolatok();
    } else {
      const text = await response.text();
      resultElem.textContent = 'Hiba: ' + text;
    }

  } catch (error) {
    resultElem.textContent = 'Hálózati hiba!';
  }
}
async function searchKapcsolatok() {
  const kod = document.getElementById("searchKod").value.trim();
  const list = document.getElementById("kapcsolat-list");

  if (!kod) {
    list.innerHTML = "<li>Add meg a tantárgy kódot!</li>";
    return;
  }

  try {
    const response = await fetch(
      `http://localhost:8080/api/v1/kapcsolat/by-kod?kod=${kod}`
    );

    if (!response.ok) throw new Error("Hiba történt");

    const kapcsolatok = await response.json();

    list.innerHTML = "";

    if (kapcsolatok.length === 0) {
      list.innerHTML = "<li>Nincs kapcsolat ehhez a tárgyhoz.</li>";
      return;
    }

    kapcsolatok.forEach(k => {
      const li = document.createElement("li");

      const subjectsText = k.subjects.length > 0
        ? k.subjects.join(" + ")
        : "-";

      li.innerHTML = `
        <strong>${k.target}</strong> =
        <span class="text-success">${subjectsText}</span>
      `;

      list.appendChild(li);
    });

  } catch (err) {
    list.innerHTML = `<li>Hiba: ${err.message}</li>`;
  }
}

    // Auto-load
    window.addEventListener('load', () => {
      fetchKapcsolatok();
    });
