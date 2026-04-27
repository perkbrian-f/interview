import { useState, useEffect, useRef } from "react";

const FRUITS = [
  "Apple", "Banana", "Cherry", "Date",
  "Elderberry", "Fig", "Grape", "Honeydew",
  "Kiwi", "Lemon", "Mango", "Nectarine",
  "Orange", "Papaya", "Quince", "Raspberry",
];

function App() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<string[]>(FRUITS);
  const renderCount = useRef(0);

  useEffect(() => {
    const filtered = FRUITS.filter((fruit) =>
      fruit.toLowerCase().includes(query.toLowerCase())
    );
    console.log(`[App] Filtering (count: ${renderCount.current++})`);
    setResults(filtered);
  }, [query, results]);

  return (
    <div style={{ maxWidth: 480, margin: "0 auto", padding: 24 }}>
      <h2>Fruit Search</h2>
      <input
        type="text"
        placeholder="Search fruits..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          width: "100%",
          padding: "8px 12px",
          fontSize: 16,
          borderRadius: 6,
          border: "1px solid #ccc",
          boxSizing: "border-box",
        }}
      />
      <ul style={{ listStyle: "none", padding: 0 }}>
        {results.map((item) => (
          <li key={item} style={{ padding: "8px 0", borderBottom: "1px solid #eee" }}>
            {item}
          </li>
        ))}
        {results.length === 0 && <li style={{ color: "#999" }}>No results found</li>}
      </ul>
    </div>
  );
}

export default App;
