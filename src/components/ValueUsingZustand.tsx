// import { useCounterStore } from "../store/useCounterStore";

import { useCount } from "../store/useCounterStore";

const ValueUsingZustand = () => {
  // const { count } = useCounterStore();
  const count = useCount();

  return (
    <>
      <h3>Value Using Zustand</h3>
      <h2>{count}</h2>
    </>
  );
};

export default ValueUsingZustand;
