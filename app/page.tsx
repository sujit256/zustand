"use client"
import Counter from '@/components/Counter'
import CounterButton from '@/components/CounterButton'
import CounterValue from '@/components/CounterValue'
import Navbar from '@/components/Navbar'
import UserComponent from '@/components/UserComponent'


export default function Home() {
  return (
    <div>
       {/* <Counter/> */}
       <CounterValue/>
       <CounterButton/>
       <Navbar/>
       <UserComponent/>
    </div>
  )
}
