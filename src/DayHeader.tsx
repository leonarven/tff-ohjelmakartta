import type { DayColumn } from "./types"

function DayHeader({ day }: { day: DayColumn }) {

  console.log(day);
  return (
    <>
        <b>{ day.label }</b>
    </>
  )
}

export default DayHeader
