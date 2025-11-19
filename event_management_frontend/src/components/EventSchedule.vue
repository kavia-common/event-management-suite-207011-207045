<script setup lang="ts">
import { ref, onMounted, watch } from "vue";
import api from "../services/api";

const props = defineProps<{ eventId: number }>();

interface ScheduleItem {
  id: number;
  title: string;
  time: string;
}
const scheduleItems = ref<ScheduleItem[]>([]);
const loading = ref(false);
const error = ref("");
const title = ref("");
const time = ref("");
const saving = ref(false);

const fetchSchedule = async () => {
  loading.value = true;
  error.value = "";
  try {
    const res = await api.get(`/events/${props.eventId}/schedule`);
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
  saving.value = true;
  error.value = "";
  try {
    await api.post(`/events/${props.eventId}/schedule`, {
      title: title.value,
      time: time.value,
    });
    title.value = "";
    time.value = "";
    fetchSchedule();
  } catch (e: unknown) {
    const err = e as { response?: { data?: { message?: string } } };
    error.value = err?.response?.data?.message || "Failed to add schedule item";
  } finally {
    saving.value = false;
  }
};

onMounted(fetchSchedule);
watch(() => props.eventId, fetchSchedule);
</script>

<template>
  <div>
    <form @submit.prevent="addScheduleItem" class="sched-form">
      <input v-model="title" type="text" placeholder="Activity title" required />
      <input v-model="time" type="datetime-local" required />
      <button :disabled="saving">{{ saving ? "Adding…" : "Add" }}</button>
    </form>
    <div v-if="error" class="error">{{ error }}</div>
    <ul>
      <li v-for="s in scheduleItems" :key="s.id">
        <b>{{ s.title }}</b> – <span>{{ new Date(s.time).toLocaleString() }}</span>
      </li>
    </ul>
    <div v-if="!loading && !scheduleItems.length"><i>No scheduled items.</i></div>
  </div>
</template>

<style scoped>
.sched-form {
  display: flex;
  gap: 0.7rem;
  margin-bottom: .8rem;
}
.sched-form input {
  border: 1px solid #bdc5d1;
  border-radius: 4px;
  padding: 0.38rem 0.9rem;
  font-size: .94rem;
}
.sched-form button {
  background: #06b6d4;
  color: #fff;
  border: none;
  border-radius: 4px;
  padding: 0.39rem 1rem;
  cursor: pointer;
}
.error { color: #ef4444; }
ul { margin: 0; padding: 0 0 0 1.3em; }
li { margin-bottom: .5em; }
</style>
