import { validate_email, INVALID_EMAIL } from '@/modules/email.js'

export class CartItem {
  constructor(product_id, title, quanity, price, cost) {
    this.product_id = product_id
    this.title = title
    this.quanity = quanity
    this.price = price
    this.cost = cost
  }
}

export class Cart {
  constructor(user_email, cart_items) {
    this.email = user_email
    this.items = cart_items
  }
}

const INVALID_TITLE = "title is not valid"
const INVALID_ID = "id is not valid"
const INVALID_QUANITY = "quanity is not valid"
const INVALID_PRICE = "price is not valid"
const INVALID_COST = "cost is not valid"

const validate_title = (vl) => /^[a-zA-Zа-яА-Я0-9\s]{4,255}$/.test(vl)
const validate_quanity = (vl) => /^[0-9]{0,999999}$/.test(vl)
const validate_id = (vl) => /^[0-9]{0,999999}$/.test(vl)
const validate_price = (vl) => /^[0-9]{0,999999}$/.test(vl)

export const mk_cart_item = (product_id, title, quanity, price, cost) => {
  if (!validate_id(product_id))
    return {ok: false, error: INVALID_ID}

  if (!validate_title(title))
    return {ok: false, error: INVALID_TITLE}

  if (!validate_quanity(quanity))
    return {ok: false, error: INVALID_QUANITY}

  if (!validate_price(price))
    return {ok: false, error: INVALID_PRICE}

  if (!validate_price(cost))
    return {ok: false, error: INVALID_COST}

  return {ok: true, item: new CartItem(product_id, title, quanity, price, cost)}
}

export const mk_cart = (email, items) => {
  if (!validate_email(email))
    return {ok: false, error: INVALID_EMAIL}

  return {ok: true, cart: new Cart(email, items)}
}

export const product_in_cart = (cart, product_name) => {
  const some = cart.items.find(item => item.title === product_name)

  if (some) return true

  return false
}

export const append_to_cart = (cart, new_item) => {
  if (product_in_cart(cart, new_item.title))
    return {ok: true, cart: cart}

  return mk_cart(cart.email, [...cart.items, new_item])
}

export const clear_cart = (cart) => {
  return mk_cart(cart.email, [])
}

export const update_cart_item = (cart, updated_item) => {
  if (!product_in_cart(cart, updated_item.title))
    return { ok: false, error: 'product not found' }
  
  const updated_items = cart.items.map(item => 
    item.title === updated_item.title ? { ...item, ...updated_item } : item
  )
  
  return mk_cart(cart.email, updated_items)
}

export const is_cart_empty = (cart) => {
  if (!cart.items) return true
  if (cart.items.length === 0) return true

  return false
}

export const add_product_quantity = (item, quantity) => {
  return mk_cart_item(
    item.product_id,
    item.title,
    quantity,
    item.price,
    item.price * quantity
  )
}

export const get_product_from_cart = (cart, product_name) => {
  const item = cart.items.find(item => item.title === product_name)

  if (item)
    return {ok: true, item: item}

  return {ok: false, status: 'product not found'}
}

export const remove_product_from_cart = (cart, product_name) => {
  return mk_cart(
    cart.email,
    cart.items.filter(item => item.title !== product_name)
  )
}
