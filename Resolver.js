import { Pila } from "./Pila.js";

export class Resolver {

  resolverPost(exp) { // Metodo que resuelve expresiones postorder
    let pila = new Pila(); // Crea una pila para operandos
    let i = 0; // Indice que recorre la expresión

    while (exp[i] !== undefined) { // Se recorre toda la expresión
      let c = exp[i]; // Toma el caracter actual

      if (c >= "0" && c <= "9") { // Si es numero
        pila.guardar(c - "0"); // Convierte char a numero y guarda en la pila
      } else { // Si es un operador
        let b = pila.sacar(); // Saca el operando derecho
        let a = pila.sacar(); // Saca el operando izquierdo///*
        let r = 0; // Variable para almacenar el rsultado

        if (c === "+") r = a + b; // Suma
        if (c === "-") r = a - b; // Resta
        if (c === "*") r = a * b; // Multiplicación
        if (c === "/") r = a / b; // División

        pila.guardar(r); // Guarda el resultado en la pila
      }

      i++; // Avanza al siguiente caracter
    }

    return pila.sacar(); // Devuelve el resultado final
  }

  resolverPre(exp) {
    let pila = new Pila(); // Crea una pila para operandos

    let fin = 0; // Calcula el indice del ultimo caracter
    while (exp[fin] !== undefined) fin++; // Recorre toda la expresión
    fin--; // Ajusta el indice del ultimo caracter

    while (fin >= 0) { // Recorre la expresión de derecha a izquierda
      let c = exp[fin]; // Toca el caracter actual

      if (c >= "0" && c <= "9") { // Si es numero
        pila.guardar(c - "0"); // Convierte char a numero y se guarda en pila
      } else { // Si es un operador
        let a = pila.sacar(); // Saca el primer operando
        let b = pila.sacar(); // Saca el segundo operando
        let r = 0; // Variable para el resultado

        if (c === "+") r = a + b; // Suma
        if (c === "-") r = a - b; // Resta
        if (c === "*") r = a * b; // Multiplicación
        if (c === "/") r = a / b; // División

        pila.guardar(r); // Guarda el resultado en la pila
      }

      fin--; // Retrocede al caracter anterior
    }

    return pila.sacar(); // Devuelve el resultado final
  }
}
