<template>
  <form class="season-controls" @submit.prevent="$emit('submit', modelValue)">
    <label :for="id">Saison auswählen</label>
    <div class="control-row">
      <input
        :id="id"
        :value="modelValue"
        @input="
          $emit('update:modelValue', $event.target.value === '' ? '' : Number($event.target.value))
        "
        type="number"
        min="2023"
        :max="new Date().getFullYear()"
        required
      />
      <button type="submit">Saison laden <span>→</span></button>
    </div>
  </form>
</template>
<script>
export default {
  props: {
    modelValue: { type: [Number, String], required: true },
    id: { type: String, required: true },
  },
  emits: ['update:modelValue', 'submit'],
}
</script>
<style scoped>
.season-controls {
  margin-bottom: 42px;
  padding: 22px 24px;
  border-left: 4px solid #e53935;
  background: #fff;
}

label {
  display: block;
  margin-bottom: 10px;
  color: #68717b;
  font-size: 0.78rem;
  font-weight: bold;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.control-row {
  display: flex;
  gap: 10px;
}

input {
  width: 80px;
  padding: 12px;
  border: 1px solid #d7d6d1;
  background: #f8f7f3;
  color: #17202d;
  font: inherit;
  font-weight: bold;
}

button {
  padding: 12px 18px;
  border: 0;
  background: #17202d;
  color: #fff;
  font: inherit;
  font-weight: bold;
  cursor: pointer;
}

button span {
  margin-left: 12px;
  color: #ffdf57;
}

@media (max-width: 500px) {
  .saison-data {
    width: min(100% - 28px, 980px);
    padding-top: 40px;
  }

  .control-row {
    flex-direction: column;
  }

  input,
  button {
    width: 100%;
  }
}
</style>
