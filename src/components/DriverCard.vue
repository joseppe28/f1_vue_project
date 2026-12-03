<template>
  <li>
    <button
      class="fahrer-button"
      type="button"
      :aria-expanded="expanded"
      @click="$emit('toggle', driver.driver_number)"
    >
      <strong>{{ driver.full_name }}</strong
      ><span>Nr. {{ driver.driver_number }}</span>
    </button>
    <dl v-if="expanded" class="fahrer-details">
      <div>
        <dt>Team</dt>
        <dd>{{ driver.team_name || 'Nicht vorhanden' }}</dd>
      </div>
    </dl>
  </li>
</template>
<script>
export default {
  props: { driver: { type: Object, required: true }, expanded: Boolean },
  emits: ['toggle'],
}
</script>
<style scoped>
li {
  border-bottom: 1px solid #e1e0db;
}
.fahrer-button {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto;
  align-items: center;
  gap: 18px;
  width: 100%;
  padding: 18px 22px;
  border: 0;
  background: transparent;
  color: #17202d;
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: background 0.2s, padding 0.2s;
}

.fahrer-button:hover {
  padding-left: 28px;
  background: #f4f3ef;
}

.fahrer-button strong {
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 1.15rem;
  font-weight: normal;
}

.fahrer-button span {
  color: #68717b;
  font-size: 0.85rem;
}

.fahrer-details {
  display: grid;
  gap: 9px;
  margin: 0 22px 18px;
  padding: 18px;
  border-left: 3px solid #e53935;
  background: #f4f3ef;
}

.fahrer-details div {
  display: flex;
  gap: 16px;
}

.fahrer-details dt {
  min-width: 130px;
  color: #68717b;
  font-size: 0.78rem;
  font-weight: bold;
  text-transform: uppercase;
}

.fahrer-details dd {
  margin: 0;
}

.fahrer-details a {
  color: #e53935;
  font-weight: bold;
}

@media (max-width: 600px) {
  .fahrer-button {
    grid-template-columns: 1fr auto;
    gap: 5px 12px;
  }
  .fahrer-details div {
    flex-direction: column;
    gap: 3px;
  }
}
</style>
