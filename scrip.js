alert('Bienvenido a la calculadora')

let opcion
const numeros = []
//Funcion Para Sumar y Restar
function suma(){
   console.log('Suma')
    let n = Number(prompt ('Ingrese la cantidad de numeros a sumar o restar'))
    let b = 1
    let resultado = 0
    for(i=1; i<=n; i++) {
        numeros[i] = Number(prompt('Ingrese numero n° ' + b + ' si quiere restar ingrese -n°'))
        for(t=0; isNaN(numeros[i]); t++){
            if (isNaN(numeros[i])){
                alert('No Ingreso un Numero')
                numeros[i] = Number(prompt('Ingrese numero '+ b +' nuevamente'))
            }
        }
        b++
        resultado = resultado + numeros[i]
    }    
    console.log('Los numeros ingresados son:')
    console.table(numeros)
    alert('El resultado de la suma es: ' + resultado)
    console.log('Resultado: ' + resultado)
    console.log('-------------------------------')
}
//Funcion Para Multiplicar
function multiplicacion(){
    console.log('Multiplicacion')
    let n = Number(prompt('Ingrese cantidad de numeros a multiplicar'))
    let b = 1
    let resultado = 1
    for (i=1; i<=n; i++){
        numeros [i] = Number(prompt('Ingrese numero n° ' + b))
        for(t=0; isNaN(numeros[i]); t++){
            if (isNaN(numeros[i])){
                alert('No Ingreso un Numero')
                numeros[i] = prompt('Ingrese numero nuevamente')
            }
        }
        if (numeros[i] === 0){
            resultado = 0
            alert('Ingreso 0')
            break
        }
        resultado = resultado * numeros[i]
        b++
    }
    console.log('Los numeros ingresados son:')
    console.table(numeros)
    alert('El resultado de la multiplicacion es: ' + resultado)
    console.log('Resultado: ' + resultado)
    console.log('-----------------------')
}
//Funcion para Dividir
function division() {
    console.log('Division')
    let resultado
    let n = Number(prompt('Ingrese dividendo'))
    let n2 = Number(prompt('Ingrese divisor'))
    for(i=0; isNaN(n) || isNaN(n2) || n2===0; i++){
        if(isNaN(n)){
            alert ('El dividendo no es un numero')
            n = Number(prompt('Ingrese dividendo nuevamente'))
        }if (isNaN(n2)){
            alert('El divisor no es un numero')
            n2 = Number(prompt('Ingrese el divisor nuevamente'))
        }if(n2===0){
            alert('El divisor no puede ser 0')
            n2 = Number(prompt('Ingrese un divisor distinto de 0'))
        }
    }    
    resultado = n/n2
    console.log('Dividendo ' + n)
    console.log('Divisor ' + n2)
    alert('El resultado de la division es: ' + resultado)
    console.log('Resultado: ' + resultado)
    console.log('---------------------------')
}
//Funcion para Potencias
function potencia(){
    console.log('Potencia')
    let n = Number(prompt('Ingrese el numero que quiere elevar'))
    let e = Number(prompt('Ingrese exponente'))
    for (i=0; isNaN(n) || isNaN(e); i++){
        if(isNaN(n)){
            alert('No ingreso un numero')
            n = Number(prompt('Ingrese nuevamente un numero'))
        }if (isNaN(e)){
            alert('El exponente no es un numero')
            e = Number(prompt('Ingrese el exponente nuevamente'))
        }    
    }
    let resultado = n ** e
    console.log('Numero ingresado ' + n)
    console.log('Potencia Ingresada ' + e)
    alert('El resultado de la potencia es: ' + resultado)
    console.log('Resultado: ' + resultado)
    console.log('---------------------------')
}
//Funcion Raiz cuadrada
function raizcuadrada(){
    console.log('Raiz Cuadrada')
    let a = Number(prompt('Ingrese numero para calcular la Raiz Cuadrada'))
    for(i= 0; isNaN(a); i++){
        if(isNaN(a)){
            alert('No ingreso un numero')
            a = Number(prompt('Ingrese numero nuevamente'))
        }
    }
    console.log('El numero ingresado es: ' + a)
    let resultado = Math.sqrt(a)
    alert('La raiz cuadrada de ' + a + 'es: ' + resultado)
    console.log('El resultado es: ' + resultado)
    console.log('-----------------------------------')
}
//Funcio Area Circulo
function areacirculo(){
    console.log('Area Circulo')
    let r = Number(prompt('Ingrese radio del Circulo'))
    for(i=0; isNaN(r); i++){
        if(isNaN(r)){
            alert('No ingreso un numero')
            r = Number(prompt('Ingrese radio nuevamente'))
        }
    }
    let resultado = Math.PI*(r**2)
    alert('El Area del circulo es: ' + resultado)
    console.log('El radio ingresado es: ' + r)
    console.log ('El Area del circulo es: ' + resultado)
    console.log('----------------------------------------')
}
//Menu para elegir que operacion hacer
function menu(){
    do{
        opcion = prompt(
                    'Eliga la operacion deseada\n' +
                    '1-Sumar\n' +
                    '2-Multiplicar\n' +
                    '3-Dividir\n' +
                    '4-Potencia\n' +
                    '5-Raiz Cuadrada\n' +
                    '6-Area Circiulo\n' +
                    '7-Salir'
                )
        switch (opcion) {
            case '1':
                //Llamada funcion sumar
                suma()
                break;
            case '2':
                //Llamada funcion multiplicar
                multiplicacion()
                break;
            case '3':
                //Llamada funcion para dividir
                division()
                break;
            case '4':
                //Llamada funcion para potencia
                potencia()
                break;
            case '5':
                //Llamada funcion raiz cuadrada
                alert('Raiz Cuadrada')
                raizcuadrada()
                break;
            case '6':
                //Llamada funcion area circulo
                areacirculo()
                break;
            case '7':
                //Salida de la calculadora
                alert('Hasta Luego')
                console.log('Salio de la calculadora')
                break;
            default:
                //Opciones no validas del switch
                alert ('No es opcion valida')
        }
    }while (opcion != '7');
}
//Llamada de la calculadora
menu()