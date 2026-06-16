const { Router } = require('express')


const {
    EmptyCart,
    EmptyCartItem,
    CrashedCartItem,
    new_cart_item,
    append_to_cart,
    remove_product_item,
    change_item_quantity
} = require('./shopping_cart.js')


const {
    fetch_shoping_cart,
    save_shoping_cart,
    fetch_product_item,
    update_shoping_item,
    delete_shoping_item
} = require('./mysql_shopping_cart.js')


const shoping_cart_router = new Router()


shoping_cart_router.get('/shoping-cart', async (req, res) => {
    try {
        const user_id = req.session.user.userId

        let cart = await fetch_shoping_cart(user_id)

        if (cart instanceof EmptyCart) {
            return res.status(200).json({user_id: cart.user_id, items: []})
        }

        return res.status(200).json(cart)
    } catch(error) {
        return res.status(500).send("application error")
    }
})

shoping_cart_router.post('/shoping-cart', async (req, res) => {
    try {
        const product_id = Number(req.body[0].product_id)
        const title = req.body[0].title ?? ""
        const quantity = Number(req.body[0].quanity) ?? 1
        const price =  Number(req.body[0].price) ?? 0
        const cost =  Number(req.body[0].cost) ?? 0

        const user_id = req.session.user.userId

        if (!product_id) 
            return res.status(400).send("product id is requered")

        if (!quantity)
            return res.status(400).send("quantity is requered")

        let cart = await fetch_shoping_cart(user_id)

        cart = append_to_cart(cart,
            new_cart_item(
                product_id,
                title,
                quantity,
                price,
                cost,
            )
        )

        cart = await save_shoping_cart(cart)

        return res.status(200).send("true")
    } catch(error) {
        return res.status(500).send("application error")
    }
})

shoping_cart_router.patch('/shoping-cart', async (req, res) => {
    //try {
        const product_id = Number(req.body.product_id)
        const quantity = Number(req.body.quantity)
        const user_id = req.session.user.userId

        if (!product_id)
            res.status(400).send("product id is required")
        if (!quantity)
            res.status(400).send("quantity is required")

        let product_item = await fetch_product_item(user_id, product_id)

        if (product_item instanceof EmptyCartItem)
            res.status(400).send("product not found in cart")

        product_item = change_item_quantity(product_item, quantity)

        const result = await update_shoping_item(user_id, product_item)
        
        if (result instanceof CrashedCartItem)
            return res.status(400).send(result.error)

        res.status(200).send("true")
    //} catch(error) {
        //res.status(500).send("application error")
    //}
})

shoping_cart_router.delete('/shoping-cart/:product_id', async (req, res) => {
    try {
        const product_id = Number(req.params.product_id)
        const user_id = req.session.user.userId

        if (!product_id) res.status(400).send("product id is required")

        let product_item = await fetch_product_item(user_id, product_id)

        if (product_item instanceof EmptyCartItem)
            res.status(400).send("product not found in cart")

        product_item = remove_product_item(product_item)

        const result = await delete_shoping_item(user_id, product_item)

        if (result instanceof CrashedCartItem)
            return res.status(400).send(result.error)

        res.status(200).send("true")
    } catch(error) {
        console.log(error)
        res.status(500).send("application error")
    }
})

module.exports = { shoping_cart_router }
