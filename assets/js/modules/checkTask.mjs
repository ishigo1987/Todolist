export default function checkTask(task){
    return new Promise((resolve)=>{
         if(task === ""){
             return resolve({
                 StatusCode: 404,
                 Message: "tâche vide"
             });
         }
         return resolve({
            StatusCode:200,
            Data: task.trim()
         });
    });
}