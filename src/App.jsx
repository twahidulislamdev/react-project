import "./App.css";
import { useSelector, useDispatch } from "react-redux";
import { decrement, increment } from "/src/features/counter/counterSlice";

function App() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <>
      <div className="flex justify-center items-center mt-15">
        <div className="space-x-10">
          <button
            className="px-5 py-2 bg-blue-500 rounded-lg"
            aria-label="Increment value"
            onClick={() => dispatch(decrement())}
          >
            Decrement
          </button>
          <span className="text-xl">{count}</span>
          <button
            className="px-5 py-2 bg-blue-500 rounded-lg"
            aria-label="Decrement value"
            onClick={() => dispatch(increment())}
          >
            Increment
          </button>
        </div>
      </div>
    </>
  );
}

export default App;
