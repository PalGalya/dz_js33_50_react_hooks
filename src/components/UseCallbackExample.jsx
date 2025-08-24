import { useState, useCallback } from "react";
import ChildComponent from "./ChildComponent";


// Хук useCallback для оптимізації передачі функцій у дочірні компоненти

const UseCallbackExample = () => {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  // Функція без мемоізації - створюється знову при кожному рендері
  const handleClickWithoutCallback = () => {
    console.log("Натискання кнопки без мемоізації");
  };

  // Функція з мемоізацією через useCallback
  const handleClickWithCallback = useCallback(() => {
    console.log("Натискання кнопки з мемоізацією");
    setCount((prevCount) => prevCount + 1);
  }, []); // Порожній масив залежностей - функція створюється тільки один раз

  // Функція з залежностями
  const processText = useCallback(() => {
    console.log("Обробка тексту:", text);
    return text.length > 0 ? `Оброблений текст: ${text.toUpperCase()}` : "";
  }, [text]); // Залежність від text - функція створюється заново при зміні text

  return (
    <div className="example-block">
      <h2>Приклад використання useCallback</h2>

      <div>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Введіть текст..."
        />
        <p>Лічильник: {count}</p>
      </div>

      <div className="child-components">
        <ChildComponent
          title="Без useCallback"
          onClick={handleClickWithoutCallback}
          description="Ця функція створюється заново при кожному рендері"
        />

        <ChildComponent
          title="З useCallback"
          onClick={handleClickWithCallback}
          description="Ця функція мемоізована і не створюється заново"
        />

        <ChildComponent
          title="useCallback із залежностями"
          onClick={() => console.log(processText())}
          description="Ця функція створюється заново тільки коли змінюється текст"
          highlight={text.length > 0}
        />
      </div>
    </div>
  );
};

export default UseCallbackExample;
