// Zustand store can handle:
import { create } from "zustand";

// ✔ API calls
// ✔ Async functions
// ✔ Loading states
// ✔ Error handling
// ✔ Server response caching
// ✔ Optimistic updates

export const useUserStore = create((set) => ({
    user:null,
    loading:false,
    error:null,

    fetchUser:async () => {
         set({loading:true , error:null})

         try{
            const res = await fetch("https://jsonplaceholder.typicode.com/users/1");
            const data = await res.json()


             set({user:data , loading:false})

         }catch(error){
              set({error:`Failed to fetch data:${error.message}` , loadin:false })
         }
    }
}))