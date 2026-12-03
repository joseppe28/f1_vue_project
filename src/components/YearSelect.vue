<template>
  <div class="year-select">
    <label :for="id">Saison auswählen</label>
    <select
      :id="id"
      :value="modelValue"
      @change="$emit('update:modelValue', Number($event.target.value))"
    >
      <option v-for="year in years" :key="year" :value="year">{{ year }}</option>
    </select>
  </div>
</template>
<script>
export default {
  props: { modelValue: { type: Number, required: true }, id: { type: String, required: true } },
  emits: ['update:modelValue'],
  computed: {
    years() {
      return Array.from(
        { length: new Date().getFullYear() - 2022 },
        (_, index) => new Date().getFullYear() - index
      )
    },
  },
}
</script>
<style scoped>
label {
  margin-right: 12px;
  color: #68717b;
  font-size: 0.78rem;
  font-weight: bold;
  text-transform: uppercase;
}
select {
  width: 110px;
  margin-bottom: 24px;
  padding: 12px;
  border: 1px solid #d7d6d1;
  background: #fff;
  color: #17202d;
  font: inherit;
}
</style>
