
function saveTasks() {
    localStorage.setItem("tasks", document.getElementById("tasklist").innerHTML);
}
function addTask() {
	let input=document.getElementById("taskinput")
	let task=input.value;
	if (task==""){
		alert("Please enter a task")
		return;
	}
	let li=document.createElement("li")
	let span=document.createElement("span");
	span.innerText=task;
	let delBtn=document.createElement("button");
	delBtn.innerText="Delete";
	delBtn.onclick=function(){
		li.remove();
		saveTasks();
	}

	let editBtn = document.createElement("button");
editBtn.innerText = "Edit";

editBtn.onclick = function () {
    let newTask = prompt("Edit your task", span.innerText);

    if (newTask !== null && newTask.trim() !== "") {
        span.innerText = newTask;
        saveTasks();
    }
    

}
let doneBtn = document.createElement("button");
doneBtn.innerText = "Done";

doneBtn.onclick = function () {
    span.classList.toggle("completed");
    saveTasks();
}


	li.appendChild(span);
	li.appendChild(delBtn);
	li.appendChild(doneBtn);
	li.appendChild(editBtn);
	document.getElementById("tasklist").appendChild(li);
	input.value="";
	saveTasks();
}
window.onload = function () {
    document.getElementById("tasklist").innerHTML =
        localStorage.getItem("tasks") || "";
}