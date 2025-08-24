import { memo, useEffect, useRef } from "react";


// Дочірній компонент, оптимізований за допомогою React.memo
const ChildComponent = memo(({ title, onClick, description, highlight }) => {
  const renderCount = useRef(0);

  useEffect(() => {
    renderCount.current += 1;
  });

  console.log(`Рендер компонента "${title}": ${renderCount.current}`);

  return (
    <div className={`child-component ${highlight ? "highlight" : ""}`}>
      <h3>{title}</h3>
      <p>{description}</p>
      <button onClick={onClick}>Натисни мене</button>
      <p className="render-count">Кількість рендерів: {renderCount.current}</p>
    </div>
  );
});

ChildComponent.displayName = "ChildComponent";

export default ChildComponent;
