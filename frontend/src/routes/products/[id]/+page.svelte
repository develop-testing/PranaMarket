<script>
  import { page } from '$app/state'
  import { onMount } from 'svelte'
  
  import Section from '@/components/base/section.svelte'
  import ProductsGrid from '@/components/catalog/products-grid.svelte'
  import { ButtonGroup, Button, Input } from 'flowbite-svelte'
  import { PlusOutline, MinusOutline } from 'flowbite-svelte-icons'

  import { mk_cart_item, append_to_cart, product_in_cart } from '@/modules/shoping-cart/cart.js'
  import { only_numbers_with_limit } from '@/modules/numbers.js'

  import { fetch_products, fetch_product } from '@/lib/stores/test_bck_products.js'
  import { fetch_cart, save_cart } from '@/lib/stores/test_bck_shoping_cart.js'
  import { fetch_profile } from '@/lib/stores/test_bck_user.js'

  const { params } = page

  let products = $state(false)
  let product = $state(false)
  let show_button = $state(false)
  let show_login = $state(false)
  let value = $state(0)
  
  onMount(async () => {
    products = await fetch_products(0,4)
    product = await fetch_product(params.id)

    const user_email = fetch_profile()

    if (!user_email) {
      show_login = true
    } else {
      let cart = await fetch_cart(user_email)
      cart = cart.cart
      show_button = !product_in_cart(cart, product.title)
    }
  })

  const filter_quantity_input = (e) => {
    value = only_numbers_with_limit(
      e.target.value,
      0,
      Number(product.stock)
    )
  }

  const plus_one = (e) => {
    const new_value = Number(value) + 1
    value = only_numbers_with_limit(new_value, 0, Number(product.stock))
  }

  const minus_one = () => {
    const new_value = Number(value) - 1
    value = only_numbers_with_limit(new_value, 0, Number(product.stock))
  }

  const add_to_cart = async () => {
    const user_email = fetch_profile()

    let cart = await fetch_cart(user_email)
    cart = cart.cart

    let item = mk_cart_item(
      product.id,
      product.title,
      value,
      product.price,
      Number(value) * Number(product.price)
    ).item
    
    let updated_cart = append_to_cart(cart, item).cart
    cart = save_cart(cart, updated_cart)

    show_button = false
  }
</script>

<Section>
  {#snippet title()}{product.title}{/snippet}
  {#snippet content()}
  <div class="flex flex-wrap">
    {#if product}
    <div class="w-full lg:w-2/4 max-lg:mb-6">
      <img class="h-100 w-full object-contain object-center" src={product.image} alt="">
    </div>
    <div class="w-full lg:w-2/4">
      <div class="mb-6 font-bold">Стоимость: {product.price} руб</div>

      <div class="mb-6 font-bold">Осталось: {product.stock} шт</div>

      <p class="mb-6">{product.descr}</p>

      {#if !show_login}
        {#if show_button}
        <div class="flex items-center gap-4">
          <ButtonGroup>
            <Button onclick={minus_one}><MinusOutline/></Button>
            <Input
              type="text"
              oninput={filter_quantity_input}
              bind:value={value}
            />
            <Button onclick={plus_one}><PlusOutline/></Button>
          </ButtonGroup>
          <Button onclick={add_to_cart} class="bg-[#396ac7] hover:bg-black cursor-pointer" type="button">
            Добавить в корзину
          </Button>
        </div>
        {:else}
        <Button href="/shoping-cart" class="bg-[#396ac7] hover:bg-black cursor-pointer" type="button">
          Перейти в корзину
        </Button>
        {/if}
      {:else}
      <p class="mb-6 font-bold">Пройдите авторизация для приобретения товара</p>
      <Button href="/auth/login" class="bg-[#396ac7] hover:bg-black cursor-pointer" type="button">
        Авторизация
      </Button>
      {/if}
    </div>
    {/if}
  </div>
  {/snippet}
</Section>

<Section>
  {#snippet title()}Похожие товары{/snippet}
  {#snippet content()}<ProductsGrid products={products}/>{/snippet}
</Section>
