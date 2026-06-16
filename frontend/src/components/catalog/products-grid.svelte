<script>
    import { Card } from "flowbite-svelte"
    let { products } = $props()
</script>

<div class="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
  {#each products as product}
  <Card img={product.image} class="flex flex-col [&_img]:object-cover [&_img]:h-40 lg:[&_img]:h-80">
    <div class="max-lg:mx-3 m-6 flex flex-col flex-1">
      <a
        href="/products/{product.id}"
        data-sveltekit-reload
        class="flex-1 mb-2 text-1xl lg:text-2xl font-bold tracking-tight text-gray-900 dark:text-white line-clamp-2 hover:text-[#396ac7] transition duration-300"
      >
        {product.title}
      </a>
      <p class="mb-3 max-lg:text-sm leading-tight font-normal text-gray-700 dark:text-gray-400 line-clamp-3">
        {product.descr}
      </p>
      <p class="mb-3 text-2xl leading-tight font-bold text-black">
        {product.price} руб
      </p>
    </div>
  </Card>
  {/each}
</div>