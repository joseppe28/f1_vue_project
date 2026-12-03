<template>
  <main class="team-data">
    <p class="eyebrow">03 / Paddock</p>
    <h1>Team <span>Daten</span></h1>
    <YearPicker id="team-jahr" v-model="year" @submit="laden" />
    <RequestState :loading="loading" :error="error">
      <section v-if="data">
        <p v-if="data.standings_session">
          Letztes gespeichertes Rennergebnis: {{ data.standings_session.meeting_name }} ({{
            data.year
          }})
        </p>
        <StandingsTable :rows="rows" name-label="Team" />
      </section>
    </RequestState>
  </main>
</template>
<script>
import YearPicker from '@/components/YearPicker.vue'
import RequestState from '@/components/RequestState.vue'
import StandingsTable from '@/components/StandingsTable.vue'
import { getStandings } from '@/services/f1'
export default {
  components: { YearPicker, RequestState, StandingsTable },
  data: () => ({ year: 2024, data: null, loading: false, error: null, requestId: 0 }),
  computed: {
    rows() {
      return this.data.team_standings.map((t) => ({
        id: t.team_name,
        name: t.team_name,
        position: t.position_current,
        points: t.points_current,
      }))
    },
  },
  mounted() {
    this.laden()
  },
  methods: {
    async laden() {
      const id = ++this.requestId
      this.loading = true
      this.error = null
      try {
        const data = await getStandings(this.year)
        if (id === this.requestId) this.data = data
      } catch (error) {
        if (id === this.requestId) this.error = error.message
      } finally {
        if (id === this.requestId) this.loading = false
      }
    },
  },
}
</script>
<style scoped>
.team-data {
  width: min(100% - 48px, 980px);
  margin: 0 auto;
  padding: 60px 0 80px;
}

.eyebrow {
  margin: 0 0 12px;
  color: #e53935;
  font-size: 0.75rem;
  font-weight: bold;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

h1 {
  margin: 0 0 44px;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(2.8rem, 7vw, 5rem);
  font-weight: normal;
}

h1 span {
  color: #e53935;
}

@media (max-width: 600px) {
  .team-data {
    width: min(100% - 28px, 980px);
    padding-top: 40px;
  }
}
</style>
