<script setup lang="ts">
import { ref, onMounted, watch } from "vue";
import { useRoute } from "vue-router";
import api from "../services/api";

interface EventDetails {
  id: number;
  title: string;
  description: string;
  location: string;
  start_time: string;
  end_time: string;
}

// Tabs: attendees, tickets, schedule
const route = useRoute();
const eventId = ref(Number(route.params.id));
const event = ref<EventDetails | null>(null);
const loading = ref(true);
const error = ref("");
const activeTab = ref("info");

const fetchEvent = async () => {
  loading.value = true;
  error.value = "";
  try {
    const res = await api.get(`/events/${eventId.value}`);
    event.value = res.data.event || res.data;
  } catch (e: unknown) {
    const err = e as { response?: { data?: { message?: string } } };
    error.value = err?.response?.data?.message || "Failed to load event details";
  } finally {
    loading.value = false;
  }
};
onMounted(fetchEvent);

watch(() => route.params.id, (newId) => {
  eventId.value = Number(newId);
  fetchEvent();
});

// Tabs: info, attendees, tickets, schedule
</script>

<template>
  <section class="event-detail">
    <div v-if="loading" class="loading">Loading event details…</div>
    <div v-if="error" class="error">{{ error }}</div>
    <div v-if="event && !loading && !error">
      <h2>{{ event.title }}</h2>
      <div class="info">
        <div class="meta">
          <div><b>Description:</b> {{ event.description }}</div>
          <div>
            <b>When:</b>
            {{ new Date(event.start_time).toLocaleString() }}—{{ new Date(event.end_time).toLocaleString() }}
          </div>
          <div><b>Location:</b> {{ event.location }}</div>
        </div>
      </div>
      <div class="tabs">
        <button :class="{active: activeTab==='info'}" @click="activeTab='info'">Info</button>
        <button :class="{active: activeTab==='attendees'}" @click="activeTab='attendees'">Attendees</button>
        <button :class="{active: activeTab==='tickets'}" @click="activeTab='tickets'">Tickets</button>
        <button :class="{active: activeTab==='schedule'}" @click="activeTab='schedule'">Schedule</button>
      </div>
      <div class="tab-content">
        <div v-if="activeTab==='info'">
          <!-- General Info already shown above -->
        </div>
        <div v-if="activeTab==='attendees'">
          <EventAttendees :eventId="event.id" />
        </div>
        <div v-if="activeTab==='tickets'">
          <EventTickets :eventId="event.id" />
        </div>
        <div v-if="activeTab==='schedule'">
          <EventSchedule :eventId="event.id" />
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import EventAttendees from "../components/EventAttendees.vue";
import EventTickets from "../components/EventTickets.vue";
import EventSchedule from "../components/EventSchedule.vue";

export default {
  components: {
    EventAttendees,
    EventTickets,
    EventSchedule
  }
}
</script>

<style scoped>
.event-detail {
  max-width: 650px;
  margin: 0 auto;
  padding: 2rem 0;
  background: #f7fafc;
  border-radius: 6px;
  box-shadow: 0 2px 8px 0 rgba(59,130,246,.04);
}
h2 { color: #3b82f6; margin-bottom: 1.2rem; }
.meta > div { margin-bottom: .85rem; }
.tabs {
  display: flex;
  gap: 0.65rem;
  margin-top: 2.2rem;
  margin-bottom: 1.45rem;
}
.tabs button {
  background: #e5e7eb;
  color: #3b82f6;
  border: none;
  border-radius: 7px 7px 0 0;
  padding: 0.6rem 1.3rem;
  font-size: 1rem;
  cursor: pointer;
  font-weight: 500;
  border-bottom: 2.8px solid transparent;
  transition: background .12s;
}
.tabs button.active {
  background: #fff;
  color: #2563eb;
  border-bottom: 2.8px solid #06b6d4;
}
.tab-content {
  background: #fff;
  border-radius: 0 0 7px 7px;
  padding: 1.8rem 1.3rem 1.5rem 1.3rem;
  box-shadow: 0 2px 8px 0 rgba(6,182,212,0.04);
  min-height: 160px;
}
.loading, .error { padding: 1.2rem; color: #3b82f6;}
.error { color: #ef4444;}
</style>
