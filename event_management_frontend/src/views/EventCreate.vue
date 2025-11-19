<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import api from "../services/api";

const router = useRouter();

const title = ref("");
const description = ref("");
const location = ref("");
const start_time = ref("");
const end_time = ref("");
const error = ref("");
const submitting = ref(false);

const handleSubmit = async () => {
  error.value = "";
  submitting.value = true;
  if (!title.value || !start_time.value || !end_time.value) {
    error.value = "Title, start, and end time are required";
    submitting.value = false;
    return;
  }
  try {
    const res = await api.post("/events", {
      title: title.value,
      description: description.value,
      location: location.value,
      start_time: start_time.value,
      end_time: end_time.value,
    });
    // TODO: adapt to backend response structure if different
    router.push(`/events/${res.data.id || res.data.event?.id}`);
  } catch (e: unknown) {
    const err = e as { response?: { data?: { message?: string } } };
    error.value = err?.response?.data?.message || "Failed to create event.";
  } finally {
    submitting.value = false;
  }
};
</script>

<template>
  <section class="event-create">
    <h2>Create Event</h2>
    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label>Title*</label>
        <input v-model="title" type="text" required />
      </div>
      <div class="form-group">
        <label>Description</label>
        <textarea v-model="description" />
      </div>
      <div class="form-group">
        <label>Location</label>
        <input v-model="location" type="text" />
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Start Date/Time*</label>
          <input v-model="start_time" type="datetime-local" required />
        </div>
        <div class="form-group">
          <label>End Date/Time*</label>
          <input v-model="end_time" type="datetime-local" required />
        </div>
      </div>
      <div v-if="error" class="error">{{ error }}</div>
      <div>
        <button class="submit-btn" :disabled="submitting">{{ submitting ? "Creating..." : "Create Event" }}</button>
      </div>
    </form>
  </section>
</template>

<style scoped>
.event-create {
  background: #f8fafc;
  border-radius: 8px;
  padding: 2rem 2.2rem 1.8rem 2.2rem;
  max-width: 530px;
  margin: 0 auto;
  box-shadow: 0 2px 16px 0 rgba(59,130,246,.04);
}
h2 {
  color: #3b82f6;
  margin-bottom: 1.5rem;
}
.form-group {
  display: flex;
  flex-direction: column;
  margin-bottom: 1.2rem;
}
label {
  font-weight: 500;
  margin-bottom: 0.4rem;
  color: #64748b;
}
input, textarea {
  border: 1px solid #cbd5e1;
  border-radius: 5px;
  padding: 0.46rem 0.8rem;
  font-size: 1rem;
  margin-bottom: 2px;
  transition: border 0.14s;
  resize: vertical;
}
input:focus, textarea:focus {
  border-color: #3b82f6;
  outline: none;
}
.form-row {
  display: flex;
  gap: 1rem;
}
.submit-btn {
  background: #06b6d4;
  color: #fff;
  border: none;
  border-radius: 5px;
  padding: 0.65rem 1.5rem;
  font-size: 1rem;
  font-weight: 500;
  margin-top: 0.2rem;
  cursor: pointer;
}
.submit-btn[disabled] { opacity: 0.7; cursor: not-allowed; }
.error {
  color: #ef4444;
  margin-top: -1rem;
  margin-bottom: 1rem;
  font-size: 1rem;
  background: #fde6e6;
  border-radius: 4px;
  padding-left: 0.5em;
}
</style>
