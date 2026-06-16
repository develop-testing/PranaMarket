<script lang="ts">
  import { Button, Label, Input, Helper } from 'flowbite-svelte'
  import { Guest, mk_guest } from '@/modules/auth/guest.js'
  import { register_guest } from '@/lib/stores/test_bck_user.js'

  let error = $state('')
  let hasError = $derived(error.length > 0);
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

    const register_status = await register_guest(result.guest.email, password)

    if (register_status.ok)
      window.location.href = '/'
    else
      error = register_status.message
  }
</script>

<div class="w-full lg:w-1/3 m-auto">
  <form onsubmit={submit} class="flex flex-col space-y-6" novalidate>
    <h3 class="mb-4 text-2xl font-medium text-black-900 text-center">
      Регистрация на сайте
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
  </form>
</div>
