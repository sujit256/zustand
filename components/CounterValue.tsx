import {useCounterStore} from "./../store/counterStore"

export default function CounterValue() {
    const count = useCounterStore((state) => state.count)
  return (
    <div>Counter:{count}</div>
  )
}
