let salarioBruto = parseFloat(prompt("Digite o seu salario bruto mensal (ex: 15,000.00):"));
let imposto = 0;
let aliquota = "";

if (salarioBruto <= 5000.00) { 
    imposto = 0;
    aliquota = "Isento";
} else if (salarioBruto >= 5000.01) {
    imposto = salarioBruto * 0.075; //7.5%
    aliquota = "alíquota de 7,5%";
} else if (salarioBruto >= 6500.01) {
    imposto = salarioBruto * 0.15; //15%
    aliquota = "aliquota de 15%"
} else if (salarioBruto >= 8000.01) {
    imposto = salarioBruto * 0.225; //22.5%
    aliquota = "Alíquota de 22,5%";
} else {
    imposto = salarioBruto * 0,275; //27.5%
    aliquota = "Alíquota de 27,5%"
}

let salarioLiquido = salarioBruto - imposto; //Calculo salario liquido
alert("-----------Recibo de pagamento---------");
alert(`salario bruto: R$ ${salarioBruto.toFixed(2)}\n salario liquido: R$ ${salarioLiquido.toFixed(2)}`);