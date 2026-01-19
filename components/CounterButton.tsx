import {useCounterStore} from "./../store/counterStore"


export default function CounterButton() {
    const increase = useCounterStore((state) => state.increase)
    const decrease = useCounterStore((state) => state.decrease)
    const reset = useCounterStore((state) => state.reset)
  return (
    <div className="flex gap-3">

        <button onClick={increase}>increase</button>
        <button onClick={decrease}>decrease</button>
        <button onClick={reset}>reset</button>
        </div>
  )
}
