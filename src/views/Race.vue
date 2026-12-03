<template>
  <main class="race">
    <h1>Rennen {{ runde }}</h1>
    <RequestState :loading="loading" :error="error">
      <article v-if="race">
        <RaceHeader :name="race.meeting_name" :date="race.date_start" /><TrackInfo
          :circuit="race.circuit_short_name"
          :country="race.country_name"
        /><RaceResults :results="race.results" :drivers="race.drivers" />
      </article>
    </RequestState>
  </main>
</template>
<script>
import RequestState from '@/components/RequestState.vue'
import RaceHeader from '@/components/RaceHeader.vue'
import TrackInfo from '@/components/TrackInfo.vue'
import RaceResults from '@/components/RaceResults.vue'
import { getF1 } from '@/services/f1'
export default {
  components: { RequestState, RaceHeader, TrackInfo, RaceResults },
  data: () => ({ race: null, loading: false, error: null, requestId: 0 }),
  computed: {
    runde() {
      return this.$route.params.runde
    },
    racePath() {
      return '/seasons/' + this.$route.params.jahr + '/races/' + this.runde
    },
  },
  watch: { racePath: { immediate: true, handler: 'laden' } },
  methods: {
    async laden() {
      const id = ++this.requestId
      this.loading = true
      this.error = null
      try {
        const data = await getF1(this.racePath)
        if (id === this.requestId) this.race = data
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
.race {
  width: min(100% - 48px, 980px);
  margin: 0 auto;
  padding: 60px 0 80px;
}

@media (max-width: 600px) {
  .race {
    width: min(100% - 28px, 980px);
    padding-top: 40px;
  }
}
</style>
