export default function render(parentNode, domNode){
     return new Promise((resolve)=>{
          if([undefined, null].includes(parentNode) === true){
              return resolve("noeud de dom n'existe pas");
          }
          return requestAnimationFrame(()=>{
              parentNode.insertAdjacentHTML("beforeEnd",domNode);
              return resolve("Noeud dom ajouté.")
          },parentNode);
     });
}