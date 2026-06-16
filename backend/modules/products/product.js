class Product {
    constructor(id, name, image, descr, price, stock) {
        this.id = id
        this.name = name
        this.image = image
        this.descr = descr
        this.price = price
        this.stock = stock
    }
}

class ProductsFilter {
    constructor(offset, limit, product_id) {
        this.offset = offset
        this.limit = limit
        this.product_id = product_id
    }
}

const new_products_filter = (offset, limit, product_id) => {
    return new ProductsFilter(offset, limit, product_id)
}

const new_product = (id, name, image, descr, price, stock) => {
    return new Product(id, name, image, descr, price, stock)
}

module.exports = { new_products_filter, new_product }