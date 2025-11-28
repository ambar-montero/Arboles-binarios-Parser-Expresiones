import { Nodo } from "./Nodo.js";
import { Pila } from "./Pila.js";

export class Arbol {
  constructor() {
    this.raiz = null; // Inicia el árbol vacío
  }

  crearDesdeInfija(exp) { // Metodo que me permite construir el arbol partiendo de una expresion aritmetica
    let pilaNodos = new Pila(); // Pila para los nodos 
    let pilaOps = new Pila(); // Pila para los operadores

    const prioridad = (op) => { // Esta función asigna una prioridad a los operadores
      if (op === "+" || op === "-") return 1;
      if (op === "*" || op === "/") return 2;
      return 0;
    };

    let i = 0; 
    while (exp[i] !== undefined) { // Recorre cada carácter de la expresión
      let c = exp[i]; // Toma el carácter actual

      if (c >= "0" && c <= "9") { // Si es un número
        pilaNodos.guardar(new Nodo(c)); // Se crea un nodo y lo guarda en la pilaNodos
      } else { // Si es un operador
        while (!pilaOps.vacia() &&  // Mientras pilaOps no esté vacía y
               prioridad(pilaOps.datos[pilaOps.tope - 1]) >= prioridad(c)) { // El operador de prioridad igual o mayor al actual

          let op = pilaOps.sacar(); // Saca el operador de la pila
          let der = pilaNodos.sacar(); // Saca el operando derecho de la pila
          let izq = pilaNodos.sacar(); // Saca el operando izquierdo de la pila
          let nuevo = new Nodo(op); // Crea un nodo con el operador
          nuevo.izq = izq; // Asigna hijo izquierdo
          nuevo.der = der; // Asigna hijo derecho
          pilaNodos.guardar(nuevo); // Guarda el subarbol en pilaNodos
        }
        pilaOps.guardar(c); // Guarda el operador en pilaOps
      }

      i++; // Avanza al siguiente caracter
    }

    while (!pilaOps.vacia()) { // Se procesa los operadores que quedan en pilaOps
      let op = pilaOps.sacar(); // Saca el operador
      let der = pilaNodos.sacar(); // Saca operador derecho
      let izq = pilaNodos.sacar(); // Saca operador izquierdo
      let nuevo = new Nodo(op); // Crea un nodo con operador
      nuevo.izq = izq; // Asigna hijo izquierdo
      nuevo.der = der; // Asigna hijo derecho
      pilaNodos.guardar(nuevo); // Guarda el subarbol en pilaNodos
    }

    this.raiz = pilaNodos.sacar(); // La raiz del arbol es el nodo que queda
  }

  preorder() {
    let lista = []; // Lista para almacenar valores de los nodos
    this._pre(this.raiz, lista); // Llama a la función recursiva _pre
    let res = ""; //  Variable que guarda la cadena final
    let i = 0; 
    while (lista[i] !== undefined) { //Convierte la lista a una cadena
      res += lista[i]; // Agrega cada valor
      i++;
    }
    return res; //  Devuelve la expresión en preorder
  }

  _pre(n, lista) {  // Función recursiva para el preorder
    if (n !== null) { // Si el nodo no es nulo
      lista.push(n.valor); // Agrega el valor del nodo
      this._pre(n.izq, lista); // Llama recursivamente al hijo izquierdo
      this._pre(n.der, lista); // Llama recursivamente al hijo derecho
    }
  }

  postorder() {
    let lista = []; // Lista para almacenar valores en los nodos
    this._post(this.raiz, lista); // Llama a la función recursiva _post
    let res = ""; // Variable para guardar la cadena final
    let i = 0;
    while (lista[i] !== undefined) { // Convierte la lista en cadena
      res += lista[i]; // Agrega cada valor
      i++;
    }
    return res; // Devuelve la expresión en postorder
  }

  _post(n, lista) { // Función recursiva para postorder
    if (n !== null) { // Si el nodo no es nulo
      this._post(n.izq, lista); // Llama recursivamente al hijo izquierdo
      this._post(n.der, lista); // Llama recursivamente al hijo derecho
      lista.push(n.valor); // Agrega el valor del nodo al final
    }
  }
}
