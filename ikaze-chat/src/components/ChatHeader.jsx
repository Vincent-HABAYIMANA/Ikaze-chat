import { APP_NAME } from '../config'
import { PeopleIcon } from './Icons'

export default function ChatHeader({ status, onlineCount, onShowPeople }) {
  const text = {
    connecting: 'Connecting…',
    reconnecting: 'No connection. Trying again…',
    online: `${onlineCount} online now`,
  }[status]

  return (
    <header className="flex items-center gap-3 bg-lake px-4 py-3 text-white">
      <div className="min-w-0 flex-1">
        <h1 className="truncate text-lg leading-tight font-bold">{APP_NAME}</h1>
        <p role="status" className="flex items-center gap-2 text-sm text-white/85">
          <span className={`size-2 rounded-full ${status === 'online' ? 'bg-[#5fe39a]' : 'bg-mango'}`} />
          {text}
        </p>
      </div>
      <button
        onClick={onShowPeople}
        aria-label="Show who is online"
        className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-mango md:hidden"
      >
        <PeopleIcon />
      </button>
    </header>
  )
}
