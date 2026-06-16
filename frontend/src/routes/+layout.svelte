<script>
  import favicon from '$lib/assets/favicon.svg'
  import '../app.css'
  import Header from "@/components/base/header.svelte"
  import Footer from "@/components/base/footer.svelte"
  let { children } = $props()
</script>

<svelte:head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
</svelte:head>

<Header />

<main class="flex flex-col flex-1 flex-shrink-0 container mx-auto px-4">
  {@render children()}
</main>

<Footer />