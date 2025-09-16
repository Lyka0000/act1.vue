<template>
  <div class="container mt-5">
    <h2>Login Form</h2>
    <form @submit.prevent="handleSubmit" class="w-50">
      <div class="mb-3">
        <label>Email</label>
        <input 
          type="email" 
          class="form-control"
          v-model="email"
          required
        />
      </div>
      <div class="mb-3">
        <label>Password</label>
        <input 
          type="password" 
          class="form-control"
          v-model="password"
          required
          minlength="6"
        />
      </div>
      <button class="btn btn-primary">Login</button>
      <p v-if="error" class="text-danger mt-2">{{ error }}</p>
    </form>
  </div>
</template>

<script setup>
import { ref } from "vue";

const email = ref("");
const password = ref("");
const error = ref("");

function handleSubmit() {
  if (!email.value.includes("@")) {
    error.value = "Invalid email format!";
    return;
  }
  if (password.value.length < 6) {
    error.value = "Password must be at least 6 characters!";
    return;
  }
  error.value = "";
  alert(`Welcome ${email.value}`);
}
</script>
