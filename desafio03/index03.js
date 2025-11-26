

class PedidoAntes {
    constructor(itens) {
        this.itens = itens;
    }
}

class CalculadoraAntes {
    calcularTotal(pedido) {
        let total = 0;
        for (const item of pedido.itens) {
            total += item.preco * item.quantidade;
        }
        return total;
    }

    calcularDesconto(pedido) {
        const total = this.calcularTotal(pedido);
        if (total > 1000) {
            return total * 0.1;
        }
        return 0;
    }
}

class Item {
    constructor(nome, preco, quantidade) {
        this.nome = nome;
        this.preco = preco;
        this.quantidade = quantidade;
    }

    calcularSubtotal() {
        return this.preco * this.quantidade;
    }
}

class Pedido {
    constructor(cliente) {
        this.cliente = cliente;
        this.itens = [];
        this.data = new Date();
    }

    adicionarItem(item) {
        this.itens.push(item);
    }

    calcularTotal() {
        let total = 0;
        for (const item of this.itens) {
            total += item.calcularSubtotal();
        }
        return total;
    }

    calcularDesconto() {
        const total = this.calcularTotal();
        if (total > 1000) {
            return total * 0.1; 
        } else if (total > 500) {
            return total * 0.05; 
        }
        return 0;
    }

    calcularValorFinal() {
        return this.calcularTotal() - this.calcularDesconto();
    }

    obterQuantidadeItens() {
        return this.itens.length;
    }

    estaVazio() {
        return this.itens.length === 0;
    }
}

console.log("=== Exemplo: Information Expert (GRASP) ===\n");

const item1 = new Item("Notebook", 2500, 1);
const item2 = new Item("Mouse", 50, 2);
const item3 = new Item("Teclado", 150, 1);

console.log("Itens criados:");
console.log(`- ${item1.nome}: R$ ${item1.preco.toFixed(2)} x ${item1.quantidade} = R$ ${item1.calcularSubtotal().toFixed(2)}`);
console.log(`- ${item2.nome}: R$ ${item2.preco.toFixed(2)} x ${item2.quantidade} = R$ ${item2.calcularSubtotal().toFixed(2)}`);
console.log(`- ${item3.nome}: R$ ${item3.preco.toFixed(2)} x ${item3.quantidade} = R$ ${item3.calcularSubtotal().toFixed(2)}`);

const pedido = new Pedido("João Silva");
pedido.adicionarItem(item1);
pedido.adicionarItem(item2);
pedido.adicionarItem(item3);

console.log("\nPedido criado:");
console.log(`Cliente: ${pedido.cliente}`);
console.log(`Quantidade de itens: ${pedido.obterQuantidadeItens()}`);
console.log(`Total: R$ ${pedido.calcularTotal().toFixed(2)}`);
console.log(`Desconto: R$ ${pedido.calcularDesconto().toFixed(2)}`);
console.log(`Valor final: R$ ${pedido.calcularValorFinal().toFixed(2)}`);

console.log("\n✅ Item calcula seu próprio subtotal (tem preço e quantidade)");
console.log("✅ Pedido calcula total (tem acesso a todos os itens)");
console.log("✅ Pedido calcula desconto (tem informação do total)");
console.log("✅ Cada classe é responsável pelo que tem informação!");