<template>
  <section>
    <h2>Streckeninformationen</h2>
    <p>{{ circuit }} – {{ country }}</p>
  </section>
</template>
<script>
export default { props: { circuit: String, country: String } }
</script>
