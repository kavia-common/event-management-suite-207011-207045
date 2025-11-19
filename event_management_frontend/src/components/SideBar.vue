<template>
  <aside class="sidebar">
    <router-link to="/events" class="nav-link" active-class="active">
      <span>Events</span>
    </router-link>
    <router-link to="/events/create" class="nav-link" active-class="active">
      <span>Create Event</span>
    </router-link>
    <router-link to="/attendees" class="nav-link" active-class="active">
      <span>Attendees</span>
    </router-link>
    <router-link to="/tickets" class="nav-link" active-class="active">
      <span>Tickets</span>
    </router-link>
    <router-link to="/schedule" class="nav-link" active-class="active">
      <span>Schedule</span>
    </router-link>
  </aside>
</template>

<style scoped>
.sidebar {
  min-width: 180px;
  width: 195px;
  background: #f8fafc;
  padding: 1.2rem 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  height: 100vh;
  border-right: 1px solid #e5e7eb;
  box-shadow: 2px 0 5px 0 rgba(100,116,139,.03);
}
.nav-link {
  display: flex;
  align-items: center;
  color: #64748b;
  padding: 0.85rem 1.4rem;
  border-radius: 8px 0 0 8px;
  text-decoration: none;
  transition: background 0.1s, color 0.2s;
  font-weight: 500;
  font-size: 1rem;
}
.nav-link.active, .nav-link.router-link-exact-active {
  color: #3b82f6;
  background: rgba(59, 130, 246, 0.1);
}
.nav-link:hover {
  background: rgba(59, 130, 246, 0.14);
  color: #3b82f6;
}
</style>
