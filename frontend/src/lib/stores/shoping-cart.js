import { writable } from 'svelte/store'
import { browser } from '$app/environment'
import { mk_cart, mk_cart_item } from '@/modules/shoping-cart/cart.js'

export const cart_store = writable({email: false, items: false})

export const fetch_cart = (email) => {
  if (cart_store.email && cart_store.items)
    return mk_cart(
      cart_store.email,
      cart_store.items.map(
        item => mk_cart_item(
          item.title,
          item.quanity,
          item.price,
          item.cost
        ).item
      )
    )

  if (browser) {
    const data = JSON.parse(localStorage.getItem('cart_store'))

    if (data) {
      cart_store.email = data.email
      cart_store.items = data.items

      if (cart_store) {
        return mk_cart(
          cart_store.email,
          cart_store.items.map(
            item => mk_cart_item(
              item.title,
              item.quanity,
              item.price,
              item.cost
            ).item
          )
        )
      }
    }
  }

  return mk_cart(email, [])
}

export const save_cart = (cart) => {
  cart_store.email = cart.email
  cart_store.items = cart.items

  localStorage.setItem('cart_store', JSON.stringify({
    email: cart_store.email,
    items: cart_store.items
  }))

  return cart
}

export const fetch_cart_item = (item_title) => {
  if (!browser) return null
  
  const data = cart_store.items?.length 
    ? cart_store 
    : JSON.parse(localStorage.getItem('cart_store') || '{}')
  
  const item = data.items?.find(item => item.title === item_title)
  
  return
    mk_cart_item(item.title, item.quanity, item.price, item.cost).item ||
    mk_cart_item('', 0, 0, 0).item
}
