<template>
  <main class="quiz-page">
    <div class="race-stripe" aria-hidden="true"></div>
    <div class="quiz">
      <header class="quiz-header">
        <div class="header-copy">
          <router-link to="/" class="back-link">← Zur Übersicht</router-link>
          <p class="eyebrow">Formel-1-Wissen / {{ quizJahr }}</p>
          <h1>Higher <span>Lower</span></h1>
          <p class="intro">Errate, welches Team in der Saison mehr Punkte geholt hat.</p>
        </div>
        <div class="score" aria-live="polite">
          <span>Richtige Antworten</span>
          <strong>{{ punkte }}</strong>
          <small v-if="runden.length">Runde {{ Math.min(rundenIndex + 1, runden.length) }} / {{ runden.length }}</small>
        </div>
      </header>

      <section class="quiz-card" aria-labelledby="frage">
        <form class="season-form" @submit.prevent="laden">
          <label for="jahr">Saison auswählen</label>
          <input id="jahr" v-model.number="jahr" type="number" min="2023" :max="aktuellesJahr" required>
          <button type="submit" :disabled="loading">{{ loading ? 'Wird geladen …' : 'Saison laden' }}</button>
        </form>

        <p v-if="loading" class="notice" role="status">Teamwertung wird geladen …</p>
        <p v-else-if="error" class="notice error" role="alert">{{ error }}</p>
        <p v-else-if="standingsGeladen && !runden.length" class="notice" role="status">
          Für {{ quizJahr }} gibt es keine vergleichbaren Teamwertungen. Wähle eine andere Saison.
        </p>

        <template v-else-if="runden.length && !quizBeendet">
          <div class="frage-meta">
            <span class="question-number">{{ String(rundenIndex + 1).padStart(2, '0') }}</span>
            <div class="question-info">
              <span>Teamwertung {{ quizJahr }}</span>
              <span class="dot">•</span>
              <span>{{ rundenIndex + 1 }} von {{ runden.length }}</span>
            </div>
          </div>
          <div class="progress-track" aria-hidden="true">
            <span :style="{ width: `${fortschritt}%` }"></span>
          </div>

          <div class="team-comparison">
            <article class="team-panel">
              <p class="question-label">Dieses Team hat</p>
              <h2 id="frage">{{ aktuelleRunde.teamA.team_name }}</h2>
              <strong class="team-points">{{ aktuelleRunde.teamA.points_current }} <span>Punkte</span></strong>
            </article>
            <div class="versus" aria-hidden="true">VS</div>
            <article class="team-panel">
              <p class="question-label">Wie viele Punkte hat …</p>
              <h2>{{ aktuelleRunde.teamB.team_name }}</h2>
              <strong v-if="beantwortet" class="team-points">{{ aktuelleRunde.teamB.points_current }} <span>Punkte</span></strong>
              <strong v-else class="team-points geheim">? <span>Punkte</span></strong>
            </article>
          </div>

          <p class="guess-label">Hat das zweite Team mehr oder weniger Punkte?</p>
          <div class="antworten">
            <button
              class="antwort"
              :class="antwortKlasse('mehr')"
              type="button"
              :disabled="beantwortet"
              @click="antwortAuswaehlen('mehr')"
            >
              Mehr Punkte <span aria-hidden="true">↑</span>
            </button>
            <button
              class="antwort"
              :class="antwortKlasse('weniger')"
              type="button"
              :disabled="beantwortet"
              @click="antwortAuswaehlen('weniger')"
            >
              Weniger Punkte <span aria-hidden="true">↓</span>
            </button>
          </div>

          <div v-if="beantwortet" class="feedback" :class="antwortRichtig ? 'richtig' : 'falsch'" role="status">
            <span class="feedback-mark">{{ antwortRichtig ? '✓' : '!' }}</span>
            <div>
              <strong>{{ antwortRichtig ? 'Richtig geraten!' : 'Leider falsch' }}</strong>
              <p>
                {{ aktuelleRunde.teamB.team_name }} hat {{ aktuelleRunde.teamB.points_current }} Punkte —
                {{ richtigeAntwort === 'mehr' ? 'mehr' : 'weniger' }} als {{ aktuelleRunde.teamA.team_name }}.
              </p>
            </div>
          </div>

          <button v-if="beantwortet" class="weiter-button" type="button" @click="naechsteRunde">
            {{ rundenIndex + 1 === runden.length ? 'Ergebnis anzeigen' : 'Nächstes Team' }} <span>→</span>
          </button>
        </template>

        <div v-else-if="quizBeendet" class="ergebnis">
          <p class="question-label">Saison {{ quizJahr }} abgeschlossen</p>
          <h2>Du hast {{ punkte }} von {{ runden.length }} richtig!</h2>
          <p v-if="saved" role="status">Ergebnis gespeichert.</p>
          <button v-else class="weiter-button" type="button" @click="saveDialog = true">Ergebnis speichern</button>
          <button class="weiter-button" type="button" @click="quizStarten">
            Nochmal spielen <span>→</span>
          </button>
        </div>
      </section>

      <footer class="quiz-footer">
        <span class="flag-icon" aria-hidden="true"></span>
        <span>Teamwertung nach dem letzten gespeicherten Rennen der Saison</span>
      </footer>
    </div>
    <QuizSaveDialog v-if="saveDialog" :season="quizJahr" :score="punkte" :saving="saving" :saved="saved" :error="saveError" @save="ergebnisSpeichern" @close="saveDialog = false" />
  </main>
</template>

<script>
import QuizSaveDialog from '@/components/QuizSaveDialog.vue'
import { getStandings, saveQuizUser } from '@/services/f1'

export default {
  name: 'Quiz',
  components: { QuizSaveDialog },
  data() {
    return {
      jahr: 2024,
      quizJahr: 2024,
      saveDialog: false,
      saving: false,
      saved: false,
      saveError: null,
      aktuellesJahr: new Date().getFullYear(),
      teams: [],
      runden: [],
      rundenIndex: 0,
      ausgewaehlteAntwort: null,
      punkte: 0,
      loading: false,
      error: null,
      standingsGeladen: false,
      requestId: 0
    }
  },
  computed: {
    aktuelleRunde() {
      return this.runden[this.rundenIndex]
    },
    beantwortet() {
      return this.ausgewaehlteAntwort !== null
    },
    richtigeAntwort() {
      if (!this.aktuelleRunde) return null
      return this.aktuelleRunde.teamB.points_current > this.aktuelleRunde.teamA.points_current
        ? 'mehr'
        : 'weniger'
    },
    antwortRichtig() {
      return this.ausgewaehlteAntwort === this.richtigeAntwort
    },
    quizBeendet() {
      return this.runden.length > 0 && this.rundenIndex >= this.runden.length
    },
    fortschritt() {
      return this.runden.length ? this.rundenIndex / this.runden.length * 100 : 0
    }
  },
  methods: {
    gemischteTeams(teams) {
      const gemischt = [...teams]
      for (let i = gemischt.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[gemischt[i], gemischt[j]] = [gemischt[j], gemischt[i]]
      }
      return gemischt
    },
    rundenErstellen(teams) {
      const gemischt = this.gemischteTeams(teams)
      const runden = []
      for (let i = 0; i < gemischt.length - 1; i++) {
        if (gemischt[i].points_current === gemischt[i + 1].points_current) continue
        runden.push({ teamA: gemischt[i], teamB: gemischt[i + 1] })
      }
      return runden
    },
    async laden() {
      const id = ++this.requestId
      const selectedYear = this.jahr
      this.saveDialog = false
      this.saved = false
      this.saveError = null
      this.loading = true
      this.error = null
      this.standingsGeladen = false
      this.teams = []
      this.runden = []
      this.rundenIndex = 0
      this.ausgewaehlteAntwort = null
      this.punkte = 0

      try {
        const data = await getStandings(selectedYear)
        if (id !== this.requestId) return

        const teams = Array.isArray(data.team_standings)
          ? data.team_standings.filter(team =>
            typeof team.team_name === 'string' &&
            Number.isFinite(Number(team.points_current))
          ).map(team => ({ ...team, points_current: Number(team.points_current) }))
          : []

        this.quizJahr = selectedYear
        this.teams = teams
        this.runden = this.rundenErstellen(teams)
        this.standingsGeladen = true
      } catch (error) {
        if (id === this.requestId) this.error = error.message
      } finally {
        if (id === this.requestId) this.loading = false
      }
    },
    antwortAuswaehlen(antwort) {
      if (this.beantwortet) return
      this.ausgewaehlteAntwort = antwort
      if (antwort === this.richtigeAntwort) this.punkte += 1
    },
    antwortKlasse(antwort) {
      if (!this.beantwortet) return ''
      if (antwort === this.richtigeAntwort) return 'richtig'
      return antwort === this.ausgewaehlteAntwort ? 'falsch' : ''
    },
    naechsteRunde() {
      if (!this.beantwortet || this.quizBeendet) return
      this.rundenIndex += 1
      this.ausgewaehlteAntwort = null
      if (this.quizBeendet) this.saveDialog = true
    },
    async ergebnisSpeichern(username) {
      if (this.saving || this.saved || !this.quizBeendet) return
      this.saving = true
      this.saveError = null
      try {
        await saveQuizUser(username, this.quizJahr, this.punkte)
        this.saved = true
      } catch (error) {
        this.saveError = error.message || 'Speichern fehlgeschlagen. Bitte erneut versuchen.'
      } finally { this.saving = false }
    },
    quizStarten() {
      this.saveDialog = false
      this.saved = false
      this.saveError = null
      this.runden = this.rundenErstellen(this.teams)
      this.rundenIndex = 0
      this.ausgewaehlteAntwort = null
      this.punkte = 0
    }
  },
  mounted() {
    this.laden()
  }
}
</script>

<style scoped>
.quiz-page {
  --ink: #17202d;
  --muted: #78818d;
  --paper: #f9f8f4;
  --line: #deded9;
  --red: #e53935;
  min-height: calc(100vh - 100px);
  overflow: hidden;
  background: #17202d;
  color: var(--ink);
}

.quiz-page::before {
  position: absolute;
  inset: 100px 0 0;
  z-index: 0;
  background: radial-gradient(circle at 75% 15%, rgba(229, 57, 53, 0.22), transparent 30%), linear-gradient(135deg, #17202d 0%, #222c3b 65%, #303b48 100%);
  content: '';
}

.race-stripe {
  position: absolute;
  top: 100px;
  right: 12%;
  z-index: 1;
  width: 90px;
  height: 420px;
  background: repeating-linear-gradient(135deg, transparent 0 14px, rgba(255, 255, 255, 0.08) 14px 28px);
  transform: skewX(-23deg);
}

.quiz {
  position: relative;
  z-index: 2;
  width: min(100% - 48px, 920px);
  margin: 0 auto;
  padding: 52px 0 32px;
}

.quiz-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 32px;
  margin-bottom: 34px;
  color: #fff;
}

.header-copy {
  min-width: 0;
}

.back-link {
  display: inline-block;
  margin-bottom: 36px;
  color: #aeb8c4;
  font-size: 0.82rem;
  font-weight: bold;
  letter-spacing: 0.04em;
  text-decoration: none;
  transition: color 0.2s;
}

.back-link:hover {
  color: #fff;
}

.eyebrow {
  margin: 0 0 8px;
  color: #ff756f;
  font-size: 0.76rem;
  font-weight: bold;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

h1,
h2 {
  margin: 0;
}

h1 {
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(2.8rem, 7vw, 5.2rem);
  letter-spacing: 0;
  line-height: 0.95;
}

h1 span {
  color: #ffdf57;
}

.intro {
  margin: 16px 0 0;
  color: #b8c0ca;
  font-size: 1rem;
}

.score {
  flex: 0 0 160px;
  padding: 18px 18px 16px;
  border-top: 3px solid #ffdf57;
  background: rgba(255, 255, 255, 0.09);
  text-align: left;
}

.score span,
.score small {
  display: block;
  color: #b8c0ca;
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.score strong {
  display: block;
  margin: 4px 0 8px;
  color: #fff;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 2.7rem;
  line-height: 1;
}

.quiz-card {
  position: relative;
  padding: clamp(24px, 5vw, 54px);
  background: var(--paper);
  box-shadow: 18px 18px 0 rgba(0, 0, 0, 0.16);
  animation: card-in 0.6s ease both;
}

.season-form {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 28px;
  padding-bottom: 22px;
  border-bottom: 1px solid var(--line);
}

.season-form label {
  margin-right: auto;
  color: var(--muted);
  font-size: 0.78rem;
  font-weight: bold;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.season-form input {
  width: 96px;
  padding: 10px;
  border: 1px solid var(--line);
  background: #fff;
  color: var(--ink);
  font: inherit;
}

.season-form button {
  padding: 11px 16px;
  border: 0;
  background: var(--ink);
  color: #fff;
  font: inherit;
  font-weight: bold;
  cursor: pointer;
}

.season-form button:disabled {
  opacity: 0.6;
  cursor: wait;
}

.notice {
  margin: 28px 0 0;
  color: var(--muted);
}

.notice.error {
  color: #a52e2b;
}

.frage-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 18px;
  border-bottom: 1px solid var(--line);
}

.question-number {
  color: var(--red);
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 2rem;
  font-weight: bold;
  line-height: 1;
}

.question-info {
  display: flex;
  gap: 9px;
  color: var(--muted);
  font-size: 0.78rem;
  font-weight: bold;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.dot {
  color: var(--red);
}

.progress-track {
  height: 4px;
  margin-top: -1px;
  background: #e7e5df;
}

.progress-track span {
  display: block;
  height: 100%;
  background: var(--red);
  transition: width 0.4s ease;
}

.team-comparison {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 44px minmax(0, 1fr);
  align-items: center;
  gap: 18px;
  padding: 40px 0 30px;
}

.team-panel {
  min-width: 0;
  padding: 22px;
  border: 1px solid var(--line);
  background: #fff;
}

.question-label {
  margin: 0 0 12px;
  color: var(--muted);
  font-size: 0.8rem;
  font-weight: bold;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.team-panel h2,
.ergebnis h2 {
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(1.4rem, 3vw, 2rem);
  line-height: 1.14;
  overflow-wrap: anywhere;
}

.team-points {
  display: block;
  margin-top: 18px;
  color: var(--red);
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 2rem;
}

.team-points span {
  color: var(--muted);
  font-family: Arial, sans-serif;
  font-size: 0.8rem;
  font-weight: normal;
}

.team-points.geheim {
  color: var(--ink);
}

.versus {
  display: grid;
  width: 40px;
  height: 40px;
  place-items: center;
  border-radius: 50%;
  background: var(--ink);
  color: #ffdf57;
  font-size: 0.72rem;
  font-weight: bold;
}

.guess-label {
  margin: 0 0 12px;
  color: var(--muted);
  font-size: 0.9rem;
  font-weight: bold;
}

.antworten {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.antwort {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 64px;
  padding: 12px 18px;
  border: 1px solid var(--line);
  background: #fff;
  color: var(--ink);
  font: inherit;
  font-weight: bold;
  text-align: left;
  cursor: pointer;
  transition: border-color 0.2s, box-shadow 0.2s, transform 0.2s;
}

.antwort:hover:not(:disabled) {
  border-color: var(--ink);
  box-shadow: 4px 4px 0 var(--ink);
  transform: translate(-2px, -2px);
}

.antwort:focus-visible,
.weiter-button:focus-visible,
.back-link:focus-visible,
.season-form input:focus-visible,
.season-form button:focus-visible {
  outline: 3px solid #ffdf57;
  outline-offset: 3px;
}

.antwort:disabled {
  cursor: default;
}

.antwort span {
  font-size: 1.4rem;
}

.antwort.richtig {
  border-color: #279460;
  background: #e7f5eb;
  color: #186c46;
}

.antwort.falsch {
  border-color: var(--red);
  background: #fff0ee;
  color: #a52e2b;
}

.feedback {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: 24px;
  padding: 16px;
  border-left: 4px solid;
}

.feedback.richtig {
  border-color: #279460;
  background: #e7f5eb;
  color: #186c46;
}

.feedback.falsch {
  border-color: var(--red);
  background: #fff0ee;
  color: #a52e2b;
}

.feedback-mark {
  display: grid;
  flex: 0 0 28px;
  height: 28px;
  place-items: center;
  border: 2px solid currentColor;
  border-radius: 50%;
  font-weight: bold;
}

.feedback strong {
  display: block;
  font-size: 0.9rem;
}

.feedback p {
  margin: 4px 0 0;
  font-size: 0.88rem;
}

.weiter-button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  margin-top: 16px;
  padding: 15px 18px;
  border: 0;
  background: var(--ink);
  color: #fff;
  font: inherit;
  font-weight: bold;
  text-align: left;
  cursor: pointer;
  transition: background 0.2s, padding 0.2s;
}

.weiter-button:hover {
  padding-right: 14px;
  background: var(--red);
}

.weiter-button span {
  color: #ffdf57;
  font-size: 1.3rem;
}

.ergebnis {
  padding: 20px 0 0;
}

.ergebnis h2 {
  margin-bottom: 24px;
}

.quiz-footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 24px 0 0;
  color: #85909d;
  font-size: 0.8rem;
  text-align: center;
}

.flag-icon {
  flex: 0 0 16px;
  width: 16px;
  height: 16px;
  background: conic-gradient(#fff 25%, #222 0 50%, #fff 0 75%, #222 0);
  background-size: 8px 8px;
}

@keyframes card-in {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 620px) {
  .quiz {
    width: min(100% - 28px, 920px);
    padding-top: 30px;
  }

  .quiz-header {
    align-items: flex-start;
    flex-direction: column;
    gap: 24px;
  }

  .back-link {
    margin-bottom: 24px;
  }

  .score {
    align-self: stretch;
    display: grid;
    grid-template-columns: 1fr auto auto;
    align-items: center;
    gap: 12px;
    padding: 12px 16px;
  }

  .score strong {
    margin: 0;
  }

  .season-form {
    flex-wrap: wrap;
  }

  .season-form label {
    flex-basis: 100%;
  }

  .team-comparison {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
    padding: 28px 0 24px;
  }

  .versus {
    justify-self: center;
  }

  .antworten {
    grid-template-columns: 1fr;
  }

  .quiz-card {
    box-shadow: 8px 8px 0 rgba(0, 0, 0, 0.16);
  }
}

@media (prefers-reduced-motion: reduce) {
  .quiz-card,
  .antwort,
  .weiter-button {
    animation: none;
    transition: none;
  }
}
</style>
