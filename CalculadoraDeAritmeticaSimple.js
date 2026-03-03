// He estado esperando este momento toda mi vida, ya que desde primer cuatri nos han puesto a hacer calculadoras hasta el cansancio xd
// Asi que yo creo que puede salir bien!. El dia de hoy este codigo mostrara una mini calculadora de aritmetica simple, que hara las operaciones basicas de suma, resta, multiplicacion y division
// Como todo codigo, va a tener sus variables y funciones declaradas. El programa debera definir 2 numeros en cada operacion
// Se le preguntara al usuario la operacion que desea realizar y luego se le pedira que ingrese los numeros a operar. El programa realizara la operacion y mostrara el resultado al usuario
// El resultado se debera mostrar de la digiuente manera: "The result of (num) (operation) (num) is: (result)"
// Usare un switch interactivo para "hacer un menu de calculadora", y esto anidado a un while pa' que siga una y otra vez hasta que el usuario ya no quiera hacer na de na

let OpcionSwitch;
let a = 0;
let b = 0;
let total = 0;
let continuar = true;

do{
    console.log("Bienvendio al menu de la calculadora!")
    console.log("Marca con un numero la operacion que deseas realizar: ")
    console.log("1. Suma")
    console.log("2. Resta")
    console.log("3. Multiplicacion")
    console.log("4. Division")
    console.log("5. Salir")

    OpcionSwitch = parseInt(prompt("Ingresa el numero de la operacion que deseas realizar: "))

    switch(OpcionSwitch){
        case 1:
                console.log("Welcome to the part of sum:")
                a = parseInt(prompt("Insert the first value of the sum: "))
                b = parseInt(prompt("Insert the second value of the sum: "))
                total = a + b;
                console.log("The result of " + a + " + " + b + " is: " + total)
                break;
        case 2:
                console.log("Welcome to the part of rest:")
                a = parseInt(prompt("Insert the first value of the rest: "))
                b = parseInt(prompt("Insert the second value of the rest: "))
                total = a - b;
                console.log("The result of " + a + " - " + b + " is: " + total)
                break;
        case 3:
                console.log("Welcome to the part of multiplication:")
                a = parseInt(prompt("Insert the first value of the multiplication: "))
                b = parseInt(prompt("Insert the second value of the multiplication: "))
                total = a * b;
                console.log("The result of " + a + " * " + b + " is: " + total)
                break;
        case 4:
                console.log("Welcome to the part of division:")
                a = parseInt(prompt("Insert the first value of the division: "))
                b = parseInt(prompt("Insert the second value of the division: "))
                total = a / b;
                console.log("The result of " + a + " / " + b + " is: " + total)
                break;
        case 5:
            console.log("Thank you for using the calculator, see you later!")
            continuar = false;
            break;
        default:


    }
} while(continuar)
