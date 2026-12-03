<template>
  <LoadingSpinner v-if="loading" :label="label" />
  <p v-else-if="error" role="alert">{{ error }}</p>
  <slot v-else />
</template>
<script>
import LoadingSpinner from './LoadingSpinner.vue'
export default {
  components: { LoadingSpinner },
  props: { loading: Boolean, error: String, label: String },
}
</script>
