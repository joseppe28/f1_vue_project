<template>
  <div class="loading-spinner" role="status" :aria-label="label"></div>
</template>
<script>
export default { props: { label: { type: String, default: 'Daten werden geladen' } } }
</script>
<style scoped>
.loading-spinner {
  width: 36px;
  height: 36px;
  margin: 20px 0;
  border: 4px solid #d7d6d1;
  border-top-color: #e53935;
  border-radius: 50%;
  animation: drehen 0.8s linear infinite;
}
@keyframes drehen {
  to {
    transform: rotate(360deg);
  }
}
</style>
