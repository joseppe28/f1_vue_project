<template>
  <li>
    <router-link
      :to="{ name: 'Race', params: { jahr: year, runde: race.round } }"
      class="race-link"
    >
      <span class="race-round">{{ String(race.round).padStart(2, '0') }}</span>
      <span class="race-name"
        ><strong>{{ race.meeting_name }}</strong
        ><small>{{ race.circuit_short_name }}</small></span
      >
      <span class="race-arrow">→</span>
    </router-link>
  </li>
</template>
<script>
export default {
  props: { year: { type: Number, required: true }, race: { type: Object, required: true } },
}
</script>
<style scoped>
li {
  border-bottom: 1px solid #e1e0db;
}
.race-link {
  display: grid;
  grid-template-columns: 54px 1fr auto;
  align-items: center;
  gap: 18px;
  padding: 18px 30px;
  color: #17202d;
  text-decoration: none;
  transition: background 0.2s, padding 0.2s;
}

.race-link:hover {
  padding-left: 36px;
  background: #f4f3ef;
}

.race-round {
  color: #e53935;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 1.3rem;
}

.race-name strong,
.race-name small {
  display: block;
}

.race-name small {
  margin-top: 4px;
  color: #68717b;
  font-size: 0.8rem;
}

.race-arrow {
  color: #e53935;
  font-size: 1.3rem;
}

@keyframes drehen {
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 500px) {
  .season-summary {
    padding: 22px 18px;
  }

  .race-link {
    grid-template-columns: 40px 1fr auto;
    gap: 10px;
    padding: 16px 18px;
  }

  .race-link:hover {
    padding-left: 22px;
  }
}
</style>
