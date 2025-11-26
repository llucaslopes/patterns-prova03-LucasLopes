
class CalculadoraDescontoAntes {
    calcular(valor, tipo) {
        if (tipo === 'estudante') {
            return valor * 0.5; 
        } else if (tipo === 'idoso') {
            return valor * 0.7; 
        } else if (tipo === 'vip') {
            return valor * 0.8; 
        }
        return valor;
    }
}

class EstrategiaDesconto {
    calcular(valor) {
        throw new Error('Método calcular deve ser implementado');
    }
}

class DescontoEstudante extends EstrategiaDesconto {
    calcular(valor) {
        return valor * 0.5; 
    }
}

class DescontoIdoso extends EstrategiaDesconto {
    calcular(valor) {
        return valor * 0.7; 
    }
}

class DescontoVIP extends EstrategiaDesconto {
    calcular(valor) {
        return valor * 0.8; 
    }
}

class SemDesconto extends EstrategiaDesconto {
    calcular(valor) {
        return valor; 
    }
}

class DescontoBlackFriday extends EstrategiaDesconto {
    calcular(valor) {
        return valor * 0.6; 
    }
}

class CalculadoraDesconto {
    constructor(estrategia) {
        this.estrategia = estrategia;
    }

    calcular(valor) {
        return this.estrategia.calcular(valor);
    }

    setEstrategia(estrategia) {
        this.estrategia = estrategia;
    }
}

console.log("=== Exemplo: Open/Closed Principle ===\n");

const valorOriginal = 100;

const calculadora = new CalculadoraDesconto(new SemDesconto());
console.log(`Valor original: R$ ${valorOriginal.toFixed(2)}`);

calculadora.setEstrategia(new DescontoEstudante());
const valorEstudante = calculadora.calcular(valorOriginal);
console.log(`Com desconto estudante: R$ ${valorEstudante.toFixed(2)}`);

calculadora.setEstrategia(new DescontoIdoso());
const valorIdoso = calculadora.calcular(valorOriginal);
console.log(`Com desconto idoso: R$ ${valorIdoso.toFixed(2)}`);

calculadora.setEstrategia(new DescontoVIP());
const valorVIP = calculadora.calcular(valorOriginal);
console.log(`Com desconto VIP: R$ ${valorVIP.toFixed(2)}`);

calculadora.setEstrategia(new DescontoBlackFriday());
const valorBlackFriday = calculadora.calcular(valorOriginal);
console.log(`Com desconto Black Friday: R$ ${valorBlackFriday.toFixed(2)}`);

console.log("\n✅ Podemos adicionar novos descontos SEM modificar a CalculadoraDesconto!");
console.log("✅ A classe está FECHADA para modificação, mas ABERTA para extensão!");