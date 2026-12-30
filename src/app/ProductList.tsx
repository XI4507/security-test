"use client";

import { useCallback, useEffect, useState } from "react";
import styles from "./page.module.css";

type Product = {
  id: string;
  name: string;
  price: number;
};

export function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/products", { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as Product[];
      setProducts(data);
    } catch {
      setError("Could not load products");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    const onFocus = () => void load();
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, [load]);

  return (
  <>
      <div className={styles.productToolbar}>
        <p className={styles.muted}>
          Loaded from <code>/api/products</code> (same data as curl).
        </p>
        <button type="button" className={styles.refreshBtn} onClick={() => void load()}>
          Refresh list
        </button>
      </div>
      {loading && products.length === 0 && (
        <p className={styles.muted}>Loading…</p>
      )}
      {error && <p className={styles.error}>{error}</p>}
      <ul className={styles.productList}>
        {products.map((p) => (
          <li key={p.id} className={styles.productRow}>
            <span className={styles.productName}>{p.name}</span>
            <span className={styles.productMeta}>
              id <code>{p.id}</code> · ${p.price}
            </span>
          </li>
        ))}
      </ul>
      {!loading && products.length === 0 && !error && (
        <p className={styles.muted}>No products yet.</p>
      )}
    </>
  );
}