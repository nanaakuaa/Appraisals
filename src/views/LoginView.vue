<template>
  <div class="page">
    <div class="login-box">
      <h1 class="title">
        mNotify Appraisal System
      </h1>
      <p class="h1">Sign in to your account</p>
      <div class="mb-4">
        <!-- Role Selection (Removed) -->
</div>

      <!-- Email Field -->
      <label class="font-semibold block mb-1 text-gray-700">Email address or Employee ID:</label>
      <input
        v-model="email"
        type="text"
        placeholder="e.g. name@example.com"
        class="border w-full p-2 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <!-- Password Field -->
      <label class="font-semibold block mb-1 text-gray-700">Password:</label>
      <input
        v-model="password"
        type="password"
        placeholder="Enter password"
        class="border w-full p-2 rounded mb-6 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <!-- Login Button -->
      <button
        @click="login"
        class="login-button"
      >
        Login
      </button>

      <!-- Error Message -->
      <p v-if="error" class="text-red-500 text-center mt-3 text-sm">{{ error }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '../api'

const email = ref('')
const password = ref('')
const error = ref('')
const router = useRouter()


async function login() {
  error.value = ''

  if (!email.value || !password.value ) {
    error.value = 'Please fill in all fields.'
    return
  }

  try {
    const { data } = await api.post('/login', {
      email: email.value,
      password: password.value,
    })

   // Redirect based on role
    if (data.user.role === 'employee') router.push('/employee')
    else if (data.user.role === 'manager') router.push('/manager')
    else if (role.value === 'hr') router.push('/hr')
    else if (role.value === 'ceo') router.push('/ceo')
    else if (role.value === 'admin') router.push('/admin')
  } catch (err) {
    error.value = 'Invalid email, password.'
  }
   }


</script>

<style scoped>
.page {
   background: linear-gradient(135deg, #ffffff, #88aeff);
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}

.login-box {
  background-color: #fff;
  border-radius: 10px;
  padding: 2rem;
  width: 400px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 1);
}
.login-box input {
  width: 100%;
  padding: 10px;
  margin-bottom: 1rem;
  border: 1px solid #ccc;
  border-radius: 6px;
}


.login-button {
  background-color: #007bff;
  color: white;
  border: none;
  padding: 12px 20px;
  border-radius: 6px;
  cursor: pointer;
  width: 100%;
  font-size: 16px;
  transition: background-color 0.3s;
}

/* Login button hover effect (separate) */
.login-btn:hover {
  background-color: #0056b3; /* darker blue */
}

/* Page title and headings */
.title {
  text-align: center;
  margin-bottom: 1rem;
  color: orange;
}

.h1 {
  text-align: center;
  margin-bottom: 1rem;
}


</style>
