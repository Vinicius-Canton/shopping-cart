export function addItem(userCart, item){
    userCart.push(item)
}

export function deleteItem(userCart, nameItem){
    const index = userCart.findIndex((item) => item.name === nameItem)

    if(index == -1){
        userCart.splice(index, 1)
        console.log("Item não encontrado; tente novamente")
        return
    }

    if(userCart[index].quantity > 1){
        userCart[index].quantity -= 1
        return
    }

    if(userCart[index].quantity == 1){
        userCart.splice(index, 1)
        return
    }
}

export function increaseItem(userCart, nameItem){
    let selectedItem = nameItem - 1
    if(userCart[selectedItem].quantity >= 1){
        userCart[selectedItem].quantity += 1
        return
    }
    console.log("Indice não encontrado")
}

export function decreaseItem(userCart, nameItem){
    let selectedItem = nameItem - 1
    if(userCart[selectedItem].quantity >= 1){
        userCart[selectedItem].quantity -= 1
        return
    }
    console.log("Indice não encontrado")
}

export function removeItem(userCart, item){
    const selectIndex = item - 1
    console.log(`userCart: ${userCart.length}`)

    if(item >= 0 && item <= userCart.length){
        userCart.splice(selectIndex, 1)
    }

    
}

export async function calcTotal(userCart, item){
    console.log("\n🛒Total do seu carrinho é: ")
    const result = userCart.reduce((total, item) => total + item.subTotal(), 0)
    console.log(`R$ ${result}`)
}

export const displayCart = (userCart)=>{
    console.log("\nlist shopee cart:")
    userCart.forEach((element, index) => {
        console.log(`${index + 1}. ${element.name} - ${element.price} | ${element.quantity}x | subTotal = ${element.price * element.quantity}`)
    });
}