import render from "../helpers/render.mjs";

export default function createTask(task){
         const dom = `
             <div class="child-task">
                <div>
                    <input type="checkbox" />
                    <p>${task}</p>
                </div>
                <img src="assets/icons/delete.svg" alt="icone de suppression d'une tâche" />
             </div>
         `;
         return dom;
}