import { useLayoutEffect, useRef, useState } from 'react'
import { MAX_MESSAGE_LENGTH } from '../config'
import { SendIcon } from './Icons'

export default function MessageInput({ onSend }) {
  const [text, setText] = useState('')
  const inputRef = useRef(null)
  const canSend = text.trim() !== ''

  // The box grows with the text, up to 8rem.
  useLayoutEffect(() => {
    const input = inputRef.current
    input.style.height = 'auto'
    input.style.height = `${input.scrollHeight}px`
  }, [text])

  function send() {
    if (!canSend) return
    onSend(text.trim())
    setText('')
    inputRef.current.focus()
  }

  function handleKeyDown(event) {
    // Computer: Enter sends, Shift + Enter makes a new line.
    // Phone: Enter makes a new line, like in WhatsApp.
    const isPhone = window.matchMedia('(pointer: coarse)').matches
    if (event.key === 'Enter' && !event.shiftKey && !isPhone && !event.nativeEvent.isComposing) {
      event.preventDefault()
      send()
    }
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        send()
      }}
      className="border-t border-line bg-white px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-6"
    >
      <div className="mx-auto flex max-w-4xl items-end gap-2">
        <textarea
          ref={inputRef}
          rows={1}
          value={text}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={handleKeyDown}
          maxLength={MAX_MESSAGE_LENGTH}
          placeholder="Write a message"
          aria-label="Message"
          className="max-h-32 min-w-0 flex-1 resize-none rounded-3xl bg-mist px-4 py-2.5 text-base leading-6 outline-none placeholder:text-muted focus:ring-2 focus:ring-lake"
        />
        <button
          type="submit"
          disabled={!canSend}
          aria-label="Send"
          className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-mango outline-offset-2 outline-lake transition hover:bg-[#ffc654] focus-visible:outline-3 active:scale-95 disabled:cursor-default disabled:bg-line disabled:text-muted"
        >
          <SendIcon />
        </button>
      </div>
    </form>
  )
}
