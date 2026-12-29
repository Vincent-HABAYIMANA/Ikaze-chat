import { colorFor, formatTime } from '../lib/format'
import Avatar from './Avatar'

export default function MessageBubble({ message, mine, firstOfGroup, onRetry }) {
  const { state, username, content, created_at, sender_id } = message

  return (
    <li className={`flex gap-2 ${firstOfGroup ? 'mt-3' : 'mt-1'} ${mine ? 'justify-end' : ''}`}>
      {!mine && (
        <div className="w-9 shrink-0">{firstOfGroup && <Avatar id={sender_id} name={username} />}</div>
      )}

      <div className={`flex max-w-[80%] flex-col sm:max-w-[70%] ${mine ? 'items-end' : 'items-start'}`}>
        <div
          className={`pop max-w-full rounded-2xl px-3 py-2 ${mine ? 'bg-lake text-white' : 'bg-white'} ${
            firstOfGroup ? (mine ? 'rounded-tr-sm' : 'rounded-tl-sm') : ''
          }`}
        >
          {firstOfGroup && (
            <p className={`text-sm font-bold wrap-anywhere ${mine ? 'text-mango' : ''}`}
              style={mine ? undefined : { color: colorFor(sender_id) }}>
              {username}
            </p>
          )}
          <p className="whitespace-pre-wrap wrap-anywhere">
            {content}
            <time dateTime={created_at}
              className={`float-right mt-1.5 ml-3 text-xs ${mine ? 'text-white/80' : 'text-muted'}`}>
              {state === 'sending' ? 'Sending…' : formatTime(created_at)}
            </time>
          </p>
        </div>

        {state === 'failed' && (
          <p role="alert" className="mt-1 rounded-lg bg-white px-2 py-1 text-sm text-red-700">
            Not sent.{' '}
            <button onClick={() => onRetry(message)} className="cursor-pointer font-semibold underline">
              Send again
            </button>
          </p>
        )}
      </div>
    </li>
  )
}
