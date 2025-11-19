<script setup lang="ts">
import { ref, onMounted } from "vue";
import api from "../services/api";

interface Attendee {
  id: number;
  name: string;
  email: string;
}
const attendees = ref<Attendee[]>([]);
const loading = ref(false);
const error = ref("");
const name = ref("");
const email = ref("");
const registering = ref(false);

const fetchAttendees = async () => {
  loading.value = true;
  error.value = "";
  try {
    const res = await api.get("/attendees");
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
    error.value = "Name and email required";
    return;
  }
  registering.value = true;
  error.value = "";
  try {
    await api.post("/attendees", {
      name: name.value,
      email: email.value,
    });
    name.value = "";
    email.value = "";
    fetchAttendees();
  } catch (e: unknown) {
    const err = e as { response?: { data?: { message?: string } } };
    error.value = err?.response?.data?.message || "Failed to register";
  } finally {
    registering.value = false;
  }
};

onMounted(fetchAttendees);
</script>

<template>
  <section>
    <h2>All Attendees</h2>
    <form @submit.prevent="registerAttendee" class="attendee-form">
      <input v-model="name" type="text" placeholder="Full name" required />
      <input v-model="email" type="email" placeholder="Email" required />
      <button :disabled="registering">{{ registering ? "Registering..." : "Register" }}</button>
    </form>
    <div v-if="error" class="error">{{ error }}</div>
    <ul>
      <li v-for="a in attendees" :key="a.id">
        {{ a.name }} – <span class="email">{{ a.email }}</span>
      </li>
    </ul>
    <div v-if="!loading && !attendees.length"><i>No attendees yet.</i></div>
  </section>
</template>
<style scoped>
h2 { color: #3b82f6; margin-bottom: 1.2rem; }
.attendee-form {
  display: flex;
  gap: 0.7rem;
  margin-bottom: .8rem;
}
.attendee-form input {
  border: 1px solid #bdc5d1;
  border-radius: 4px;
  padding: 0.38rem 0.9rem;
  font-size: .94rem;
}
.attendee-form button {
  background: #06b6d4;
  color: #fff;
  border: none;
  border-radius: 4px;
  padding: 0.39rem 1rem;
  cursor: pointer;
}
ul { padding-left: 1.3em; }
li { margin-bottom: .6em; }
.email { color: #64748b; }
.error { color: #ef4444; font-size: 1em; }
</style>
