function verificaranobissexto() {
    console.log('Testando se entra na funcao verificarano bissexto')
    let ano= document.getElementById("ano").value;
    let resultado= document.getElementById("resultado").value;
    
    let ehbissexto = (ano % 4 === 0 && ano % 100 !== 0) || (ano % 400 === 0);
   
    console.log(" Ano Bissexto calculado:" + ehbissexto);


    if (ehbissexto) { 
        resultado.textContent = " O ano " + ano + "é bissexto";
        resultado.style.color = "green";
    }

    else {
        resultado.textContent = " O ano " + ano + "é bissexto";
        resultado.styel.color = "red";
    }
}