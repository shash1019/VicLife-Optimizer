import { useEffect, useState } from "react";

import "./App.css";

function App() {
  const [status, setStatus] = useState<string>("Loading...");

  useEffect(() => {
    const apiBase = import.meta.env.VITE_API_URL || "http://localhost:8080";
    fetch(`${apiBase}/health`)
      .then((r) => r.json())
      .then((j) => setStatus(`API OK: ${JSON.stringify(j)}`))
      .catch((e) => setStatus(`API error: ${String(e)}`));
  }, []);

  return (
    <div style={{ fontFamily: "system-ui", padding: 24 }}>
      <h1>VicLife Optimizer</h1>
      <p>This is the starter UI.</p>
      <pre>{status}</pre>
    </div>
  );
}

export default App;
