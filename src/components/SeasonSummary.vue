<template>
  <header class="season-summary">
    <div>
      <p class="panel-label">Saisonübersicht</p>
      <h2>{{ year }}</h2>
    </div>
    <div class="race-count">
      <strong>{{ count }}</strong
      ><span>Rennen</span>
    </div>
  </header>
</template>
<script>
export default {
  props: { year: { type: Number, required: true }, count: { type: Number, required: true } },
}
</script>
<style scoped>
.season-panel {
  background: #fff;
}

.season-summary {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  padding: 28px 30px;
  border-top: 4px solid #17202d;
  border-bottom: 1px solid #e1e0db;
}

.panel-label {
  margin: 0 0 8px;
  color: #e53935;
  font-size: 0.72rem;
  font-weight: bold;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

h2 {
  margin: 0;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 2.4rem;
  font-weight: normal;
}

.race-count {
  text-align: right;
}

.race-count strong {
  display: block;
  color: #e53935;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 2.2rem;
  line-height: 1;
}

.race-count span {
  color: #68717b;
  font-size: 0.75rem;
  text-transform: uppercase;
}

@media (max-width: 500px) {
  .season-summary {
    padding: 22px 18px;
  }
}
</style>
