// import { useCounterStore } from "../store/useCounterStore";

import { incrementCount, decrementCount } from "../store/useCounterStore";

const ButtonsContainerUsingZustand = () => {
  // const increment = useCounterStore((state) => state.increment);
  // const decrement = useCounterStore((state) => state.decrement);

  return (
    <div className="card">
      <button onClick={incrementCount()}>Increase number</button>
      <button onClick={decrementCount()}>Decrease number</button>
    </div>
  );
};

export default ButtonsContainerUsingZustand;
