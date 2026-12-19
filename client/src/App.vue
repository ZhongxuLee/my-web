<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div class="app">
    <header class="navbar">
      <router-link to="/" class="logo">我的个人网站</router-link>
      <nav class="nav-links">
        <router-link to="/">首页</router-link>
        <router-link to="/blog">文章</router-link>
        <router-link to="/works">作品</router-link>
        <router-link to="/about">关于</router-link>
      </nav>
    </header>

    <main class="main">
      <router-view />
    </main>

    <footer class="footer">
      <p>© 2026 我的个人网站 · 用 Vue 3 构建</p>
    </footer>
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 2rem;
  height: 60px;
  background: #fff;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
  position: sticky;
  top: 0;
  z-index: 100;
}

.logo {
  font-size: 1.2rem;
  font-weight: 700;
  color: #3b82f6;
  text-decoration: none;
}

.nav-links {
  display: flex;
  gap: 1.5rem;
}

.nav-links a {
  color: #555;
  text-decoration: none;
  font-size: 0.95rem;
}

.nav-links a.router-link-active {
  color: #3b82f6;
  font-weight: 600;
}

.main {
  flex: 1;
  max-width: 960px;
  width: 100%;
  margin: 0 auto;
  padding: 2rem;
}

.footer {
  text-align: center;
  padding: 1.5rem;
  color: #999;
  font-size: 0.85rem;
}
</style>
