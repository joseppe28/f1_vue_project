<template>
  <ul class="race-list">
    <RaceListItem v-for="race in races" :key="race.session_key" :race="race" :year="year" />
  </ul>
</template>
<script>
import RaceListItem from './RaceListItem.vue'
export default {
  components: { RaceListItem },
  props: { year: { type: Number, required: true }, races: { type: Array, required: true } },
}
</script>
<style scoped>
.race-list {
  margin: 0;
  padding: 0;
  list-style: none;
  background: #fff;
}
</style>
