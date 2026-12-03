import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { decrement, increment } from "./redux/slides/counterSlide";
import styled from "styled-components";
function App() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  const TomatoButton = styled.button({
    background: "tomato",
    color: "white",
    borderColor: "green",
  });
  // rendering logic is the same as the TS version
  return (
    <div>
      <div>
        <TomatoButton aria-label="Increment value" onClick={() => dispatch(increment())}>
          Increment
        </TomatoButton>
        <span>{count}</span>
        <button aria-label="Decrement value" onClick={() => dispatch(decrement())}>
          Decrement
        </button>
      </div>
    </div>
  );
}
export default App;
