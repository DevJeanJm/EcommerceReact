// Formata um número como moeda brasileira: 2799 -> "R$ 2.799,00"
export function formatarMoeda(valor, moeda = 'BRL') {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: moeda })
}

// A API manda o preço como objeto: { value, currency, size_ml, ... }
// value pode vir null quando não há preço encontrado
export function formatarPreco(price) {
    if (price?.value == null) return null
    return formatarMoeda(price.value, price.currency || 'BRL')
}
