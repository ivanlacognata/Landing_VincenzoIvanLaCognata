const descrTask = document.getElementById("barra");
const lista = document.getElementById("ListaTask");
const addItemButton = document.getElementById("add-btn");
const clrButton = document.getElementById("clrItms");

//Aggiungi la task quando premo INVIO
descrTask.addEventListener("keydown", function(e){
	if(e.key == "Enter"){
	e.preventDefault();
	if(descrTask.value === '') showAlert();
	else addTask();
	}
});


//Aggiungi la task quando clicclo "Add Item"
addItemButton.addEventListener("click", function(){
	if(descrTask.value === '') showAlert();
	else addTask();
});


//Mostra un alert quando la barra input è vuota
function showAlert(){
	if (document.querySelector(".alert")) return;

	let message = "Please Enter Valid Value";
	let alertDiv = document.createElement("div");
	alertDiv.classList.add("alert");

	alertDiv.textContent = message;

	document.body.prepend(alertDiv);
	setTimeout(() => alertDiv.remove(), 3000);
	
}


//Aggiungi la task
function addTask() {
 	const li = document.createElement("li");
	
	//Inserisci il testo
  	const text = document.createElement("span");
  	text.textContent = descrTask.value;
  	li.appendChild(text);
	
	//Crea e inserisci le icone
	//Flexbox delle icone
  	const icons = document.createElement("div");
  	icons.classList.add("actions");
  	icons.style.display = "flex";
  	icons.style.gap = "6px";

	//Carica e crea le icone
  	const done = document.createElement("img");
  	done.src = "checkmark.png"; 
  	done.classList.add("icon", "check-icon");
  	icons.appendChild(done);

  	const edit = document.createElement("img");
  	edit.src = "edit.png";
  	edit.classList.add("icon", "edit-icon");
  	icons.appendChild(edit);

  	const remove = document.createElement("img");
  	remove.src = "remove.png";
  	remove.classList.add("icon", "remove-icon");
  	icons.appendChild(remove);
	
  	li.appendChild(icons);	//Aggiungile alla flexbox
  	lista.appendChild(li);  //Aggiungi la flexbox all'elemento di lista

  	descrTask.value = '';
  	saveData()
}


//Esegui la funzione corrispondente appena le icone vengono cliccate
lista.addEventListener("click", (e) => {
	const li = e.target.closest("li");
	if (!li) return;

	if (e.target.classList.contains("check-icon")) checkTask(li);
	else if (e.target.classList.contains("remove-icon")) removeTask(li);
	else if (e.target.classList.contains("edit-icon")) editTask(li);
});

//Marca la task come completata
function checkTask(task){
	task.classList.toggle("checked");
	saveData();
}

//Rimuovi la Task
function removeTask(task){
	task.remove();
	saveData();
}

//Modifica la task
function editTask(task){
	let taskToEdit = task.querySelector("span").textContent;	
	task.remove();
	descrTask.value = taskToEdit;
	saveData();
}

//Salva la lista nel sito
function saveData(){
	localStorage.setItem("data", lista.innerHTML);
}

//Carica la lista salvata
function loadData(){
	lista.innerHTML = localStorage.getItem("data");
}


//Svuota la lista
clrButton.addEventListener("click", function(){
	lista.innerHTML = '';
	saveData();
});

//Carica la lista
loadData();