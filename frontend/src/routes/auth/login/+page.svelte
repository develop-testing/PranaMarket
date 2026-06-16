<script>
  import { Button, Label, Input, Helper } from 'flowbite-svelte'
  import { login_guest } from '@/lib/stores/test_bck_user.js'
  import { Guest, mk_guest } from '@/modules/auth/guest.js'

  let hasError = $derived(error.length > 0);
  let error = $state('')
  let email = $state('')
  let password = $state('')

  const submit = async (e) => {
    e.preventDefault()
    error = ''

    let result = mk_guest(email, password)

    if (!result.ok) {
      error = result.error
      return false
    }

    const login_res = await login_guest(result.guest.email, password)

    if (!login_res.ok) {
      error = login_res.message
      return false
    }

    window.location.href = '/'
  }
</script>

<div class="w-full lg:w-1/3 m-auto">
  <form onsubmit={submit} class="flex flex-col space-y-6" novalidate>
    <h3 class="mb-4 text-2xl font-medium text-black-900 text-center">
      Войти в личный кабинет
    </h3>

    <div class="h-6 text-center">
      {#if hasError}
        <Helper class="text-sm font-medium" color="red">{error}</Helper>
      {/if}
    </div>

    <Label class="space-y-2">
      <span>Email</span>
      <Input 
        bind:value={email} 
        color={hasError ? 'red' : 'base'} 
        type="text" 
        name="email" 
        placeholder="name@company.com" 
      />
    </Label>

    <!-- Поле Пароль -->
    <Label class="space-y-2">
      <span>Пароль</span>
      <Input 
        bind:value={password} 
        color={hasError ? 'red' : 'base'} 
        type="password" 
        name="password" 
      />
    </Label>

    <Button class="bg-[#396ac7] hover:bg-black" type="submit">
      Войти
    </Button>
    
    <div class="text-sm font-medium text-gray-500 dark:text-gray-300">
      Нет аккаунта?
      <a href="/auth/registration" class="text-primary-700 !text-[#396ac7] hover:underline">Регистрация</a>
    </div>
  </form>
</div>
