const form = document.getElementById("validadorCpf")
form.addEventListener("submit", function(e){
    e.preventDefault()
    validarCpf()
})

function validarCpf(){
    let mensagemSucesso = "O CPF digitado é válido!"
    let mensagemFracasso = "O CPF digitado é inválido!"

    const cpf = document.getElementById("cpf").value.replace(/([\u0300-\u036f]|[^0-9a-zA-Z\s])/g, '');

    if (cpf.length < 11 || cpf.length > 11){
        alert(mensagemFracasso)
    return
    }

    let soma1 = (cpf[0] * 10 + cpf[1] * 9 + cpf[2] * 8 + cpf[3] * 7 + cpf[4] * 6 + cpf[5] * 5 + cpf[6] * 4 + cpf[7] * 3 + cpf[8] * 2)

    let resto1 = soma1 * 10 % 11

    if (resto1 === 10){
        resto1 = 0;
    }

    let soma2 = (cpf[0] * 11 + cpf[1] * 10 + cpf[2] * 9 + cpf[3] * 8 + cpf[4] * 7 + cpf[5] * 6 + cpf[6] * 5 + cpf[7] * 4 + cpf[8] * 3 + cpf[9] * 2)

    let resto2 = soma2 * 10 % 11

    if (resto1 === parseInt(cpf[9]) && resto2 === parseInt(cpf[10])){
        alert(mensagemSucesso)
    }else{
        alert(mensagemFracasso)
    }
}