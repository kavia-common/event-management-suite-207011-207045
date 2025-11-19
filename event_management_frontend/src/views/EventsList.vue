<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import api from "../services/api";

interface Event {
  id: number;
  title: string;
  location: string;
  start_time: string;
  end_time: string;
}

const loading = ref(true);
const error = ref("");
const events = ref<Event[]>([]);
const router = useRouter();

const fetchEvents = async () => {
  loading.value = true;
  error.value = "";
  try {
    const res = await api.get("/events");
    events.value = res.data.events || res.data || [];
  } catch (e: unknown) {
    const err = e as { response?: { data?: { message?: string } } };
    error.value = err?.response?.data?.message || "Failed to load events.";
  } finally {
    loading.value = false;
  }
};

const goToDetail = (eventId: number) => {
  router.push(`/events/${eventId}`);
};

const goToCreate = () => {
  router.push("/events/create");
};

onMounted(fetchEvents);
</script>

<template>
  <section>
    <div class="header">
      <h2>Events</h2>
      <button class="create-btn" @click="goToCreate">+ Create Event</button>
    </div>
    <div v-if="loading" class="loading">Loading events…</div>
    <div v-if="error" class="error">{{ error }}</div>
    <table v-if="!loading && !error && events.length" class="event-table">
      <thead>
        <tr>
          <th>Title</th>
          <th>Location</th>
          <th>Start</th>
          <th>End</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="event in events" :key="event.id" @click="goToDetail(event.id)">
          <td>{{ event.title }}</td>
          <td>{{ event.location }}</td>
          <td>{{ new Date(event.start_time).toLocaleString() }}</td>
          <td>{{ new Date(event.end_time).toLocaleString() }}</td>
        </tr>
      </tbody>
    </table>
    <div v-else-if="!loading && !error">
      <p>No events found. Be the first to <a href="#" @click.prevent="goToCreate">create one</a>!</p>
    </div>
  </section>
</template>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.4rem;
}
.header h2 {
  color: #3b82f6;
  font-size: 1.4rem;
  margin: 0;
  letter-spacing: 1px;
}
.create-btn {
  background: #3b82f6;
  color: #fff;
  border: none;
  border-radius: 5px;
  padding: 0.7rem 1.2rem;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  box-shadow: 0 1px 4px 0 rgba(59,130,246,.09);
  transition: background 0.17s;
}
.create-btn:hover { background: #2563eb; }
.event-table {
  width: 100%;
  border-spacing: 0;
  border-radius: 7px;
  background: #f8fafc;
  box-shadow: 0 2px 9px 0 rgba(100,116,139,.04);
  overflow: hidden;
}
.event-table th, .event-table td {
  padding: 0.85rem 1.2rem;
  text-align: left;
}
.event-table th {
  background: #e0eafa;
  color: #2563eb;
  font-weight: 600;
}
.event-table tbody tr {
  cursor: pointer;
  border-top: 1px solid #e5e7eb;
  transition: background 0.06s;
}
.event-table tbody tr:hover {
  background: #e6f2ff;
}
.loading, .error {
  padding: 1.4rem 1rem;
  color: #3b82f6;
}
.error { color: #ef4444; }
</style>
