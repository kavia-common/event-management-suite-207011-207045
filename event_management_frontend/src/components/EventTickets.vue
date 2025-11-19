<script setup lang="ts">
import { ref, onMounted, watch } from "vue";
import api from "../services/api";

const props = defineProps<{ eventId: number }>();

interface Ticket {
  id: number;
  type: string;
  status: string;
  owner?: { name?: string; email?: string };
}
const tickets = ref<Ticket[]>([]);
const loading = ref(false);
const error = ref("");

const fetchTickets = async () => {
  loading.value = true;
  error.value = "";
  try {
    const res = await api.get(`/events/${props.eventId}/tickets`);
    tickets.value = res.data.tickets || res.data || [];
  } catch (e: unknown) {
    const err = e as { response?: { data?: { message?: string } } };
    error.value = err?.response?.data?.message || "Could not fetch tickets.";
  } finally {
    loading.value = false;
  }
};

onMounted(fetchTickets);
watch(() => props.eventId, fetchTickets);
</script>

<template>
  <div>
    <div v-if="loading">Loading tickets…</div>
    <div v-if="error" class="error">{{ error }}</div>
    <ul v-if="tickets.length">
      <li v-for="t in tickets" :key="t.id">
        Ticket #{{ t.id }} — {{ t.type }} — {{ t.status }}
        <span v-if="t.owner">({{ t.owner?.name || t.owner?.email }})</span>
      </li>
    </ul>
    <div v-else-if="!loading && !error"><i>No tickets.</i></div>
  </div>
</template>

<style scoped>
ul { margin: 0; padding: 0 0 0 1.3em; }
li { margin-bottom: .6em; }
.error { color: #ef4444; }
</style>
