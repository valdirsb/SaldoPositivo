<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/authStore';

const router = useRouter();
const authStore = useAuthStore();

const name = ref('');
const email = ref('');
const password = ref('');
const confirmPassword = ref('');
const error = ref('');
const loading = ref(false);

const handleRegister = async () => {
  // Validações
  if (!name.value || !email.value || !password.value || !confirmPassword.value) {
    error.value = 'Por favor, preencha todos os campos';
    return;
  }

  if (password.value !== confirmPassword.value) {
    error.value = 'As senhas não coincidem';
    return;
  }

  if (password.value.length < 6) {
    error.value = 'A senha deve ter no mínimo 6 caracteres';
    return;
  }

  loading.value = true;
  error.value = '';

  try {
    await authStore.register({
      name: name.value,
      email: email.value,
      password: password.value,
    });
    router.push('/');
  } catch (err: any) {
    error.value = err.response?.data?.error?.message || 'Erro ao criar conta';
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 px-4">
    <div class="card max-w-md w-full">
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold text-gray-900">Plano de Despesas</h1>
        <p class="text-gray-600 mt-2">Crie sua conta</p>
      </div>

      <form @submit.prevent="handleRegister" class="space-y-4">
        <div>
          <label for="name" class="label">Nome completo</label>
          <input
            id="name"
            v-model="name"
            type="text"
            class="input"
            placeholder="Seu nome"
            required
            :disabled="loading"
          />
        </div>

        <div>
          <label for="email" class="label">Email</label>
          <input
            id="email"
            v-model="email"
            type="email"
            class="input"
            placeholder="seu@email.com"
            required
            :disabled="loading"
          />
        </div>

        <div>
          <label for="password" class="label">Senha</label>
          <input
            id="password"
            v-model="password"
            type="password"
            class="input"
            placeholder="Mínimo 6 caracteres"
            required
            :disabled="loading"
          />
        </div>

        <div>
          <label for="confirmPassword" class="label">Confirmar senha</label>
          <input
            id="confirmPassword"
            v-model="confirmPassword"
            type="password"
            class="input"
            placeholder="Digite a senha novamente"
            required
            :disabled="loading"
          />
        </div>

        <div v-if="error" class="p-3 bg-red-50 border border-red-200 rounded-lg">
          <p class="text-sm text-red-600">{{ error }}</p>
        </div>

        <button
          type="submit"
          class="btn btn-primary w-full"
          :disabled="loading"
        >
          {{ loading ? 'Criando conta...' : 'Criar conta' }}
        </button>
      </form>

      <div class="mt-6 text-center">
        <p class="text-sm text-gray-600">
          Já tem uma conta?
          <router-link to="/login" class="text-primary-600 hover:text-primary-700 font-medium">
            Faça login
          </router-link>
        </p>
      </div>
    </div>
  </div>
</template>
