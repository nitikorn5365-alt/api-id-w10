"use client";

import { useEffect, useState } from "react";

type Quote = {
  id: number;
  quote: string;
};

export default function HomePage() {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [randomQuote, setRandomQuote] = useState<Quote | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchQuotes() {
      try {
        const res = await fetch("/api/quotes");

        if (!res.ok) {
          throw new Error("API route error");
        }

        const data: Quote[] = await res.json();
        setQuotes(data);
        setRandomQuote(data[Math.floor(Math.random() * data.length)]);
      } catch (err) {
        console.error(err);
        setError("ไม่สามารถโหลดข้อมูลคำคมได้");
      } finally {
        setLoading(false);
      }
    }

    fetchQuotes();
  }, []);

  function randomNewQuote() {
    if (quotes.length > 0) {
      const q = quotes[Math.floor(Math.random() * quotes.length)];
      setRandomQuote(q);
    }
  }

  if (loading) {
    return (
      <main style={{ padding: 40, textAlign: "center" }}>
        <h2>กำลังโหลดข้อมูล...</h2>
      </main>
    );
  }

  if (error) {
    return (
      <main style={{ padding: 40, textAlign: "center", color: "red" }}>
        <h2>{error}</h2>
      </main>
    );
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to bottom, #f1f1f1, #ffffff)",
        padding: 30,
      }}
    >
      <div
        style={{
          maxWidth: 900,
          margin: "0 auto",
          background: "white",
          borderRadius: 16,
          padding: 30,
          boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
        }}
      >
        <h1 style={{ textAlign: "center", marginBottom: 10 }}>
          Kimi Räikkönen Quotes
        </h1>

        <p style={{ textAlign: "center", color: "#666", marginBottom: 30 }}>
          ใช้ Public API เพื่อแสดงคำคมจากนักแข่ง Formula 1
        </p>

        {/* Random Quote Card */}
        {randomQuote && (
          <div
            style={{
              borderLeft: "6px solid #111",
              background: "#f9fafb",
              padding: 20,
              borderRadius: 12,
              marginBottom: 20,
              fontSize: 18,
            }}
          >
            “{randomQuote.quote}”
          </div>
        )}

        <div style={{ textAlign: "center", marginBottom: 30 }}>
          <button
            onClick={randomNewQuote}
            style={{
              padding: "12px 20px",
              borderRadius: 8,
              border: "none",
              background: "#111",
              color: "white",
              fontSize: 14,
              cursor: "pointer",
            }}
          >
            สุ่มคำคมใหม่
          </button>
        </div>

        <hr style={{ margin: "30px 0" }} />

        <h2 style={{ marginBottom: 10 }}>คำคมทั้งหมด</h2>

        <ul style={{ lineHeight: 1.8 }}>
          {quotes.map((q) => (
            <li key={q.id}>• {q.quote}</li>
          ))}
        </ul>
      </div>
    </main>
  );
}
