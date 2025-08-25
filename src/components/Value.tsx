import type { FC } from "react";

interface IProps {
  count: number;
}

const Value: FC<IProps> = ({ count }) => {
  return (
    <>
      <h3>Value Using useState</h3>
      <h2>{count}</h2>
    </>
  );
};

export default Value;
