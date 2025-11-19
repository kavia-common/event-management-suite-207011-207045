<script setup lang="ts">
import { ref, onMounted } from "vue";
import api from "../services/api";

interface ScheduleItem {
  id: number;
  title: string;
  time: string;
  event_id?: number;
}
const scheduleItems = ref<ScheduleItem[]>([]);
const loading = ref(false);
const error = ref("");
const title = ref("");
const time = ref("");
const eventId = ref(""); // For selection

const fetchSchedules = async () => {
  loading.value = true;
  error.value = "";
  try {
    const url = "/schedules";
    // If you want per-event schedules, use `/events/${eventId.value}/schedule`
    const res = await api.get(url);
    scheduleItems.value = res.data.schedules || res.data || [];
  } catch (e: unknown) {
    const err = e as { response?: { data?: { message?: string } } };
    error.value = err?.response?.data?.message || "Could not fetch schedule.";
  } finally {
    loading.value = false;
  }
};

const addScheduleItem = async () => {
  if (!title.value || !time.value) {
    error.value = "Title and time required";
    return;
  }
  error.value = "";
  try {
    await api.post("/schedules", {
      title: title.value,
      time: time.value,
      event_id: eventId.value
    });
    title.value = "";
    time.value = "";
    fetchSchedules();
  } catch (e: unknown) {
    const err = e as { response?: { data?: { message?: string } } };
    error.value = err?.response?.data?.message || "Failed to add item";
  }
};

onMounted(fetchSchedules);
</script>

<template>
  <section>
    <h2>Schedule</h2>
    <!-- Optionally, select an event to filter -->
    <form @submit.prevent="addScheduleItem" class="sched-form">
      <input v-model="title" type="text" placeholder="Activity" required />
      <input v-model="time" type="datetime-local" required />
      <input v-model="eventId" type="number" placeholder="Event ID (optional)" />
      <button>Add Item</button>
    </form>
    <div v-if="error" class="error">{{ error }}</div>
    <ul>
      <li v-for="s in scheduleItems" :key="s.id">
        <b>{{ s.title }}</b> — <span>{{ new Date(s.time).toLocaleString() }}</span>
        <span v-if="s.event_id" class="eventid">[Event {{ s.event_id }}]</span>
      </li>
    </ul>
    <div v-if="!loading && !scheduleItems.length"><i>No scheduled items.</i></div>
  </section>
</template>
<style scoped>
h2 { color: #3b82f6; margin-bottom: 1rem; }
.sched-form {
  display: flex;
  gap: 0.7rem;
  margin-bottom: .8rem;
}
.sched-form input {
  border: 1px solid #bdc5d1;
  border-radius: 4px;
  padding: 0.38rem 0.9rem;
  font-size: .95rem;
}
.sched-form button {
  background: #3b82f6;
  color: #fff;
  border: none;
  border-radius: 4px;
  padding: 0.39rem 1rem;
  cursor: pointer;
}
ul { margin: 0; padding: 0 0 0 1.3em; }
li { margin-bottom: .5em; }
.eventid { color: #64748b; font-size: 0.96em; margin-left: 2em; }
.error { color: #ef4444; }
</style>
