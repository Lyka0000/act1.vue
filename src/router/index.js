import { createRouter, createWebHistory } from "vue-router";
import LoginForm from "../components/LoginForm.vue";
import Posts from "../components/Posts.vue";
import UserSearch from "../components/UserSearch.vue";

const routes = [
  { path: "/", component: LoginForm },
  { path: "/posts", component: Posts },
  { path: "/search", component: UserSearch },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
