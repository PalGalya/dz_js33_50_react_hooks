import { useState } from "react";
import MemoizedComponent from "./MemoizedComponent";


 // React.memo для оптимізації повторних рендерів
const ReactMemoExample = () => {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("Це приклад тексту");

  return (
    <div className="example-block">
      <h2>Приклад використання React.memo</h2>

      <div className="controls">
        <div>
          <p>Лічильник: {count}</p>
          <button onClick={() => setCount(count + 1)}>
            Збільшити лічильник
          </button>
        </div>

        <div>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Змініть текст..."
          />
        </div>
      </div>

      <div className="components-comparison">
        <div className="component-column">
          <h3>Компонент без React.memo</h3>
          <MemoizedComponent
            title="Без React.memo"
            data={text}
            count={count}
            useMemo={false}
          />
        </div>

        <div className="component-column">
          <h3>Компонент з React.memo</h3>
          <MemoizedComponent
            title="З React.memo"
            data={text}
            count={count}
            useMemo={true}
          />
        </div>
      </div>

      <p className="note">
        Звичайний компонент рендериться при кожній зміні
        лічильника, а мемоізований - тільки коли змінюється текст.
      </p>
    </div>
  );
};

export default ReactMemoExample;
