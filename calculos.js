alcool=documentElementById("alcool")
gasosa=documentElementById("gasosa")
botao=documentElementById("calcular")
resultado=documentEelementById("Resultado")

botao.addEventListen("click", function(){
    preço=(alcool.value/gasosa.value)
    if (preço<0.7) { resultado.textContent="Acool compensa mais"}
    else if (preço>0.7) { resultado.textContent="gasosa compensa mais"}
    else { resultado.textContent="erro tenta dnv"}
})