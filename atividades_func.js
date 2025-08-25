// calculadora

function calculadora(){
    let n1 = parseFloat(document.getElementById('valor1').value)
    let n2 = parseFloat(document.getElementById('valor2').value)

    function adicao(){
       let resultado = n1 + n2 
     document.getElementById('resultado').innerHTML = resultado.toFixed(2)

    }
    const botaoAdicao = document.getElementById('btnAdicao')
    botaoAdicao.addEventListener('click', adicao)
}