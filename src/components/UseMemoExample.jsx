import { useState, useMemo } from "react";
import { calculateFactorial } from "../utils/factorial";

const UseMemoExample = () => {
  const [number, setNumber] = useState(5);
  // Мемоізація факторіалу
  const factorial = useMemo(() => calculateFactorial(number), [number]);

  return (
    <div style={{ padding: 20 }}>
      <h2>useMemo (оптимізація обчислень)</h2>
      <label>
        Число:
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
      <p style={{ color: "#888" }}>
        Факторіал обчислюється тільки при зміні числа (useMemo)
      </p>
    </div>
  );
};

export default UseMemoExample;
