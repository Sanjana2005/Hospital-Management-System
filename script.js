let patients = JSON.parse(localStorage.getItem("patients")) || [];
let doctors = JSON.parse(localStorage.getItem("doctors")) || [];
let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

/* LOGIN */
function login() {
  let u = document.getElementById("user").value;
  let p = document.getElementById("pass").value;

  if (u === "admin" && p === "admin") {
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("dashboard").classList.remove("hidden");
    updateUI();
  } else {
    alert("Invalid login (use admin/admin)");
  }
}

/* LOGOUT */
function logout() {
  location.reload();
}

/* SECTION SWITCH */
function showSection(id) {
  document.querySelectorAll(".section").forEach(s => s.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
}

/* PATIENT */
function addPatient() {
  patients.push({
    name: pname.value,
    age: page.value,
    disease: pdisease.value
  });

  localStorage.setItem("patients", JSON.stringify(patients));
  render();
}

/* DOCTOR */
function addDoctor() {
  doctors.push({
    name: dname.value,
    spec: dspec.value
  });

  localStorage.setItem("doctors", JSON.stringify(doctors));
  render();
}

/* APPOINTMENT */
function addAppointment() {
  appointments.push({
    patient: apatient.value,
    doctor: adoctor.value,
    date: adate.value
  });

  localStorage.setItem("appointments", JSON.stringify(appointments));
  render();
}

/* RENDER */
function render() {
  patientList.innerHTML = patients.map(p =>
    `<p>${p.name} | ${p.age} | ${p.disease}</p>`
  ).join("");

  doctorList.innerHTML = doctors.map(d =>
    `<p>${d.name} | ${d.spec}</p>`
  ).join("");

  appointmentList.innerHTML = appointments.map(a =>
    `<p>${a.patient} → ${a.doctor} (${a.date})</p>`
  ).join("");

  pCount.innerText = patients.length;
  dCount.innerText = doctors.length;
  aCount.innerText = appointments.length;

  drawChart();
}

/* CHART */
function drawChart() {
  new Chart(document.getElementById("chart"), {
    type: "bar",
    data: {
      labels: ["Patients", "Doctors", "Appointments"],
      datasets: [{
        label: "Hospital Data",
        data: [patients.length, doctors.length, appointments.length]
      }]
    }
  });
}

render();