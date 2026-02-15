//Variables utiles 
var precio_base = 2000

var edad_18 = 0.1
var edad_25 = 0.2
var edad_50 = 0.3

var casado_18 = 0.1
var casado_25 = 0.2
var casado_50 = 0.3

var hijos_recargo = 0.2

// NUEVOS RECARGOS
var propiedad_recargo = 0.35
var ingreso_recargo = 0.05

//Lo Extra para que el usuario escriba salir
while(true){

var nombre = prompt("Ingrese su nombre o escriba 'Salir' para terminar")

if(nombre.toUpperCase() == "SALIR"){
  break
}

var edad = parseInt(prompt("¿Cuantos años tiene?"))
if(edad < 18){
  alert("No aplica al seguro. Debe ser mayor de edad.")
  continue
}

var casado = prompt("¿Está casado actualmente?")

var edad_conyuge = 0
if("SI" == casado.toUpperCase()){
  edad_conyuge = parseInt(prompt("¿Que edad tiene su esposo/a?"))
}

var hijos = prompt("¿Tiene hijos o hijas?")
var cantidad_hijos = 0
if("SI" == hijos.toUpperCase()){
  cantidad_hijos = parseInt(prompt("¿Cuántos hijos tiene?"))
}

// NUEVOS DATOS
var propiedades = parseInt(prompt("¿Cuántas propiedades posee?"))
var salario = parseFloat(prompt("¿Cuál es su salario mensual?"))

var recargo_total = 0

// Recargo asegurado
if(edad>=18 && edad<25){
  recargo_total += precio_base * edad_18
}
else if(edad>=25 && edad<50){
  recargo_total += precio_base * edad_25
}
else if(edad>=50){
  recargo_total += precio_base * edad_50
}

// Recargo conyuge
if("SI" == casado.toUpperCase()){
  if(edad_conyuge>=18 && edad_conyuge<25){
    recargo_total += precio_base * casado_18
  }
  else if(edad_conyuge>=25 && edad_conyuge<50){
    recargo_total += precio_base * casado_25
  }
  else if(edad_conyuge>=50){
    recargo_total += precio_base * casado_50
  }
}

// Recargo hijos (moraleja, no hay que tener hijos :s)
if(cantidad_hijos > 0){
  recargo_total += precio_base * hijos_recargo * cantidad_hijos
}

// NUEVO: Recargo por propiedades
if(propiedades > 0){
  recargo_total += precio_base * propiedad_recargo * propiedades
}

//NUEVO: Recargo por ingresos
recargo_total += salario * ingreso_recargo

var precio_final = precio_base + recargo_total

alert("Para el asegurado " + nombre)
alert("Recargo total: Q." + recargo_total.toFixed(2))
alert("Precio final: Q." + precio_final.toFixed(2))

}

