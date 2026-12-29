import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { formatDay } from '../lib/format'
import { DownIcon } from './Icons'
import MessageBubble from './MessageBubble'

export default function MessageList({ messages, loadState, userId, onRetry, onReload }) {
  const listRef = useRef(null)
  const atBottom = useRef(true)
  const [showNewButton, setShowNewButton] = useState(false)

  const lastMessage = messages.at(-1)

  function scrollToBottom() {
    listRef.current.scrollTop = listRef.current.scrollHeight
    atBottom.current = true
    setShowNewButton(false)
  }

  function handleScroll() {
    const { scrollHeight, scrollTop, clientHeight } = listRef.current
    atBottom.current = scrollHeight - scrollTop - clientHeight < 80
    if (atBottom.current) setShowNewButton(false)
  }

  // Auto-scroll to the latest message. If the user is reading old messages,
  // we do not move the page. We show a button instead.
  useLayoutEffect(() => {
    if (!lastMessage) return
    if (atBottom.current || lastMessage.sender_id === userId) scrollToBottom()
    else setShowNewButton(true)
  }, [lastMessage?.id, userId])

  // Stay at the bottom when the phone keyboard opens.
  useEffect(() => {
    const observer = new ResizeObserver(() => atBottom.current && scrollToBottom())
    observer.observe(listRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="relative min-h-0 flex-1">
      <div ref={listRef} onScroll={handleScroll} tabIndex={0} role="log" aria-label="Messages"
        className="wallpaper h-full overflow-y-auto overscroll-contain px-3 py-4 outline-none sm:px-6">
        {messages.length === 0 && (
          <div className="grid h-full place-items-center text-center">
            {loadState === 'loading' && <p className="text-muted">Loading messages…</p>}
            {loadState === 'ready' && (
              <p className="text-muted">No messages yet.<br />Say hello to start the chat.</p>
            )}
            {loadState === 'error' && (
              <div>
                <p>Messages did not load. Check your internet connection.</p>
                <button onClick={onReload} className="mt-3 cursor-pointer rounded-xl bg-lake px-5 py-2.5 font-semibold text-white hover:bg-lake-dark">
                  Load again
                </button>
              </div>
            )}
          </div>
        )}

        <ol className="mx-auto max-w-4xl">
          {messages.map((message, index) => {
            const previous = messages[index - 1]
            const day = formatDay(message.created_at)
            const newDay = !previous || formatDay(previous.created_at) !== day
            // Show the name only on the first message of a group
            const firstOfGroup =
              newDay || previous.sender_id !== message.sender_id || previous.username !== message.username

            return (
              <Fragment key={message.id}>
                {newDay && (
                  <li className="my-4 text-center">
                    <span className="rounded-full bg-white px-3 py-1 text-sm text-muted">{day}</span>
                  </li>
                )}
                <MessageBubble
                  message={message}
                  mine={message.sender_id === userId}
                  firstOfGroup={firstOfGroup}
                  onRetry={onRetry}
                />
              </Fragment>
            )
          })}
        </ol>
      </div>

      {showNewButton && (
        <button
          onClick={scrollToBottom}
          className="pop absolute bottom-4 left-1/2 flex -translate-x-1/2 cursor-pointer items-center gap-2 rounded-full bg-lake px-4 py-2 font-semibold text-white shadow-lg hover:bg-lake-dark"
        >
          New messages <DownIcon />
        </button>
      )}
    </div>
  )
}
