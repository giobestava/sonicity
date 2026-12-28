
import { useEffect, useState } from "react";
import { checkApiHealth } from "./services/api";

function App() {
  const [apiMessage, setApiMessage] = useState("Connecting...");
  const [error, setError] = useState("");

  useEffect(() => {
    async function testConnection() {
      try {
        const data = await checkApiHealth();
        setApiMessage(data.message);
      } catch {
        setError("Could not connect to SONICITY API.");
      }
    }

    testConnection();
  }, []);

  return (
    <main>
      <h1>SONICITY</h1>
      <p>Backend connection test</p>

      {error ? (
        <p>{error}</p>
      ) : (
        <p>{apiMessage}</p>
      )}
    </main>
  );
}

export default App;
