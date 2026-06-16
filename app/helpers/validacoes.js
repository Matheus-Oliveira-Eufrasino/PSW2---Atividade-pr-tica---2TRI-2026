function validarCPF(inputCPF){
    var soma = 0;
    var resto;
    var inputCPF = document.getElementById('cpf').value;

    if(inputCPF == '00000000000') return false;
    for(i=1; i<=9; i++) soma = soma + parseInt(inputCPF.substring(i-1, i)) * (11 - i);
    resto = (soma * 10) % 11;

    if((resto == 10) || (resto == 11)) resto = 0;
    if(resto != parseInt(inputCPF.substring(9, 10))) return false;

    soma = 0;
    for(i = 1; i <= 10; i++) soma = soma + parseInt(inputCPF.substring(i-1, i))*(12-i);
    resto = (soma * 10) % 11;

    if((resto == 10) || (resto == 11)) resto = 0;
    if(resto != parseInt(inputCPF.substring(10, 11))) return false;
    return true;
}

function calcularDesconto(valor) {
    let percentual = 0

    if (valor <= 100) {
        percentual = 2
    } else if (valor <= 500) {
        percentual = 7
    } else if (valor <= 1500) {
        percentual = 12
    } else {
        percentual = 18;
    }

    const desconto = (valor * percentual) / 100;
    const valorFinal = valor - desconto;
    valorFinal = valorFinal

}

module.exports = {validarCPF, calcularDesconto}