import { create, type StateCreator } from "zustand";
import { createJSONStorage, devtools } from "zustand/middleware";
import { persist } from "zustand/middleware";

// type CounterStore = {
//   count: number;
//   increment: () => void;
//   decrement: () => void;
// };

type InitialStateType = {
  count: number;
  newCount: number;
};

type Actions = {
  increment: () => void;
  decrement: () => void;
};

type CounterStore = InitialStateType & Actions;

const initialState: InitialStateType = {
  count: 0,
  newCount: 10,
};

const counterStore: StateCreator<
  CounterStore,
  [["zustand/devtools", never], ["zustand/persist", unknown]]
> = (set) => ({
  ...initialState,
  increment: () =>
    set((state) => ({ count: state.count + 1 }), false, "increment"),
  decrement: () =>
    set((state) => ({ count: state.count - 1 }), false, "decrement"),
});

// Store
export const useCounterStore = create<CounterStore>()(
  // Persist gives us access to use local storage
  devtools(
    persist(counterStore, {
      name: "counter-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ count: state.count }),
    })
  )
);

// Selectors
export const useCount = () => useCounterStore((state) => state.count);

export const incrementCount = () => useCounterStore.getState().increment;
export const decrementCount = () => useCounterStore.getState().decrement;
