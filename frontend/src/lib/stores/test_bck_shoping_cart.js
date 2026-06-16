import { writable } from 'svelte/store'
import { browser } from '$app/environment'
import { mk_cart, mk_cart_item } from '@/modules/shoping-cart/cart.js'

export const fetch_cart = async (email) => {
  const res = await fetch('http://localhost:2222/api/shoping-cart', {credentials: 'include'})
  const data = await res.json()

  const items = data.items.map(
    item => {
      return mk_cart_item(
        item.product_id,
        item.title,
        item.quanity,
        item.price,
        item.cost
      ).item
    }
  )

  return mk_cart(email, items)
}

export const save_cart = async (old_cart, updated_cart) => {
  if (updated_cart.items.length > old_cart.items.length) {
    const added_items = updated_cart.items.filter(updated_item => 
      !old_cart.items.some(old_item => old_item.product_id === updated_item.product_id)
    )
    
    if (added_items.length === 0)
      return {ok: false, message: 'items not added'}

    const res = await fetch('http://localhost:2222/api/shoping-cart', {
      method: 'post',
      headers: {"Content-Type": "application/json",},
      body: JSON.stringify(added_items),
      credentials: 'include'
    })

    const text = await res.text()

    if (!res.ok)
      return {ok: true, message: text}

    if (res.ok)
      return {ok: true, cart: updated_cart}
  }

  if (old_cart.items.length > updated_cart.items.length) {
    const removed_items = old_cart.items.filter(old_item =>
      !updated_cart.items.some(updated_item => updated_item.product_id === old_item.product_id)
    )
    
    if (removed_items === 0)
      return {ok: false, message: 'items not added'}
    
    removed_items.map(async item => {
      await fetch('http://localhost:2222/api/shoping-cart/' + item.product_id, {
        method: 'delete',
        credentials: 'include'
      })
    })

    return {ok: true, cart: updated_cart}
  }

  if (old_cart.items.length === updated_cart.items.length) {
    const changed_items = updated_cart.items.filter(updated_item => {
      const old_item = old_cart.items.find(
        old => old.product_id === updated_item.product_id
      )
      return old_item && old_item.quanity !== updated_item.quanity
    })
    
    changed_items.map(async item => {
      await fetch('http://localhost:2222/api/shoping-cart/', {
        method: 'PATCH',
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({product_id: item.product_id, quantity: item.quanity}),
        credentials: 'include'
      })
    })

    return {ok: true, cart: updated_cart}
  }
}

export const fetch_cart_item = (fetch_cart_item) => {}
