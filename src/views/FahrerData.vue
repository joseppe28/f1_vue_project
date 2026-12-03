<template>
  <main class="fahrer-data">
    <h1>Fahrer Daten</h1>
    <YearSelect id="fahrer-jahr" v-model="jahr" />
    <DriverSearch id="fahrer-suche" v-model="suche" />
    <RequestState :loading="loading" :error="error" label="Fahrer werden geladen"
      ><DriverList
        :drivers="gefiltert"
        :expanded="offen"
        @toggle="offen = offen === $event ? null : $event"
    /></RequestState>
    <p>Teamzuordnung aus dem letzten gespeicherten Einsatz des Fahrers in dieser Saison.</p>
  </main>
</template>
<script>
import YearSelect from '@/components/YearSelect.vue'
import DriverSearch from '@/components/DriverSearch.vue'
import DriverList from '@/components/DriverList.vue'
import RequestState from '@/components/RequestState.vue'
import { getF1 } from '@/services/f1'
export default {
  components: { YearSelect, DriverSearch, DriverList, RequestState },
  data: () => ({
    jahr: 2024,
    suche: '',
    fahrer: [],
    offen: null,
    loading: false,
    error: null,
    requestId: 0,
  }),
  computed: {
    gefiltert() {
      return this.fahrer.filter((d) =>
        (d.full_name + ' ' + d.driver_number).toLowerCase().includes(this.suche.toLowerCase())
      )
    },
  },
  watch: { jahr: { immediate: true, handler: 'laden' } },
  methods: {
    async laden() {
      const id = ++this.requestId
      this.loading = true
      this.error = null
      this.offen = null
      try {
        const season = await getF1('/seasons/' + this.jahr)
        const drivers = new Map()
        for (const race of season.races) {
          if (id !== this.requestId) return
          const entries = await getF1('/drivers/' + race.session_key)
          for (const driver of entries) drivers.set(driver.driver_number, driver)
        }
        if (id === this.requestId) this.fahrer = [...drivers.values()]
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
.fahrer-data {
  width: min(100% - 48px, 980px);
  margin: 0 auto;
  padding: 60px 0 80px;
}

h1 {
  margin: 0 0 34px;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(2.8rem, 7vw, 5rem);
  font-weight: normal;
}

@media (max-width: 600px) {
  .fahrer-data {
    width: min(100% - 28px, 980px);
    padding-top: 40px;
  }
}
</style>
