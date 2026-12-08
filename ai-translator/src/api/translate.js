
export async function translate(word, language) {
  let res
  try {
    res = await fetch('/api/translate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ word, language }),
    })
  } catch {
    throw new Error('Cannot reach the server. Check that it is running.')
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new Error(data.error || 'Something went wrong. Try again.')
  }
  return data
}
