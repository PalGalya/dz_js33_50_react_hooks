import { useState, useMemo, useCallback } from "react";
import { calculateFactorial } from "../utils/factorial";

const AnotherComponent = () => {
  const [number, setNumber] = useState(5);
  const [count, setCount] = useState(0);

  // Мемоізація обчислення факторіалу
  const factorial = useMemo(() => calculateFactorial(number), [number]);

  // Мемоізована функція для лічильника
  const increment = useCallback(() => setCount((c) => c + 1), []);

  return (
    <div style={{ padding: 20 }}>
      <h2>useMemo та useCallback</h2>
      <div>
        <label>
          Число для факторіалу:
          <input
            type="number"
            value={number}
            min="0"
            max="10"
            onChange={(e) => setNumber(Number(e.target.value))}
            style={{ marginLeft: 8 }}
          />
        </label>
        <p>
          Факторіал: <b>{factorial}</b>
        </p>
      </div>
      <div>
        <button onClick={increment}>Збільшити лічильник</button>
        <span style={{ marginLeft: 10 }}>Лічильник: {count}</span>
      </div>
    </div>
  );
};

export default AnotherComponent;
