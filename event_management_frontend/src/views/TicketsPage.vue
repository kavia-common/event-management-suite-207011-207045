<script setup lang="ts">
import { ref, onMounted } from "vue";
import api from "../services/api";

interface Ticket {
  id: number;
  type: string;
  status: string;
  owner?: { name?: string; email?: string };
}
const tickets = ref<Ticket[]>([]);
const loading = ref(false);
const error = ref("");
const creating = ref(false);

const fetchTickets = async () => {
  loading.value = true;
  error.value = "";
  try {
    const res = await api.get("/tickets");
    tickets.value = res.data.tickets || res.data || [];
  } catch (e: unknown) {
    const err = e as { response?: { data?: { message?: string } } };
    error.value = err?.response?.data?.message || "Could not fetch tickets.";
  } finally {
    loading.value = false;
  }
};

// Example: create a new ticket (minimal info)
const createTicket = async () => {
  creating.value = true;
  error.value = "";
  try {
    await api.post("/tickets", {});
    fetchTickets();
  } catch (e: unknown) {
    const err = e as { response?: { data?: { message?: string } } };
    error.value = err?.response?.data?.message || "Failed to create ticket";
  } finally {
    creating.value = false;
  }
};

const cancelTicket = async (id: number) => {
  error.value = "";
  try {
    await api.delete(`/tickets/${id}`);
    fetchTickets();
  } catch (e: unknown) {
    const err = e as { response?: { data?: { message?: string } } };
    error.value = err?.response?.data?.message || "Failed to cancel ticket";
  }
};

onMounted(fetchTickets);
</script>

<template>
  <section>
    <h2>Tickets</h2>
    <button class="create-btn" :disabled="creating" @click="createTicket">
      {{ creating ? "Creating..." : "Create Ticket" }}
    </button>
    <div v-if="error" class="error">{{ error }}</div>
    <ul>
      <li v-for="t in tickets" :key="t.id">
        <span>Ticket #{{ t.id }} - {{ t.type }} - {{ t.status }}</span>
        <button class="cancel-btn" @click="cancelTicket(t.id)">Cancel</button>
      </li>
    </ul>
    <div v-if="!loading && !tickets.length"><i>No tickets yet.</i></div>
  </section>
</template>

<style scoped>
h2 { color: #3b82f6; margin-bottom: 1rem; }
.create-btn {
  background: #06b6d4;
  color: #fff;
  border: none;
  border-radius: 4px;
  padding: 0.48rem 1.1rem;
  font-size: 0.98rem;
  margin-bottom: 0.7rem;
  font-weight: 500;
  cursor: pointer;
}
ul { padding-left: 1.3em; }
li { margin-bottom: .6em; display: flex; align-items: center; gap: 0.8em;}
.cancel-btn {
  background: #64748b;
  color: #fff;
  border: none;
  border-radius: 3px;
  padding: 0.2rem 0.78rem;
  font-weight: 400;
  cursor: pointer;
  font-size: .92em;
  margin-left: 1.1em;
}
.error { color: #ef4444; font-size: 1em; }
</style>
