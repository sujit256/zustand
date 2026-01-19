📘 ZUSTAND – Full Notes (2025 Ultimate Guide)

By Susit’s level, for FAANG-level development.

⭐ 1. What is Zustand?

Zustand is a tiny, fast, scalable state management library for React.

👉 Simple Definition

“Zustand is a global store where any component can read or update data without prop drilling.”

👉 Features

No Provider wrapper needed

No prop drilling

No unnecessary re-renders

Works outside React components

Very small (1 KB)

Easy to learn + powerful

⭐ 2. Why Zustand over Context API?

Context API has a big problem:

❌ Provider value changes → ALL consumers re-render
Even if they don’t use that part.

Zustand:

✔ Uses selectors → Only the component using the changed state re-renders
✔ More predictable
✔ Faster
✔ Cleaner

👉 Perfect for:

Dashboard

Ecommerce

Authentication

Theme

Cart system

User profile

Settings

AI apps

⭐ 3. How Zustand Works (Core Idea)

Zustand’s store works like this:

const useStore = create((set) => ({
  count: 0,
  increase: () => set((state) => ({ count: state.count + 1 }))
}));


Use it:

const count = useStore((state) => state.count);

Core Concepts:

Store → Global data

set() → Updates state

Selector → Choose specific state

No provider

Reactivity only where needed

⭐ 4. Creating Your First Store
store/counterStore.js
import { create } from "zustand";

export const useCounterStore = create((set) => ({
  count: 0,
  increase: () => set((state) => ({ count: state.count + 1 })),
  decrease: () => set((state) => ({ count: state.count - 1 })),
}));

⭐ 5. Using Zustand in Components
CounterValue.jsx
const count = useCounterStore((state) => state.count);
return <h1>{count}</h1>;

CounterButton.jsx
const increase = useCounterStore((state) => state.increase);
return <button onClick={increase}>+</button>;


✔ Value changes → Only Value component updates
✔ Button does not re-render

⭐ 6. Async API Calls in Zustand (Very Important)

Zustand supports async functions in store.

store/userStore.js
export const useUserStore = create((set) => ({
  user: null,
  loading: false,
  error: null,

  fetchUser: async () => {
    set({ loading: true });
    try {
      const res = await fetch("/api/user");
      const data = await res.json();
      set({ user: data, loading: false });
    } catch (err) {
      set({ error: "Failed to fetch", loading: false });
    }
  }
}));


✔ Handles API
✔ Caching
✔ Loading state
✔ Error state

⭐ 7. Zustand Persist (Save data in LocalStorage)

Useful for:

Cart

Theme

Login tokens

Wishlist

Example
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useCartStore = create(
  persist(
    (set) => ({
      items: [],
      addItem: (item) =>
        set((state) => ({ items: [...state.items, item] })),
    }),
    { name: "cart-storage" }
  )
);


Automatically saved even after refresh.

⭐ 8. Zustand DevTools
import { devtools } from "zustand/middleware";

export const useStore = create(
  devtools((set) => ({
    count: 0,
    increase: () => set({ count: count + 1 }),
  }))
);


Now you can debug just like Redux DevTools!

⭐ 9. Using Zustand Outside Components

Zustand can be used in:

✔ utils
✔ API routes
✔ server actions
✔ event listeners
✔ plain JS files

Example:

useStore.getState().increase();


Redux or Context cannot do this easily.

⭐ 10. Zustand Best Practices (2025)
✔ Use selectors
useStore((s) => s.user);

✔ For objects always use shallow compare
useStore((s) => ({ a: s.a, b: s.b }), shallow);

✔ Use persist for long-term data
✔ Organize store files inside /store
✔ Avoid putting huge nested objects in Zustand
✔ Don’t use Zustand for server-state → use React Query