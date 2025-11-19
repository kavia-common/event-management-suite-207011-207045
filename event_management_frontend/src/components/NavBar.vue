<template>
  <nav class="navbar">
    <div class="brand">
      <span class="logo">🎟️</span>
      <span class="title">Event Manager</span>
    </div>
    <slot />
  </nav>
</template>

<style scoped>
.navbar {
  display: flex;
  align-items: center;
  background: #ffffff;
  color: #3b82f6;
  border-bottom: 1px solid #e5e7eb;
  height: 56px;
  padding: 0 1.5rem;
  box-shadow: 0 2px 8px 0 rgba(59, 130, 246, 0.05);
}
.brand {
  display: flex;
  align-items: center;
  font-weight: bold;
  font-size: 1.15rem;
  gap: 0.5rem;
}
.logo {
  font-size: 1.3rem;
}
.title {
  color: #3b82f6;
  letter-spacing: 1px;
}
</style>
