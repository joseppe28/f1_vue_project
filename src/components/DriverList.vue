<template>
  <div>
    <p v-if="!drivers.length">Keine Fahrer gespeichert.</p>
    <ul v-else class="fahrer-liste">
      <DriverCard
        v-for="driver in drivers"
        :key="driver.driver_number"
        :driver="driver"
        :expanded="expanded === driver.driver_number"
        @toggle="$emit('toggle', $event)"
      />
    </ul>
  </div>
</template>
<script>
import DriverCard from './DriverCard.vue'
export default {
  components: { DriverCard },
  props: { drivers: { type: Array, required: true }, expanded: Number },
  emits: ['toggle'],
}
</script>
<style scoped>
.fahrer-liste {
  overflow: hidden;
  padding: 0;
  border-top: 4px solid #17202d;
  background: #fff;
  list-style: none;
}
</style>
