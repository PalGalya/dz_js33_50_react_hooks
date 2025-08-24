import { useState } from "react";
import AnotherComponent from "./components/AnotherComponent";
import UseMemoExample from "./components/UseMemoExample";
import ReactMemoExample from "./components/ReactMemoExample";

const EXAMPLES = [
  { name: "useMemo", component: <UseMemoExample /> },
  { name: "useCallback", component: <AnotherComponent /> },
  { name: "React.memo", component: <ReactMemoExample /> },
];

function App() {
  const [tab, setTab] = useState(0);
  return (
    <div style={{ maxWidth: 500, margin: "0 auto", fontFamily: "sans-serif" }}>
      <h1>Оптимізація React-додатків через мемоізацію</h1>
      <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
        {EXAMPLES.map((ex, i) => (
          <button
            key={ex.name}
            onClick={() => setTab(i)}
            style={{ fontWeight: tab === i ? "bold" : "normal" }}
          >
            {ex.name}
          </button>
        ))}
      </div>
      <div
        style={{ border: "1px solid #eee", borderRadius: 8, minHeight: 200 }}
      >
        {EXAMPLES[tab].component}
      </div>
    </div>
  );
}

export default App;
