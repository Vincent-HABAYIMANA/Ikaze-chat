import { useState } from 'react'
import { APP_NAME, MAX_NAME_LENGTH } from '../config'

export default function JoinScreen({ initialName, onJoin }) {
  const [name, setName] = useState(initialName)
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const cleanName = name.trim().replace(/\s+/g, ' ')
    if (!cleanName) {
      setError('Type a name first.')
      return
    }
    onJoin(cleanName)
  }

  return (
    <main className="flex min-h-full flex-col bg-lake md:flex-row">
      <section className="flex flex-1 flex-col justify-end p-6 pt-16 text-white sm:p-10 lg:p-16">
        <svg viewBox="0 0 120 40" className="mb-6 w-28 text-mango" fill="none" stroke="currentColor"
          strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
          <path d="m5 34 18-28 18 28L59 6l18 28L95 6l18 28" />
        </svg>
        <h1 className="text-5xl font-extrabold tracking-tight lg:text-7xl">{APP_NAME}</h1>
        <p className="mt-3 max-w-md text-lg text-white/85">
          One open room. Everyone with the link can join and talk, with no account.
        </p>
      </section>

      <section className="flex flex-1 flex-col justify-center rounded-t-3xl bg-white p-6 sm:p-10 md:rounded-none lg:p-16">
        <form onSubmit={handleSubmit} noValidate className="w-full max-w-sm">
          <label htmlFor="username" className="text-xl font-bold">What should we call you?</label>
          <p className="mt-1 text-muted">Everyone in the chat will see this name.</p>
          <input
            id="username"
            value={name}
            onChange={(event) => {
              setName(event.target.value)
              setError('')
            }}
            maxLength={MAX_NAME_LENGTH}
            autoComplete="nickname"
            autoFocus
            placeholder="Your name"
            aria-invalid={Boolean(error)}
            aria-describedby="name-error"
            className="mt-5 w-full rounded-xl border-2 border-line px-4 py-3 text-lg outline-none focus:border-lake"
          />
          <p id="name-error" role="alert" className="min-h-6 pt-1 text-sm text-red-700">{error}</p>
          <button className="mt-2 w-full cursor-pointer rounded-xl bg-mango px-4 py-3 text-lg font-bold outline-offset-2 outline-lake transition-colors hover:bg-[#ffc654] focus-visible:outline-3">
            Join the chat
          </button>
          <p className="mt-5 text-sm text-muted">
            This room is public. Do not share passwords, phone numbers or other private things.
          </p>
        </form>
      </section>
    </main>
  )
}
