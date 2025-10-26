/**
 * 1. Crear un objeto Persona
Enunciado:
Crea un objeto persona que tenga las propiedades: nombre, edad, y ciudad. Luego, imprime cada propiedad por separado en la consola.
 */

let persona = {
  nombre: "Sebastian",
  edad: 30,
  ciudad: "Bilbao"
};

console.log(persona.nombre);
console.log(persona.edad);
console.log(persona.ciudad);

/**
 * 2. Modificar propiedades
Enunciado:
A partir del objeto persona anterior, cambia el valor de la propiedad ciudad y añade una nueva propiedad llamada profesión. Luego, imprime el objeto actualizado en la consola.
 */

persona.ciudad="Vitoria";
persona.profesion="Developer"
console.log(persona);

/**
 * 3. Objeto Libro
Enunciado:
Crea un objeto llamado libro con las propiedades titulo, autor, y añoPublicacion. Añade un método llamado resumen que devuelva una cadena con un resumen del libro. Ejemplo de salida: "El libro 'Cien años de soledad' fue escrito por Gabriel García Márquez en 1967."

 */

let libro = {
  titulo: "Cien años de soledad",
  autor: "Gabriel García Márquez",
  anioPublicacion: "1967",
  resumen: () => "El libro"+" '"+libro.titulo+"' "+ "fue escritor por "+libro.autor+ " en "+libro.anioPublicacion
};

console.log(libro.resumen());

/**
 * 4. Array de objetos
Enunciado:
Crea un array llamado estudiantes que contenga tres objetos. Cada objeto debe representar un estudiante con las propiedades: nombre, edad, y notaFinal. Luego, recorre el array e imprime el nombre y la nota final de cada estudiante.
 */


    let est1={
        nombre:"Silvia",
        edad:37,
        notaFinal:8,
    }
    let est2={
        nombre:"Pedro",
        edad:34,
        notaFinal:7,
    }
    let est3={
        nombre:"Julia",
        edad:25,
        notaFinal:10,
    }

    let arrEstudintes=[est1,est2,est3];

    for (let est of arrEstudintes) {
            console.log(est.nombre);
            console.log(est.edad);
            console.log(est.notaFinal);
    }


/**
 * 5. Método para calcular la edad
Enunciado:
Crea un objeto persona con las propiedades nombre, anioNacimiento, y un método llamado calcularEdad que devuelva la edad actual de la persona basado en el año de nacimiento.


 */

let objPersona={
        nombre:"Silvia",
        anioNacimiento:1986,
        calcularEdad:()=> 2025-1986
    }

    console.log("Edad actual: "+objPersona.calcularEdad());
