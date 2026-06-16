<script>
  import { onMount } from 'svelte'

  import Section from '@/components/base/section.svelte'
  import ProductsGrid from '@/components/catalog/products-grid.svelte'
  import { Button, Input, Select } from 'flowbite-svelte'

  import { fetch_products } from '@/lib/stores/test_bck_products.js'

  import { filter_by_price, filter_by_name, sort_by_price } from '@/modules/catalog/product.js'

  const products = []
  let show_products = $state([])
  let name = $state('')
  let min_price = $state(0)
  let max_price = $state(999999)
  let sort_value = $state('min')

  const filter = () => {
    show_products = filter_by_price(products, min_price, max_price)
    show_products = filter_by_name(show_products, name.toLowerCase())
    show_products = sort_by_price(show_products, sort_value)
  }

  const drop = () => {
    show_products = products
    min_price = 0
    max_price = 0
    sort_value = 'min'
    name = ''
  }

  onMount(async () => {
    const products = await fetch_products()
    show_products = products
  })
</script>

<Section>
  {#snippet title()}Каталог{/snippet}
  {#snippet content()}
    <div class="mb-6">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div class="w-full">
          <Input
            bind:value={name}
            type="text"
            placeholder="поиск по имени"
          />
        </div>
        <div class="w-full">
          <Input
            bind:value={min_price}
            type="number"
            placeholder="цена от"
          />
        </div>
        <div class="w-full">
          <Input
            bind:value={max_price}
            type="number"
            placeholder="цена до"
          />
        </div>
        <div class="w-full">
          <Select
            bind:value={sort_value}
            items={[
              {value: "max", name: "По возрастанию"},
              {value: "min", name: "По Убыванию"}
            ]}
            placeholder="сортировать по цене"
          />
        </div>
      </div>
      <div>
        <button onclick={filter} class="bg-[#396ac7] hover:bg-black text-white px-4 py-2 rounded cursor-pointer">
          Применить фильтр
        </button>
        <button onclick={drop} class="bg-black hover:bg-black text-white px-4 py-2 rounded cursor-pointer">
          Сбросить фильтр
        </button>
      </div>
    </div>

    <ProductsGrid products={show_products} />
  {/snippet}
</Section>