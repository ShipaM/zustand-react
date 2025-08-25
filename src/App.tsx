import "./App.css";
import { useEffect, useState } from "react";
import Icons from "./components/Icons";
import ValueContainer from "./components/ValueContainer";
import ButtonsContainer from "./components/ButtonsContainer";
import ValueUsingZustand from "./components/ValueUsingZustand";
import ButtonsContainerUsingZustand from "./components/ButtonsContainerUsingZustand";
import {
  completeTodo,
  deleteTodo,
  fetchTodos,
  useIsLoading,
  useTodos,
} from "./store/useTodosStore";

type Todo = {
  id: number;
  userId: number;
  completed: boolean;
  todo: string;
};

function App() {
  const [count, setCount] = useState<number>(0);
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const storeTodos = useTodos();
  const storeIsLoading = useIsLoading();

  const handleIncrement = () => {
    setCount((count) => count + 1);
  };

  const handleDecrement = () => {
    setCount((count) => count - 1);
  };

  const handleCompleate = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDelete = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  useEffect(() => {
    setIsLoading(true);

    fetch("https://dummyjson.com/todos?limit=10")
      .then((res) => res.json())
      .then((data) => {
        setTodos(data.todos);
      })
      .catch((error) => console.error("Error fetching todos:", error))
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  return (
    <>
      <Icons />
      <ValueContainer count={count} />

      <ButtonsContainer
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
      />

      {/* <button onClick={fetchTodos}>Загрузить todos</button> */}

      <div className="todos">
        <h1>Todo List</h1>

        {!storeIsLoading ? (
          <ul className="todo-list">
            {todos.map((todo) => (
              <li key={todo.id} className={todo.completed ? "completed" : ""}>
                <span
                  className={`todo-text ${
                    todo.completed ? "completed-text" : ""
                  }`}
                >
                  {todo.todo}
                </span>
                <div className="actions">
                  <button onClick={() => handleCompleate(todo.id)}>
                    {todo.completed ? "✅" : "☑️"}
                  </button>
                  <button onClick={() => handleDelete(todo.id)}>❌</button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          "Loading..."
        )}
      </div>

      <hr />
      <ValueUsingZustand />
      <ButtonsContainerUsingZustand />

      <button onClick={fetchTodos}>Upload todos</button>

      <div className="todos">
        <h1>Todo List</h1>

        {!isLoading ? (
          <ul className="todo-list">
            {storeTodos.map((todo) => (
              <li key={todo.id} className={todo.completed ? "completed" : ""}>
                <span
                  className={`todo-text ${
                    todo.completed ? "completed-text" : ""
                  }`}
                >
                  {todo.todo}
                </span>
                <div className="actions">
                  <button onClick={() => completeTodo(todo.id)}>
                    {todo.completed ? "✅" : "☑️"}
                  </button>
                  <button onClick={() => deleteTodo(todo.id)}>❌</button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          "Loading..."
        )}
      </div>
    </>
  );
}

export default App;
