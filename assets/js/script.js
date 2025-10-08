//Definições Iniciais
container2.style.display = "none";


//Variáveis
var areaPropriedade = document.querySelector('#areaPropriedade')
var tiroMedio = document.querySelector('#tiroMedio')
var larguraBarra = document.querySelector('#larguraBarra')
var bitola = document.querySelector('#bitola')
var producao = document.querySelector('#producao')
var valorSaca = document.querySelector('#valorSaca') 



//Validações de Inputs
var ativaDisplayError = ["none","none","none","none","none","none","none",]
var validaArea = document.getElementById("validaArea")
var validaTiro = document.getElementById("validaTiro")
var validaBarra = document.getElementById("validaBarra")
var validaBitola = document.getElementById("validaBitola")
var validaEstimativa = document.getElementById("validaEstimativa")
var validaValor = document.getElementById("validaValor")
validaArea.style.display = ativaDisplayError[0];
validaTiro.style.display = ativaDisplayError[2];
validaBarra.style.display = ativaDisplayError[3];
validaBitola.style.display = ativaDisplayError[4];
validaEstimativa.style.display = ativaDisplayError[5];
validaValor.style.display = ativaDisplayError[6];

var invalidos = 0
var inputsList = [areaPropriedade,tiroMedio.value,larguraBarra.value,
bitola.value, producao.value, valorSaca.value]

var list0 = areaPropriedade.value
var list2 = parseFloat(tiroMedio.value)
var list3 = parseFloat(larguraBarra.value)
var list4 = parseFloat(bitola.value)
var list5 = parseFloat(producao.value)
var list6 = parseFloat(valorSaca.value)

var errorList = [0,0,0,0,0,0]

function validacoesInputs(){
        if(areaPropriedade.value <= 0){
            errorList[0] = 1
            ativaDisplayError[0] = "block"
            
        }else{
            errorList[0] = 0
            ativaDisplayError[0] = "none"
        }
        if(tiroMedio.value <= 0){
            errorList[2] = 1
            ativaDisplayError[2] = "block"
        }else{
            errorList[2] = 0
            ativaDisplayError[2] = "none"
        }
        if(larguraBarra.value <= 0){
            errorList[3] = 1
            ativaDisplayError[3] = "block"
        }else{
            errorList[3] = 0
            ativaDisplayError[3] = "none"
        }
        if(bitola.value <= 0){
            errorList[4] = 1
            ativaDisplayError[4] = "block"
        }else{
            errorList[4] = 0
            ativaDisplayError[4] = "none"
        }
        if(producao.value <= 0){
            errorList[5] = 1
            ativaDisplayError[5] = "block"
        }else{
            errorList[5] = 0
            ativaDisplayError[5] = "none"
        }
        if(valorSaca.value <= 0){
            errorList[6] = 1
            ativaDisplayError[6] = "block"
        }else{
            errorList[6] = 0
            ativaDisplayError[6] = "none"
        }
} 
    

//CALCULOS
function resultadoCalculo(){
    //Calculo Passadas
    let area1 = parseFloat(areaPropriedade.value)
    let tiro1 = parseFloat(tiroMedio.value)
    let lbarra1 = parseFloat(larguraBarra.value)
    let passadas= area1/((tiro1*lbarra1)/10000)

    //Calculo de Área Coberta por Passada pelo autopropelido
    let tiro = parseFloat(tiroMedio.value)
    let lbarra = parseFloat(larguraBarra.value)
    let areaCobertaPassada = ((tiro * lbarra)/10000).toFixed(2)
    
    //Area Amassada por Passada
    let tiro2 = parseFloat(tiroMedio.value)
    let lbitola2 = parseFloat(bitola.value)
    let amassamento_passada = ((lbitola2/100)*2*tiro2)/10000

    //Area Total Amassamento
    //let lbitola = parseFloat(bitola.value)
    let area = parseFloat(areaPropriedade.value)
    let totalAmassamento = (amassamento_passada*passadas).toFixed(2)

    //Total de Sacas Amassadas
    let estimativaProducao = parseFloat(producao.value)
    let sacasAmassadas1 = (totalAmassamento*estimativaProducao).toFixed(2)

    //Total de Prejuizo
    let precoSaca = parseFloat(valorSaca.value)
    let totalPrejuizo = (precoSaca*totalAmassamento*estimativaProducao).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

    //Prejuizo por Hectares
    let prejuizoHectare1 = ((precoSaca*totalAmassamento*estimativaProducao)/area).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    
    /*//Percentual Amassado
    let percentualAmassadoValue = ((totalAmassamento/area)).toLocaleString('pt-BR', { style: 'percent', currency: 'BRL' }) //+"%"
*/
    //Percentual Amassado
    let percentualAmassadoValue = ((totalAmassamento/area)*100).toLocaleString({ minimumFractionDigits: 2 }) + "%"


    //Atribuindo os Valores para o HTML
    rendimentoOperacional.innerHTML = areaCobertaPassada
    totalAmassada.innerHTML = totalAmassamento 
    sacasAmassadas.innerHTML = sacasAmassadas1
    prejuizoTotal.innerHTML = totalPrejuizo 
    prejuizoHectare.innerHTML = prejuizoHectare1
    percentualAmassada.innerHTML = percentualAmassadoValue

}


//Selecionando elements para print
var rendimentoOperacional = document.getElementById("rendimento");
var totalAmassada = document.getElementById("totalAmassada");
var percentualAmassada = document.getElementById("percentualAmassada")
var sacasAmassadas = document.getElementById("sacasAmassadas");
var prejuizoTotal = document.getElementById("prejuizoTotal");
var prejuizoHectare = document.getElementById("prejuizoHectare");


//Transição de Divs
var buttonCalcular = document.getElementById("btn1")
var buttonVoltar = document.getElementById("btn2")

//Ir para os Resultados

buttonCalcular.addEventListener("click", function(){
    validacoesInputs()
    validaArea.style.display = ativaDisplayError[0];
    validaTiro.style.display = ativaDisplayError[2];
    validaBarra.style.display = ativaDisplayError[3];
    validaBitola.style.display = ativaDisplayError[4];
    validaEstimativa.style.display = ativaDisplayError[5];
    validaValor.style.display = ativaDisplayError[6];
    let invalidos = errorList[0]+errorList[1]+errorList[2]+errorList[3]+errorList[4]+errorList[5]+errorList[6]
    if (invalidos == 0) {
        var container1 = document.getElementById("container")
        container1.style.display = "none";
        container2.style.display = "block";
    } else{
        //Traz os erros
        validaArea.style.display = ativaDisplayError[0];
        validaTiro.style.display = ativaDisplayError[2];
        validaBarra.style.display = ativaDisplayError[3];
        validaBitola.style.display = ativaDisplayError[4];
        validaEstimativa.style.display = ativaDisplayError[5];
        validaValor.style.display = ativaDisplayError[6];
    }
    
})

//Voltar para a Tela Inicial
buttonVoltar.addEventListener("click", function(){
    var container1 = document.getElementById("container")
    var container2 = document.getElementById("container2")
    container2.style.display = "none";
    container1.style.display = "block";     

})


var buttonClear = document.getElementById("btnReset")

buttonClear.addEventListener("click", function(){
    location.reload()
})

