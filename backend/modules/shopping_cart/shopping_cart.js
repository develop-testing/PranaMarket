class CartItem {
    constructor(product_id, title, quanity, price, cost) {
        this.product_id = product_id
        this.title = title
        this.quanity = quanity
        this.price = price
        this.cost = cost
    }
}

class EmptyCartItem {
    constructor(product_id) {
        this.product_id = product_id
    }
}

class CrashedCartItem {
    constructor(error) {
        this.error = error
    }
}

class Cart {
    constructor(user_id, items) {
        this.user_id = user_id
        this.items = items
    }
}

class EmptyCart {
    constructor(user_id) {
        this.user_id = user_id
    }
}

const new_cart_item = (product_id, title, quanity, price, cost) => {
    return new CartItem(product_id, title, quanity, price, cost)
}

const new_cart = (user_id, cart_items) => {
    return new Cart(user_id, cart_items)
}

const append_to_cart = (cart, cart_item) => {
    let items = cart.items

    if (cart instanceof EmptyCart)
        return new_cart(cart.user_id, [cart_item])

    const exists = items.some(item => item.product_id === cart_item.product_id)

    if (!exists) 
        items.push(cart_item)

    return new_cart(cart.user_id, items)
}

const remove_item_from_cart = (cart, item_id) => {
    const updated_items = cart.items.filter(item => item.product_id !== item_id)
    return new_cart(cart.user_id, updated_items)
}

const change_item_quantity = (product_item, quantity) => {
    return new_cart_item(
        product_item.product_id,
        product_item.title,
        quantity,
        product_item.price,
        product_item.cost,
    )
}

const remove_product_item = (product_item) => {
    return new_cart_item(
        product_item.product_id,
        product_item.title,
        -1,
        product_item.price,
        product_item.cost,
    )
} 

module.exports = {
    EmptyCartItem,
    EmptyCart,
    CrashedCartItem,
    new_cart_item,
    new_cart,
    append_to_cart,
    change_item_quantity,
    remove_item_from_cart,
    remove_product_item
}
