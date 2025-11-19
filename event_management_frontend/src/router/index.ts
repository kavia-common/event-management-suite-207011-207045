import { createRouter, createWebHistory } from 'vue-router'

const EventsList = () => import('../views/EventsList.vue')
const EventDetail = () => import('../views/EventDetail.vue')
const EventCreate = () => import('../views/EventCreate.vue')
const AttendeesPage = () => import('../views/AttendeesPage.vue')
const TicketsPage = () => import('../views/TicketsPage.vue')
const SchedulePage = () => import('../views/SchedulePage.vue')

const routes = [
  { path: '/', redirect: '/events' },
  { path: '/events', name: 'EventsList', component: EventsList },
  { path: '/events/create', name: 'EventCreate', component: EventCreate },
  { path: '/events/:id', name: 'EventDetail', component: EventDetail, props: true },
  { path: '/attendees', name: 'AttendeesPage', component: AttendeesPage },
  { path: '/tickets', name: 'TicketsPage', component: TicketsPage },
  { path: '/schedule', name: 'SchedulePage', component: SchedulePage },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
