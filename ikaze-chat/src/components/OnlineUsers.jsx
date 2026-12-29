import { useEffect } from 'react'
import Avatar from './Avatar'
import { CloseIcon } from './Icons'

// Tablet and desktop: always visible on the left. Phone: slides in.
export default function OnlineUsers({ people, user, open, onClose, onChangeName }) {
  useEffect(() => {
    if (!open) return
    const closeOnEscape = (event) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [open, onClose])

  return (
    <>
      {open && <div onClick={onClose} className="fixed inset-0 z-10 bg-black/50 md:hidden" />}

      <aside
        aria-label="People online"
        className={`fixed inset-y-0 left-0 z-20 flex w-72 max-w-[85vw] flex-col border-r border-line bg-white transition-[translate,visibility] duration-200 motion-reduce:transition-none md:visible md:static md:translate-x-0 ${
          open ? 'visible translate-x-0' : 'invisible -translate-x-full'
        }`}
      >
        <div className="flex h-17 items-center justify-between pr-2 pl-4">
          <h2 className="text-lg font-bold">Online ({people.length})</h2>
          <button
            onClick={onClose}
            aria-label="Close"
            className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-mist md:hidden"
          >
            <CloseIcon />
          </button>
        </div>

        <ul className="flex-1 overflow-y-auto px-4">
          {people.map((person) => (
            <li key={person.id} className="flex items-center gap-3 py-2">
              <span className="relative">
                <Avatar id={person.id} name={person.name} />
                <span className="absolute right-0 bottom-0 size-3 rounded-full border-2 border-white bg-[#1fa35c]" />
              </span>
              <span className="truncate">{person.name}</span>
              {person.id === user.id && <span className="text-sm text-muted">(you)</span>}
            </li>
          ))}
        </ul>

        <div className="border-t border-line p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <p className="truncate text-sm text-muted">You are chatting as {user.name}</p>
          <button
            onClick={onChangeName}
            className="mt-1 cursor-pointer py-1 font-semibold text-lake underline underline-offset-4 hover:text-lake-dark"
          >
            Change name
          </button>
        </div>
      </aside>
    </>
  )
}
