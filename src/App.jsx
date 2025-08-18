import { useEffect, useMemo, useState } from "react";

export default function App() {
  const [q, setQ] = useState("react js");
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");


  const debouncedQ = useDebounce(q, 400);

  useEffect(() => {
    const fetchBooks = async () => {
      if (!debouncedQ.trim()) {
        setItems([]);
        return;
      }
      setLoading(true);
      setErr("");
      try {
        const url = `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(
          debouncedQ.trim()
        )}`;
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setItems(data.items || []);
      } catch (e) {
        setErr(e.message);
      } finally {
        setLoading(false);
      }
    };
    fetchBooks();
  }, [debouncedQ]);

  return (
    <div style={{ padding: 24, fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif" }}>
      <h1 style={{ margin: 0, marginBottom: 12 }}>Find a Book</h1>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="ค้นหา: react js, design patterns, blockchain..."
        style={{ padding: "8px 10px", width: 320, maxWidth: "100%" }}
      />
      <div style={{ fontSize: 12, color: "#666", marginTop: 6 }}>
        พิมพ์เพื่อค้นหา · ดีบัฟเฟอร์ 400ms
      </div>

      <ul style={{ marginTop: 16 }}>
        {loading && <li>กำลังค้นหา…</li>}
        {!loading && err && <li style={{ color: "#888" }}>ผิดพลาด: {err}</li>}
        {!loading && !err && items.length === 0 && q.trim() && (
          <li style={{ color: "#888" }}>ไม่พบผลลัพธ์</li>
        )}
        {!loading &&
          !err &&
          items.map((it) => {
            const v = it.volumeInfo || {};
            const title = v.title || "ไม่มีชื่อเรื่อง";
            const authors = Array.isArray(v.authors) ? v.authors.join(", ") : "ไม่ระบุผู้แต่ง";
            return (
              <li key={it.id}>
                <strong>{title}</strong>{authors ? " — " + authors : ""}
              </li>
            );
          })}
      </ul>
    </div>
  );
}

function useDebounce(value, delay = 400) {
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return v;
}

