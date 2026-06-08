import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchItems() {
      try {
        const delay = new Promise((resolve) => setTimeout(resolve, 3000));
        const response = await fetch("https://fakestoreapi.com/products");

        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }

        const data = await response.json();
        await delay;
        setItems(data.slice(0, 12));
      } catch (err) {
        setError("Something went wrong. Please try again later.");
      } finally {
        setLoading(false);
      }
    }

    fetchItems();
  }, []);

  return (
    <main className="page">
      <section className="panel">
        <div className="header">
          <div>
            <p className="eyebrow">React API Demo</p>
            <h1>Data Fetching List</h1>
          </div>
          <span className="count">{items.length} items</span>
        </div>

        {loading && <p className="status">Loading items...</p>}

        {error && <p className="error">{error}</p>}

        {!loading && !error && (
          <div className="list">
            {items.map((item) => (
              <article className="card" key={item.id}>
                <span className="item-id">${item.price}</span>
                <h2>{item.title}</h2>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
