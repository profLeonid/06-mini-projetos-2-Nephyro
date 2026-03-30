'use strict'

import { calcularMes } from "./sistemaCalculos.js"

const simularFinanciamento = document.getElementById('simularFinanciamento')
const tabela = document.getElementById('tabela')

function simular() {

    const valorTotal = Number(document.getElementById('total').value)
    const taxa = Number(document.getElementById('juros').value)
    const meses = Number(document.getElementById('parcelas').value)

    // Parcela fixa
    const parcelaFixa = valorTotal / meses

    // inciar saldo devedor
    let saldoDevedor = valorTotal

    // Limpar tabela
    tabela.replaceChildren()

    for(let i=1; i<=meses; i++){
        const dadosMes = calcularMes(saldoDevedor, parcelaFixa, taxa  )

        const tr = document.createElement('tr')

        const tdMes = document.createElement('td')
        tdMes.textContent = i

        const tdParcela = document.createElement('td')
        tdParcela.textContent = `R$${parcelaFixa.toFixed(2)}`
        tdParcela.className = 'col-parcela'

        const tdJuros = document.createElement('td')
        tdJuros.textContent = `R$${dadosMes.juros}`
        tdJuros.className = 'col-juros'

        const tdTotal = document.createElement('td')
        tdTotal.textContent = `R$${dadosMes.total}`
        tdTotal.className = 'col-total'

        const tdSaldo = document.createElement('td')
        tdSaldo.textContent = `R$${dadosMes.saldoRestante}`
        tdSaldo.className = 'col-saldo'

        tr.replaceChildren(tdMes, tdParcela, tdJuros, tdTotal, tdSaldo)
        tabela.appendChild(tr)

        saldoDevedor = Number(dadosMes.saldoRestante)
    }
}

simularFinanciamento.addEventListener('click', simular)