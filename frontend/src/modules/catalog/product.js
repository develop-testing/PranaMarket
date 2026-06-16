export class Product {
  constructor(id, title, descr, price, image, stock) {
    this.id = id
    this.title = title
    this.descr = descr
    this.price = price
    this.image = image
    this.stock = stock
  }
}

const VALIDATE_ERROR = 'is not valid'

const validate_error = field => field + ' ' + VALIDATE_ERROR

const validate_id = id => /[0-9]{1,99}/.test(id)
const validate_title = title => /[A-Za-zА-Яа-я0-9\s]{1,255}/.test(title)
const validate_descr = descr => /[A-Za-zА-Яа-я0-9\s]{1,1000}/.test(descr)
const validate_price = price => /[0-9]{1,999999}/.test(price)
const validate_image = img => /[A-Za-z0-9\-\/\.]{1,1000}/.test(img)
const validate_stock = stock => /[0-9]{1,9999}/.test(stock)

export const mk_product = (id, title, descr, price, image, stock) => {
  if (!validate_id(id))
    return {ok: false, error: validate_error('id')}

  if (!validate_title(title))
    return {ok: false, error: validate_error('title')}

  if (!validate_descr(descr))
    return {ok: false, error: validate_error('descr')}

  if (!validate_price(price))
    return {ok: false, error: validate_error('price')}

  if (!validate_image(image))
    return {ok: false, error: validate_error('image')}

  if (!validate_stock(stock))
    return {ok: false, error: validate_error('stock')}

  return new Product(id, title, descr, price, image, stock)
}

export const filter_by_price = (products, min, max) => {
  return products.filter(product => product.price >= min && product.price <= max)
}

export const filter_by_name = (products, name) => {
  if (name === '') return products
  return products.filter(product => product.title.includes(name))
}

export const sort_by_price = (products, vector) => {
  if (vector === 'max')
    return products.sort((a,b) => a.price - b.price)

  if (vector === 'min')
    return products.sort((a,b) => b.price - a.price)

  return products
}
