<template>
  <li>
    {{ result.position ?? '–' }} – {{ driver.full_name || result.driver_number }} ({{
      driver.team_name || 'Team unbekannt'
    }}) – {{ result.number_of_laps ?? '–' }} Runden
    {{ result.dsq ? 'DSQ' : result.dns ? 'DNS' : result.dnf ? 'DNF' : '' }}
  </li>
</template>
<script>
export default {
  props: {
    result: { type: Object, required: true },
    driver: { type: Object, default: () => ({}) },
  },
}
</script>
