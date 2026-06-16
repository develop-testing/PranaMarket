<script>
    let {title, content} = $props();
</script> 

<section class="my-12 container">
    <h1 class="py-3 lg:py-6 mb-3 lg:mb-6 text-3xl lg:text-5xl border-b-4 text-[#396ac7]">
        {@render title?.()}
    </h1>
    {@render content?.()}
</section>