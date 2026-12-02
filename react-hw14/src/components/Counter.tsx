
import { increment, decrement, incrementByAmount } from "../store/slices/counterSlice";
import { useAppDispatch, useAppSelector } from "../store/hooks";



export function Counter() {

  const count = useAppSelector((state) => state.counter.value)
  const dispatch = useAppDispatch()

  return (
    <section className="simple-counter" aria-label="Лічильник">
      <h2 className="simple-counter__title">Лічильник</h2>
      <p className="simple-counter__value">{count}</p>

      <div className="simple-counter__buttons">
        <button
          type="button"
          className="simple-counter__btn simple-counter__btn--plus"
          onClick={() => dispatch(increment())}
        >
          +1
        </button>
        <button
          type="button"
          className="simple-counter__btn simple-counter__btn--minus"
          onClick={() => dispatch(decrement())}
        >
          -1
        </button>
        <button
          type="button"
          className="simple-counter__btn simple-counter__btn--plus"
          onClick={() => dispatch(incrementByAmount(2))}
        >
          +2
        </button>
        <button
          type="button"
          className="simple-counter__btn simple-counter__btn--minus"
          onClick={() => {}}
        >
          -2
        </button>
        <button
          type="button"
          className="simple-counter__btn simple-counter__btn--plus"
          onClick={() => dispatch(incrementByAmount(3))}
        >
          +3
        </button>
        <button
          type="button"
          className="simple-counter__btn simple-counter__btn--minus"
          onClick={() => {}}
        >
          -3
        </button>
      </div>
    </section>
  );
}
