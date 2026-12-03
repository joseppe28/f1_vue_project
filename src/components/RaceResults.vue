<template>
  <section>
    <h2>Rennergebnis</h2>
    <p v-if="!results.length">Noch kein Ergebnis gespeichert.</p>
    <ul v-else>
      <RaceResultItem
        v-for="result in sortedResults"
        :key="result.driver_number"
        :result="result"
        :driver="drivers.find((d) => d.driver_number === result.driver_number)"
      />
    </ul>
  </section>
</template>
<script>
import RaceResultItem from './RaceResultItem.vue'
export default {
  components: { RaceResultItem },
  props: { results: { type: Array, required: true }, drivers: { type: Array, required: true } },
  computed: {
    sortedResults() {
      return [...this.results].sort((a, b) => (a.position ?? 999) - (b.position ?? 999))
    },
  },
}
</script>
