<template>
  <div class="container mt-5">
    <h2>User Search</h2>
    <form @submit.prevent="searchUser" class="w-50">
      <div class="mb-3">
        <input 
          type="number" 
          v-model="userId"
          placeholder="Enter user ID (1-10)" 
          class="form-control"
          min="1"
          max="10"
          required
        />
      </div>
      <button class="btn btn-primary">Search</button>
    </form>

    <div v-if="loading" class="mt-3">Loading...</div>
    <p v-if="error" class="text-danger mt-3">{{ error }}</p>
    <div v-if="user" class="card mt-3 p-3">
      <h5>{{ user.name }}</h5>
      <p><strong>Email:</strong> {{ user.email }}</p>
      <p><strong>Phone:</strong> {{ user.phone }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const userId = ref("");
const user = ref(null);
const error = ref("");
const loading = ref(false);

async function searchUser() {
  loading.value = true;
  error.value = "";
  user.value = null;
  try {
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userId.value}`);
    if (!res.ok) throw new Error("User not found!");
    user.value = await res.json();
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
}
</script>
