import type { FC } from "react";
import Value from "./Value";

interface IProps {
  count: number;
}

const ValueContainer: FC<IProps> = ({ count }) => {
  return (
    <div>
      <h4>Number:</h4>
      <Value count={count} />
    </div>
  );
};

export default ValueContainer;
