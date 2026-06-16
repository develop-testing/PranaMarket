const { Router } = require('express')
const { new_products_filter } = require('./product.js')
const { fetch_products, fetch_product_by_id } = require('./mysql_products.js')

const product_router = Router()

product_router.get('/products', async (req, res) => {
    try {
        const params = req.query;

        const products = await fetch_products(
            new_products_filter(
                String(params.offset ?? 0),
                String(params.limit ?? 9999),
                0
            )
        )

        res.status(200).json(products)
    } catch (error) {
        return res.status(500).send("application error")
    }
})

product_router.get('/product/:id', async (req, res) => {
    try {
        const product = await fetch_product_by_id(req.params.id)
        res.status(200).json(product)
    } catch (error) {
        return res.status(500).send("application error")
    }
})

module.exports = { product_router }