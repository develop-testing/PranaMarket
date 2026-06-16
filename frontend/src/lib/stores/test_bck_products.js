import {Product, mk_product} from '@/modules/catalog/product'

export const fetch_products = async (step = 0, limit = 10) => {
    const res = await fetch(`http://localhost:2222/api/products?limit=${limit}&offset=${step}`)

    const items = await res.json()

    const products = items.map(item => mk_product(
        item.id,
        item.name,
        item.descr,
        item.price,
        'http://localhost:2222/' + item.image,
        item.stock
    ))

    return products
}

export const fetch_product = async (num) => {
    const res = await fetch('http://localhost:2222/api/product/' + num)

    const item = await res.json()

    return mk_product(
        item.id,
        item.name,
        item.descr,
        item.price,
        'http://localhost:2222/' + item.image,
        item.stock
    )
}

export const fetch_product_by_title = (title) => {
  const product = fk_products.filter(item => item.title === title)

  if (!product)
    return {ok: false, error: 'product not found'}

  return {ok: true, product: product[0]} 
}
