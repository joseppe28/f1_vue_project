<template>
  <main class="saison-data">
    <p class="eyebrow">01 / Archiv</p>
    <h1>Saison <span>Daten</span></h1>
    <p class="intro">Wähle ein Jahr und erkunde jedes Rennen dieser Saison.</p>
    <YearPicker id="saison-jahr" v-model="jahr" @submit="laden" />
    <RequestState :loading="loading" :error="error" label="Saison wird geladen">
      <section v-if="saison">
        <SeasonSummary :year="saison.year" :count="saison.races.length" /><RaceList
          :year="saison.year"
          :races="saison.races"
        />
      </section>
    </RequestState>
  </main>
</template>
<script>
import YearPicker from '@/components/YearPicker.vue'
import RequestState from '@/components/RequestState.vue'
import SeasonSummary from '@/components/SeasonSummary.vue'
import RaceList from '@/components/RaceList.vue'
import { getF1 } from '@/services/f1'
export default {
  components: { YearPicker, RequestState, SeasonSummary, RaceList },
  data: () => ({ jahr: 2024, saison: null, loading: false, error: null, requestId: 0 }),
  mounted() {
    this.laden()
  },
  methods: {
    async laden() {
      const id = ++this.requestId
      this.loading = true
      this.error = null
      try {
        const data = await getF1(`/seasons/${this.jahr}`)
        if (id === this.requestId) this.saison = data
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
.saison-data {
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
  margin: 0;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(2.8rem, 7vw, 5rem);
  font-weight: normal;
}

h1 span {
  color: #e53935;
}

.intro {
  margin: 14px 0 36px;
  color: #68717b;
}

@media (max-width: 500px) {
  .saison-data {
    width: min(100% - 28px, 980px);
    padding-top: 40px;
  }
}
</style>
