import { createRoot } from "react-dom/client";

// ----------------
// App
// ----------------

function App() {
  return <div>App</div>;
}

// ----------------
// mount
// ----------------

const rootElement = document.getElementById("root");
if (rootElement) {
  const root = createRoot(rootElement);
  root.render(<App />);
}
