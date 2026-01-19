import {useAppStore} from "../store/appStore"

export default function Navbar() {
     const theme = useAppStore((state) => state.theme)
     const {user}  = useAppStore()
  return (
     <nav>
         <h1>theme:{theme}</h1>
         <h1>user:{user}</h1>
     </nav>
  )
}
