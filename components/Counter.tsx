import {useCounterStore} from "./../store/counterStore"

export default function Counter() {
   const {count , increase , decrease , reset}  = useCounterStore()
  return (
    <div>
        <h1>Counter:{count}</h1>
        <div className="flex gap-3">

        <button onClick={increase}>increase</button>
        <button onClick={decrease}>decrease</button>
        <button onClick={reset}>reset</button>
        </div>
    </div>
  )
}
