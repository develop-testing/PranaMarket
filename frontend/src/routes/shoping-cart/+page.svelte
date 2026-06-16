<script>
  import Section from '@/components/base/section.svelte'
  import ProductsGrid from '@/components/catalog/products-grid.svelte'
  import { ButtonGroup, Button, Input, Select } from 'flowbite-svelte'
  import { Table, TableBody, TableBodyCell, TableBodyRow, TableHead, TableHeadCell } from 'flowbite-svelte'
  import { PlusOutline, MinusOutline } from 'flowbite-svelte-icons'
  
  import { browser } from '$app/environment';
  import { onMount } from 'svelte'
  
  import { redirect_if_not_auth, fetch_profile } from '@/lib/stores/test_bck_user.js'
  import { save_cart, fetch_cart } from '@/lib/stores/test_bck_shoping_cart.js'
  
  import { fetch_product_by_title } from '@/lib/stores/products.js'
  import { only_numbers_with_limit } from '@/modules/numbers.js'

  import {
    clear_cart,
    is_cart_empty,
    get_product_from_cart,
    update_cart_item,
    add_product_quantity,
    remove_product_from_cart
  } from '@/modules/shoping-cart/cart.js'

  let cart = $state({})

  onMount(async () => {
    redirect_if_not_auth()

    const user_email = fetch_profile()

    if (user_email) {
      let result = await fetch_cart(user_email)
      cart = result.cart
    }
  })

  const change_quantity = async (title, value) => {
    const result = fetch_product_by_title(title)

    if (!result.ok) return false

    const product = result.product

    const item_result = get_product_from_cart(cart, product.title)

    if (!item_result) return false

    let item = item_result.item

    let new_value = only_numbers_with_limit(
      Number(value), 0, Number(product.stock)
    )

    item = add_product_quantity(item, new_value).item

    const updated_cart = update_cart_item(cart, item).cart

    const save_result = await save_cart(cart, updated_cart)

    cart = save_result.cart
  }

  const remove = async (title) => {
    const update = remove_product_from_cart(cart, title)

    if (!update.ok) return false
    
    const result = await save_cart(cart, update.cart)

    cart = result.cart
  }

  const create_order = async () => {
    let updated_cart = clear_cart(cart).cart
    updated_cart = await save_cart(cart, updated_cart)
    cart = updated_cart
  }
</script>

<Section>
    {#snippet title()}Корзина{/snippet}
    {#snippet content()}
    {#if !is_cart_empty(cart)}
    <div class="mb-6">
      <Table>
        <TableHead class="bg-[#396ac7] text-white">
          <TableHeadCell>Название</TableHeadCell>
          <TableHeadCell>Кол-во</TableHeadCell>
          <TableHeadCell class="text-right">Цена</TableHeadCell>
          <TableHeadCell class="text-right">Стоимость</TableHeadCell>
          <TableHeadCell class="text-right"></TableHeadCell>
        </TableHead>
        <TableBody>
          {#each cart.items as item}
          <TableBodyRow class="border-black text-black">
            <TableBodyCell>{item.title}</TableBodyCell>
            <TableBodyCell>
              <ButtonGroup>
                <Button onclick={() => change_quantity(item.title, item.quanity - 1)}>
                  <MinusOutline />
                </Button>
                <Input
                  type="text"
                  oninput={(e) => change_quantity(item.title, e.target.value)}
                  value={item.quanity}
                />
                <Button onclick={() => change_quantity(item.title, item.quanity + 1)}>
                  <PlusOutline />
                </Button>
              </ButtonGroup>
            </TableBodyCell>
            <TableBodyCell class="text-right">{item.price}</TableBodyCell>
            <TableBodyCell class="text-right">{item.cost}</TableBodyCell>
            <TableBodyCell class="text-right">
              <Button onclick={(e) => remove(item.title)} color="red">
                ✕
              </Button>
            </TableBodyCell>
          </TableBodyRow>
          {/each}
        </TableBody>
      </Table>
    </div>
    <div class="text-right">
      <Button onclick={create_order} class="bg-[#396ac7] hover:bg-black" type="button">
        Оформит заказ
      </Button>
    </div>
    {:else}
    <div class="text-center text-5xl my-12">Корзина пуста</div>
    {/if}
    {/snippet}
</Section>
