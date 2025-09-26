let fondo = document.querySelector('.fondo')
let carro = document.querySelector('.carro')
let llanta1 = document.querySelector('.llanta1')
let llanta2 = document.querySelector('.llanta2')
let polvo = document.querySelector('.polvo')
let luz = document.querySelector('.luz')
let animando = false

fondo.addEventListener("click",() => { animando = !animando;
    if (!animando){ 

        // Activar animaciones
        fondo.classList.add("fondo-move")
        llanta1.classList.add("llanta1-move")
        llanta2.classList.add("llanta2-move")
        polvo.classList.remove("oculto")
        luz.classList.remove("oculto")
        polvo.classList.add("polvo-move")
        luz.classList.add("luz-move")
    }else{
        // Desactivar animaciones
        fondo.classList.remove("fondo-move")
        llanta1.classList.remove("llanta1-move")
        llanta2.classList.remove("llanta2-move")
        polvo.classList.add("oculto")
        luz.classList.add("oculto")
        polvo.classList.remove("polvo-move")
        luz.classList.remove("luz-move")
    }
    
}
)










/* function movimientos (){
let control = true
while(control){
if (!animando){
    // Activar animaciones

fondo.classList.add("fondo-move")
llanta1.classList.add("llanta1-move")
llanta2.classList.add("llanta2-move")
polvo.classList.remove("oculto")
luz.classList.remove("oculto")
polvo.classList.add("polvo-move")
luz.classList.add("luz-move")

}else{
    // Desactivar animaciones
fondo.classList.remove("fondo-move")
llanta1.classList.remove("llanta1-move")
llanta2.classList.remove("llanta2-move")
polvo.classList.add("oculto")
luz.classList.add("oculto")
polvo.classList.remove("polvo-move")
luz.classList.remove("luz-move")
 }   

animando = !animando
control = false
}


} */
