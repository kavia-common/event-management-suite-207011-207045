<script setup lang="ts">
import NavBar from './components/NavBar.vue'
import SideBar from './components/SideBar.vue'
</script>

<template>
  <div class="app-shell">
    <NavBar />
    <div class="body">
      <SideBar />
      <main class="main-content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<style scoped>
.app-shell {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: #f1f5f9;
}
.body {
  display: flex;
  flex: 1;
  min-height: 0;
}
.main-content {
  flex: 1;
  padding: 2rem 2.7rem 2rem 2.7rem;
  background: #fff;
  min-height: 100vh;
}
@media (max-width: 800px) {
  .body {
    flex-direction: column;
  }
  .main-content {
    padding: 1rem;
  }
}
</style>
