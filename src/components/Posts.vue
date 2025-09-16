<template>
  <div class="container mt-5">
    <h2>Blog Posts</h2>
    <button class="btn btn-success mb-3" @click="fetchPosts">Load Posts</button>
    <div v-if="loading">Loading...</div>
    <div v-if="error" class="text-danger">{{ error }}</div>
    <ul class="list-group">
      <li v-for="post in posts" :key="post.id" class="list-group-item">
        <strong>{{ post.title }}</strong>
        <p>{{ post.body }}</p>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref } from "vue";

const posts = ref([]);
const loading = ref(false);
const error = ref("");

async function fetchPosts() {
  loading.value = true;
  error.value = "";
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
    if (!res.ok) throw new Error("Failed to fetch posts");
    posts.value = await res.json();
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
}
</script>
