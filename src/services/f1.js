export async function getF1(path) {
  let response
  try {
    response = await fetch(`/api${path}`)
  } catch {
    throw new Error('C#-Webservice nicht erreichbar. Bitte zuerst dotnet run starten.')
  }

  let data
  try {
    data = await response.json()
  } catch {
    throw new Error(`Der Webservice hat keine JSON-Daten geliefert (HTTP ${response.status}).`)
  }

  if (!response.ok) throw new Error(data.error || 'Die Daten konnten nicht geladen werden.')
  return data
}

export function getStandings(year) {
  return getF1(`/seasons/${year}/standings`)
}

// Create a quiz result. The backend generates user_id and rejects duplicate usernames.
export async function saveQuizUser(username, saison, quizScore) {
  const response = await fetch('/api/quiz/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, saison, quiz_score: quizScore })
  })
  const data = await response.json()
  if (!response.ok) {
    const validationErrors = Object.values(data.errors || {}).flat().join(' ')
    throw new Error(data.error || validationErrors || 'Das Quizergebnis konnte nicht gespeichert werden.')
  }
  return data
}
