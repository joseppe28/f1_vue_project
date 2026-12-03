<template>
  <header>
    <h2>{{ name }}</h2>
    <p>{{ date ? new Date(date).toLocaleString('de-AT') : 'Datum nicht verfügbar' }}</p>
  </header>
</template>
<script>
export default { props: { name: String, date: String } }
</script>
