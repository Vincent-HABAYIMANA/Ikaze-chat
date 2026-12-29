import { colorFor } from '../lib/format'

export default function Avatar({ id, name }) {
  return (
    <span
      className="grid size-9 shrink-0 place-items-center rounded-full font-semibold text-white"
      style={{ backgroundColor: colorFor(id) }}
      aria-hidden="true"
    >
      {[...name][0]?.toUpperCase()}
    </span>
  )
}
