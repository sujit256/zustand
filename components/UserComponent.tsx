"use client"
import { useEffect } from "react"
import {useUserStore} from "../store/userStore"
export default function UserComponent() {
      const {user , loading , error , fetchUser} = useUserStore()

      useEffect(() => {
         fetchUser()
      } , [fetchUser])

  if(loading) <p>loading...</p>
  if(error) <p>{error}</p>
  return (
    <div>
         <h1>{user.id}</h1>
         <h1>{user.name}</h1>
         <h1>{user.email}</h1>
    </div>
  )
}
