<script setup lang="ts">
import { ref, onMounted, watch } from "vue";
import api from "../services/api";

const props = defineProps<{ eventId: number }>();

interface Attendee {
  id: number;
  name: string;
  email: string;
}
const attendees = ref<Attendee[]>([]);
const loading = ref(false);
const error = ref("");
const email = ref("");
const name = ref("");
const registering = ref(false);

const fetchAttendees = async () => {
  loading.value = true;
  error.value = "";
  try {
    const res = await api.get(`/events/${props.eventId}/attendees`);
    attendees.value = res.data.attendees || res.data || [];
  } catch (e: unknown) {
    const err = e as { response?: { data?: { message?: string } } };
    error.value = err?.response?.data?.message || "Could not fetch attendees.";
  } finally {
    loading.value = false;
  }
};

const registerAttendee = async () => {
  if (!email.value || !name.value) {
    error.value = "Email and name required";
    return;
  }
  registering.value = true;
  error.value = "";
  try {
    await api.post(`/events/${props.eventId}/attendees`, {
      name: name.value,
      email: email.value,
    });
    email.value = "";
    name.value = "";
    fetchAttendees();
  } catch (e: unknown) {
    const err = e as { response?: { data?: { message?: string } } };
    error.value = err?.response?.data?.message || "Failed to register attendee";
  } finally {
    registering.value = false;
  }
};

onMounted(fetchAttendees);
watch(() => props.eventId, fetchAttendees);
</script>

<template>
  <div>
    <div v-if="loading">Loading attendees…</div>
    <div v-if="error" class="error">{{ error }}</div>
    <form @submit.prevent="registerAttendee" class="attendee-form">
      <input v-model="name" type="text" placeholder="Full name" required />
      <input v-model="email" type="email" placeholder="Email" required />
      <button :disabled="registering">{{ registering ? "Adding..." : "Add Attendee" }}</button>
    </form>
    <ul v-if="attendees.length">
      <li v-for="a in attendees" :key="a.id">
        {{ a.name }} — <span class="email">{{ a.email }}</span>
      </li>
    </ul>
    <div v-else-if="!loading && !error"><i>No attendees yet.</i></div>
  </div>
</template>

<style scoped>
.attendee-form {
  display: flex;
  gap: 0.7rem;
  margin-bottom: 1.1rem;
}
.attendee-form input {
  border: 1px solid #bdc5d1;
  border-radius: 4px;
  padding: 0.38rem 0.9rem;
  font-size: .94rem;
}
.attendee-form button {
  background: #3b82f6;
  color: #fff;
  border: none;
  border-radius: 4px;
  padding: 0.39rem 1rem;
  cursor: pointer;
}
.error { color: #ef4444; }
.email { color: #64748b; font-size: 0.96em; }
ul { margin: 0; padding: 0 0 0 1.3em; }
li { margin-bottom: .6em; }
</style>
