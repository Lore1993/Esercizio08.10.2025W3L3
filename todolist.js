// 1. PRENDO GLI ELEMENTI DALL'HTML
const setDayBtn = document.getElementById("set-day-btn")
const dayInput = document.getElementById("day-input")
const dayTitle = document.getElementById("day-title")

const taskForm = document.getElementById("task-form")
const morningInput = document.getElementById("morning-input")
const afternoonInput = document.getElementById("afternoon-input")
const taskList = document.getElementById("task-list")
const clearBtn = document.getElementById("clear-form-btn")

// 2. IMPOSTO IL GIORNO COME TITOLO
setDayBtn.addEventListener("click", function () {
  const valoreGiorno = dayInput.value.trim()

  if (valoreGiorno === "") {
    alert("Scrivi che giorno è prima di continuare!")
  } else {
    // aggiorna il titolo sopra la lista
    dayTitle.textContent = "Giorno: " + valoreGiorno

    // svuota l'input dopo
    dayInput.value = ""
  }
})

// 3. AGGIUNGO UNA NUOVA TASK IN FONDO ALLA LISTA
taskForm.addEventListener("submit", function (e) {
  e.preventDefault() 

  const mattina = morningInput.value.trim()
  const pomeriggio = afternoonInput.value.trim()

  if (mattina === "" || pomeriggio === "") {
    alert("Compila entrambi i campi!")
  } else {
  
    const nuovaTask = document.createElement("li")

    // aggiungo il testo manualmente 
    nuovaTask.textContent =
      "Mattina: " + mattina + " | Pomeriggio: " + pomeriggio

    // aggiungo la nuova task IN FONDO alla lista
    taskList.appendChild(nuovaTask)

    // svuoto i campi
    morningInput.value = ""
    afternoonInput.value = ""

    // rimando il cursore al primo campo
    morningInput.focus()
  }
})

// 4. PULISCO I CAMPI MANUALMENTE
clearBtn.addEventListener("click", function () {
  morningInput.value = ""
  afternoonInput.value = ""
  morningInput.focus()
})