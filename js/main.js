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


/**6. Objeto Coche
Enunciado:
Crea un objeto llamado coche con las propiedades marca, modelo, año y velocidadActual. Añade un método acelerar que incremente la velocidad actual en 10 unidades y otro método frenar que disminuya la velocidad actual en 10 unidades. Asegúrate de que la velocidad no sea negativa. */

let coche={
        marca:"Toyota",
        modelo:"Yaris",
        anio:2025,
        velocidadActual:100,

        acelerar:()=> coche.velocidadActual+=10,

        frenar:()=> coche.velocidadActual<=0?
        coche.velocidadActual=0:coche.velocidadActual-=10
        
}

console.log(coche);
console.log("Velocidad actual: "+coche.velocidadActual);

//FRENANDO
coche.frenar();
console.log("Frenando.. velocidad actual: "+coche.velocidadActual);


coche.frenar();
coche.frenar();
coche.frenar();
coche.frenar();
coche.frenar();
coche.frenar();
coche.frenar();
coche.frenar();
coche.frenar();
coche.frenar();
console.log("Frenando x 10.. velocidad actual: "+coche.velocidadActual);

//ACELERANDO DOS VECES
coche.acelerar();
coche.acelerar();
console.log("Acelerando X 2.. velocidad actual: "+coche.velocidadActual);


/**7. Recorrer un objeto
Enunciado:
Crea un objeto producto con las propiedades nombre, precio, cantidad. Usa un ciclo for...in para imprimir todas las propiedades y sus valores. */

let producto={
        nombre:"Platano",
        precio:0.5,
        cantidad:20,
      }

      console.log("Imprimiendo detalles del producto")
      for (atributo in producto) {

        console.log(producto[atributo]);
      }

/**
 * 8. Contar propiedades
Enunciado:
Crea un objeto animal con al menos cinco propiedades. Luego, escribe una función que cuente y devuelva el número de propiedades que tiene el objeto.
 */

let animal={
        tipo:"Perro",
        patas:4,
        domestico:true,
        cola:true,
        edad:12
}

function contarPropiedades(animal){
  let numAttr=0;
  
      for (atributo in animal) {
        numAttr++;
        console.log("contando propiedades..")
      }
  return numAttr;
}

console.log("Numero total de atributos es:"+ contarPropiedades(animal));


/**9. Objeto dentro de otro objeto
Enunciado:
Crea un objeto empresa que tenga las propiedades nombre y direccion. La propiedad direccion debe ser otro objeto con calle, ciudad, y codigoPostal. Luego, accede a las propiedades del objeto anidado e imprímelas. */


let empresa={
        nombre:"TB",
        direccion:{
          calle:"Elcano kalea 9",
          ciudad: "Bilbao",
          codigoPostal: "489003"
        }     
}

for (const atributo in empresa) {
  
  //Si el atributo iterado es un objeto
    if(typeof empresa[atributo] ==="object"){
      //entra en for para imprimir sus atributos
      for (const detalle in empresa[atributo]) {
        console.log(empresa[atributo][detalle]);
      }

      //si no es objeto imprime el valor
    }else{
      console.log(empresa[atributo]);
    }
  
}

      