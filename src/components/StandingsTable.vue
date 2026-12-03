<template>
  <div>
    <p v-if="!rows.length">Für dieses Rennen ist keine WM-Wertung gespeichert.</p>
    <table v-else>
      <thead>
        <tr>
          <th>Position</th>
          <th>{{ nameLabel }}</th>
          <th>Punkte</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in sortedRows" :key="row.id">
          <td>{{ row.position ?? '–' }}</td>
          <td>{{ row.name }}</td>
          <td>{{ row.points ?? '–' }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
<script>
export default {
  props: { rows: { type: Array, required: true }, nameLabel: { type: String, default: 'Team' } },
  computed: {
    sortedRows() {
      return [...this.rows].sort((a, b) => (a.position ?? 999) - (b.position ?? 999))
    },
  },
}
</script>
<style scoped>
th,
td {
  padding: 8px;
  text-align: left;
}
</style>
