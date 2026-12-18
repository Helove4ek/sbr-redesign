<script setup>
import AppNav from './components/AppNav.vue'
</script>

<template>
  <div class="app">
    <AppNav />
    <main class="app-main">
      <router-view />
    </main>
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
.app-main {
  flex: 1;
}
</style>