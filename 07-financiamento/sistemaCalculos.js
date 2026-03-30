'use strict'

export function calcularMes (saldoAtual, parcelaFixa, taxa){
    const jurosDoMes = saldoAtual * (taxa / 100)
    const totaldoMes = parcelaFixa + jurosDoMes
    const novoSaldo = saldoAtual - parcelaFixa

    return {
        juros: jurosDoMes.toFixed(2),
        total: totaldoMes.toFixed(2),
        saldoRestante: Math.max(0, novoSaldo).toFixed(2)
    }
}