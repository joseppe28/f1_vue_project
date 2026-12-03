<template>
  <div>
    <label :for="id">Fahrer suchen (gewählte Saison)</label>
    <input
      :id="id"
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value.trim())"
      type="search"
      placeholder="Name oder Startnummer"
    />
  </div>
</template>
<script>
export default {
  props: { modelValue: String, id: { type: String, required: true } },
  emits: ['update:modelValue'],
}
</script>
<style scoped>
label {
  display: block;
  color: #68717b;
  margin-bottom: 10px;
  font-size: 0.78rem;
  font-weight: bold;
  text-transform: uppercase;
}
input {
  padding: 12px;
  border: 1px solid #d7d6d1;
  background: #fff;
  color: #17202d;
  font: inherit;
  width: min(100%, 420px);
  margin-bottom: 32px;
}
</style>
