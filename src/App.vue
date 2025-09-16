<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
    <div class="container">
      <router-link to="/" class="navbar-brand">Vue Midterm</router-link>
      <div>
        <router-link to="/" class="btn btn-outline-light me-2">Login</router-link>
        <router-link to="/posts" class="btn btn-outline-light me-2">Posts</router-link>
        <router-link to="/search" class="btn btn-outline-light">User Search</router-link>
      </div>
    </div>
  </nav>
  <router-view />
</template>

