<script>
  import { onMount } from 'svelte'
  import Section from '@/components/base/section.svelte'
  import ProductsGrid from '@/components/catalog/products-grid.svelte'
  import { Card, Button, Toggle } from 'flowbite-svelte'

  import { fetch_products } from '@/lib/stores/test_bck_products.js'
  
  let products = $state([])

  onMount(async () => {
    products = await fetch_products()
  })
</script>

<section class="my-12 container relative">
  <div class="flex justify-center items-center flex-col w-full aspect-[1/1] md:aspect-[3/1] bg-[url('/banner.webp')] bg-cover bg-center p-4 ">
    <div class="text-4xl lg:text-8xl relative z-2 text-white uppercase font-[800]">Прана-Маркет</div>
    <div class="text-2xl lg:text-4xl relative z-2 text-white">Лучший магазин йоги в городе</div>
  </div>
  <div class="absolute top-0 right-0 left-0 bottom-0 z-1 bg-black opacity-60"></div>
</section>

<Section>
  {#snippet title()}О нас{/snippet}
  {#snippet content()}
    <article>
      <p class="py-3 lg:text-2xl">«Прана-Маркет» — это островок тишины для йога-путешественника. Здесь вы найдете живые эко-коврики, деревянные массажеры и органическую косметику без химии. Каждая деталь дышит балансом и помогает настроиться на практику.</p>
      <p class="py-3 lg:text-2xl">Коллекция одежды из переработанного полиэстера и льна не сковывает движения. Медитационные четки, тибетские чаши и натуральные благовония углубляют погружение «здесь и сейчас». Мы выбираем только то, что возвращает осознанность.</p>
      <p class="py-3 lg:text-2xl">«Прана-Маркет» — за осознанное потребление без фанатизма. Каждая покупка становится вкладом в ваш ресурс и планету. Приходите за инвентарем, а уходите с легким телом, ясным умом и чистой совестью.</p>
    </article>
  {/snippet}
</Section>

<Section>
  {#snippet title()}Каталог{/snippet}
  {#snippet content()}<ProductsGrid products={products} />{/snippet}
</Section>
