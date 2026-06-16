const { get_connection } = require('../mysql_database/database.js')
const { EmptyCartItem, EmptyCart, CrashedCartItem, new_cart_item, new_cart } = require('./shopping_cart.js')


const fetch_shoping_cart = async (user_id) => {
    const connection = await get_connection()
    const [products] = await connection.execute("SELECT * FROM `SHOPING_CART` WHERE user_id =?", [user_id])

    let items = []

    for (key in products) {
        items.push(new_cart_item(
            Number(products[key].product_id),
            products[key].name,
            Number(products[key].quanity),
            products[key].price,
            products[key].cost
        ))
    }

    if (items.length === 0)
        return new EmptyCart(user_id)

    return new_cart(user_id, items)
}


const save_shoping_cart = async (cart) => {
    const connection = await get_connection()

    const user_id = cart.user_id
    const data = cart.items.map(item => [item.product_id, user_id, item.title, item.quanity, item.price, item.cost ])

    if (data.length === 0) shoping_cart

    await connection.query(
        "INSERT IGNORE INTO `SHOPING_CART` (`product_id`, `user_id`, `name`, `quanity`, `price`, `cost`) VALUES ?",
        [data]
    )

    return cart
}


const remove_product_from_cart = async (user_id, product_id) => {
    const connection = await get_connection()

    await connection.query(
        "DELETE FROM `SHOPING_CART` WHERE `user_id`=? AND product_id=?",
        [user_id, product_id]
    )
}


const fetch_product_item = async (user_id, product_id) => {
    const connection = await get_connection()

    const [result] = await connection.query(
        "SELECT * FROM `SHOPING_CART` WHERE `user_id`=? AND product_id=?",
        [user_id, product_id]
    )
    
    if (result.length === 0)
        return new EmptyCartItem(product_id)
    
    return new_cart_item(result[0].product_id, result[0].quanity)
}


const update_shoping_item = async (user_id, product_item) => {
    const connection = await get_connection()
    
    const [result] = await connection.query(
        "UPDATE `SHOPING_CART` SET quanity = ? WHERE `user_id` = ? AND `product_id` = ?",
        [product_item.quanity, user_id, product_item.product_id]
    )

    if (result.affectedRows === 0)   
        return new CrashedCartItem("product item not found")

    return product_item
}


const delete_shoping_item = async (user_id, product_item) => {
    if (product_item.quanity !== -1 )
        return new CrashedCartItem("product item is correct")

    const connection = await get_connection()

    const [result] = await connection.query(
        "DELETE FROM `SHOPING_CART` WHERE `product_id` = ? AND `user_id` = ?",
        [product_item.product_id, user_id]
    )

    if (result.affectedRows === 0)   
        return new CrashedCartItem("product item not found")

    return product_item
}


module.exports = {
    fetch_shoping_cart,
    save_shoping_cart,
    remove_product_from_cart,
    fetch_product_item,
    update_shoping_item,
    delete_shoping_item
}
