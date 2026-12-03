<template>
  <dialog ref="dialog" aria-labelledby="save-quiz-title" @cancel="cancel">
    <form @submit.prevent="submit">
      <h2 id="save-quiz-title">Quizergebnis speichern</h2>
      <p>Saison {{ season }} · {{ score }} richtige Antworten</p>
      <label for="quiz-username">Dein Name</label>
      <input id="quiz-username" ref="name" v-model.trim="username" maxlength="50" required :disabled="saving || saved" autocomplete="nickname">
      <p v-if="error" role="alert" class="error">{{ error }}</p>
      <p v-if="saved" role="status">Dein Ergebnis wurde gespeichert!</p>
      <div class="actions">
        <button v-if="!saved" type="submit" :disabled="saving || !username">{{ saving ? 'Wird gespeichert …' : 'Speichern' }}</button>
        <button type="button" :disabled="saving" @click="$emit('close')">{{ saved ? 'Schließen' : 'Später' }}</button>
      </div>
    </form>
  </dialog>
</template>
<script>
export default {
  props: { season: Number, score: Number, saving: Boolean, saved: Boolean, error: String },
  emits: ['save', 'close'],
  data: () => ({ username: '' }),
  mounted() {
    this.$refs.dialog.showModal()
    this.$refs.name.focus()
  },
  beforeUnmount() { this.$refs.dialog.close() },
  methods: {
    submit() { if (this.username && !this.saving && !this.saved) this.$emit('save', this.username) },
    cancel(event) {
      event.preventDefault()
      if (!this.saving) this.$emit('close')
    }
  }
}
</script>
<style scoped>
dialog { width:min(440px,calc(100% - 32px)); padding:28px; border:0; border-top:5px solid #e53935; background:#f9f8f4; color:#17202d; border-radius:8px; }
dialog::backdrop { background:rgba(0,0,0,.65); }
h2 { margin-top:0; font-family:Georgia,serif; }
label { display:block; margin-bottom:8px; font-weight:bold; }
input { box-sizing:border-box; width:100%; padding:12px; border:1px solid #bbb; font:inherit; }
.actions { display:flex; gap:12px; margin-top:24px; }
button { padding:12px 18px; border:0; background:#17202d; color:white; cursor:pointer; font:inherit; }
button:disabled { opacity:.5; cursor:default; }
.error { color:#b71c1c; }
</style>
