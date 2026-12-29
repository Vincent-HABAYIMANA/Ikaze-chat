// Remembers the user in this browser, so they type their name only once.
const STORAGE_KEY = 'ikaze-chat-user'

export function loadUser() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY))
  } catch {
    return null
  }
}

export function saveUser(user) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
  } catch {
    // Private browsing can block storage. The chat still works.
  }
}

// Makes a random id. crypto.randomUUID() only works on https and localhost,
// so we have a second way for testing on a phone with http://192.168...
export function createId() {
  if (crypto.randomUUID) return crypto.randomUUID()
  return '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, (c) =>
    (c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (c / 4)))).toString(16),
  )
}
