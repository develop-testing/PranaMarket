<script>
  import { Button } from "flowbite-svelte";

  let { children } = $props()
</script>

<button class="bg-[#396ac7] hover:bg-black text-white px-4 py-2 rounded cursor-pointer">
  {@render children?.()}
</button>