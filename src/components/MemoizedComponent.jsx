import { memo, useRef, useEffect } from "react";

// Мемоізований компонент, рендериться тільки при зміні text або count
const MemoizedComponent = memo(({ text, count }) => {
  const renderCount = useRef(0);
  useEffect(() => {
    renderCount.current += 1;
  });
  return (
    <div style={{ border: "1px solid #ccc", padding: 10, marginTop: 10 }}>
      <div>Текст: {text}</div>
      <div>Лічильник: {count}</div>
      <div style={{ fontSize: 12, color: "#888" }}>
        Рендерів: {renderCount.current}
      </div>
    </div>
  );
});

export default MemoizedComponent;
