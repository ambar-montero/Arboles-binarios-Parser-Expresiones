import { Arbol } from "./Arbol.js";
import { Resolver } from "./Resolver.js";

let ar = new Arbol();

// Tarea 1
let exp = "4+7*4-1/2";
ar.crearDesdeInfija(exp);

console.log("Preorder:", ar.preorder());
console.log("Postorder:", ar.postorder());

// Tarea 2
let solver = new Resolver();

let pre = ar.preorder();
let post = ar.postorder();

console.log("Resultado preorder:", solver.resolverPre(pre));
console.log("Resultado postorder:", solver.resolverPost(post));
