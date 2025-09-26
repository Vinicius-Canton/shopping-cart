import { createItem } from "./services/items.js"
import * as cartService from "./services/cart.js"
import readlineSync from'readline-sync'

const myCart = []

console.log("Welcome to the your Shopee Cart!")
console.log("\nTecle 1 Adicionar um item ao carrinho")
console.log("Tecle 2 Remover um item ao carrinho")
console.log("Tecle 3 Aumentar um item")
console.log("Tecle 4 Diminuir um item")
console.log("Tecle 5 Calcular o carrinho")
console.log("Digite 6 para comprar")

let verify = true

while(verify != false ){
    let option = readlineSync.questionInt("\nDigite uma opcao: ")
    switch(option){
        case 1:
            let nameItem = readlineSync.question("Adicione o nome do item: ")
            let priceItem = readlineSync.questionFloat("Adicione o preco do item: ")
            let quantityItem = readlineSync.questionInt("Informe a quantidade desejada: ")
            console.log("Adicionando...")
            const item = await createItem(nameItem, priceItem, quantityItem)
            cartService.addItem(myCart, item)
            cartService.displayCart(myCart)
            break
        case 2:
            let selectItem = readlineSync.questionInt("Qual indice da lista gostaria de remover: ")
            cartService.removeItem(myCart, selectItem)
            console.log("Removendo...")
            cartService.displayCart(myCart)
            break

        case 3:
            let increaseItem = readlineSync.questionInt("Qual indice da lista gostaria de acrescentar uma unidade: ")
            cartService.increaseItem(myCart, increaseItem)
            console.log("Aumentando quantidade...")
            cartService.displayCart(myCart)
            break

        case 4: 
            let decreaseItem = readlineSync.questionInt("Qual indice da lista gostaria de diminuir uma unidade: ")
            cartService.decreaseItem(myCart, decreaseItem)
            console.log("Diminuindo quantidade...")
            cartService.displayCart(myCart)
            break

        case 5:
            cartService.calcTotal(myCart)
            break

        default:
            if(option > 6){
                console.log("Obrigado por comprar aqui!")
              verify = false   
            }
            break
    }
    
}

