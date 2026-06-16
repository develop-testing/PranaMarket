<script>
  import { PhoneOutline } from "flowbite-svelte-icons"
  import { Navbar, NavBrand, NavHamburger, NavUl, NavLi, MegaMenu } from "flowbite-svelte"
  import { is_auth, logout } from '@/lib/stores/test_bck_user.js'

  const logout_from_session = async () => {
    await logout()
    window.location.href = "/"
  }

</script>

<header class="sticky px-4">
  <div class="container m-auto flex items-center py-4">
    <a href="/" class="w-1/6">
      <img src="/logo.png" class="w-full h-auto">
    </a>
    <div class="w-5/6 lg:w-4/6 flex justify-end md:justify-center">
      <Navbar>
        <NavHamburger />
        <NavUl class=" [&_ul]:!p-0">
          <NavLi href="/">Главная</NavLi>
          <NavLi href="/products">Каталог</NavLi>
          {#if !is_auth()}
          <NavLi href="/auth/login">Войти</NavLi>
          <NavLi href="/auth/registration">Регистрация</NavLi>
          {:else}
          <NavLi href="/shoping-cart">Корзина</NavLi>
          <NavLi onclick={ logout_from_session }>Выйти</NavLi>
          {/if}
        </NavUl>
      </Navbar>
    </div>
    <div class="w-1/6 flex hidden lg:block">
      <div class="flex items-center justify-end">
        <PhoneOutline class="h-7  w-7" color="#396ac7" />
        <a class="text-xl font-bold leading-[1]" href="tel:89999999999">7(999)999-99-99</a>
      </div>
    </div>
  </div>
</header>