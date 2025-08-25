import { create, type StateCreator } from "zustand";
import { createJSONStorage, devtools } from "zustand/middleware";
import { persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

type Todo = {
  id: number;
  userId: number;
  completed: boolean;
  todo: string;
};

type InitialStateType = {
  todos: Todo[];
  isLoading: boolean;
};

type Actions = {
  fetchTodos: () => Promise<void>;
  completeTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
};

type TodosStore = InitialStateType & Actions;

const initialState: InitialStateType = {
  todos: [],
  isLoading: false,
};

const todosStore: StateCreator<
  TodosStore,
  [
    ["zustand/immer", never],
    ["zustand/devtools", never],
    ["zustand/persist", unknown]
  ]
> = (set) => ({
  ...initialState,

  fetchTodos: async () => {
    set({ isLoading: true }, false, "fetchTodos");

    try {
      const response = await fetch("https://dummyjson.com/todos?limit=10");
      const data = await response.json();

      set({ todos: data.todos }, false, "fetchTodos/success");
    } catch (error) {
      console.log("Error fetching todos:", error);

      set({ todos: [] }, false, "fetchTodos/failed");
    } finally {
      set({ isLoading: false }, false, "fetchTodos/finally");
    }
  },
  completeTodo: (id: number) => {
    set(
      (state) => {
        const todo = state.todos.find((todo: Todo) => todo.id === id);

        if (todo) {
          todo.completed = !todo.completed;
        }
      },
      false,
      "completeTodo"
    );
  },
  deleteTodo: (id: number) => {
    set(
      (state) => {
        const index = state.todos.findIndex((todo: Todo) => todo.id === id);

        if (index !== -1) {
          state.todos.splice(index, 1);
        }
      },
      false,
      "deleteTodo"
    );
  },
});

// Store
const useTodoStore = create<TodosStore>()(
  immer(
    devtools(
      persist(todosStore, {
        name: "todo-storage",
        storage: createJSONStorage(() => localStorage),
        partialize: (state) => ({ todos: state.todos }),
      })
    )
  )
);

// Selectors
export const useTodos = () => useTodoStore((state) => state.todos);
export const useIsLoading = () => useTodoStore((state) => state.isLoading);

export const fetchTodos = () => useTodoStore.getState().fetchTodos();
export const completeTodo = (id: number) =>
  useTodoStore.getState().completeTodo(id);
export const deleteTodo = (id: number) =>
  useTodoStore.getState().deleteTodo(id);
