const { get_connection } = require('../mysql_database/database.js')
const { new_product } = require('./product.js')

const fetch_products = async (product_filter) => {
    out = []

    const connection = await get_connection()

    const [products] = await connection.execute("SELECT * FROM `PRODUCTS` ORDER BY `product_id` LIMIT ? OFFSET ?", [
        product_filter.limit, product_filter.offset
    ])

    for (key in products) {
        out.push(new_product(
            products[key].product_id,
            products[key].name,
            products[key].image,
            products[key].descr,
            products[key].price,
            products[key].stock
        ))
    }

    return out
}

const fetch_product_by_id = async (product_id) => {
    const connection = await get_connection()

    const [product] = await connection.execute(
        "SELECT * FROM `PRODUCTS` WHERE `product_id`=?",
        [product_id]
    )

    return new_product(
        product[0].product_id,
        product[0].name,
        product[0].image,
        product[0].descr,
        product[0].price,
        product[0].stock
    )
}

module.exports = { fetch_products, fetch_product_by_id }