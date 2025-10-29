import checkTask from "./modules/checkTask.mjs";
import createTask from "./widgets/createTask.mjs";
import render from "./helpers/render.mjs";

document.addEventListener("DOMContentLoaded",()=>{
      let isAnyTaskExist = false;
      let taskCount = 0;
      const containerTask = document.querySelector("#container-tasks");
      document.querySelector("#create-new-task").addEventListener("click", async()=>{
            const taskValue = document.querySelector("#new-task").value;
            const response = await checkTask(taskValue);
            if(response?.StatusCode !== 200){
                return alert("Une tâche ne peut pas être vide.");
            }
            if(isAnyTaskExist === false){
                 document.querySelector("#container-tasks").replaceChildren();
                 isAnyTaskExist =  true;
            }
            const addTask = await render(containerTask, createTask(response?.Data));
            if(addTask === "Noeud dom ajouté."){
                document.querySelector("#new-task").value = "";
                taskCount++;
            }
            
      });
      containerTask.addEventListener("click", (event)=>{
           if(event.target !== event.currentTarget){
              const target = event?.target;
              if(target.tagName === "INPUT"){
                  if(target.checked === true){
                       return target.nextElementSibling.classList.add("barredText");
                  }
                  return target.nextElementSibling.classList.replace("barredText","clearText");
              }
              if(target.tagName === "IMG"){
                  target.parentNode.remove();
                  taskCount--;
                  return displayMessage();
              }
           }
      });

      function displayMessage(){
           if(taskCount !== 0){
             return false;
           }
           isAnyTaskExist = false;
           return render(containerTask, `<p id="message">Vous n'avez pas de tâche de cr&eacute;e.</p>`);
      }
});