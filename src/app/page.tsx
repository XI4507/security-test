import { ProductList } from "./ProductList";
import styles from "./page.module.css";

const postmanSteps = [
  {
    label: "List products",
    method: "GET",
    url: "http://localhost:3000/api/products",
    body: null as string | null,
  },
  {
    label: "Add a product (no login)",
    method: "POST",
    url: "http://localhost:3000/api/products",
    body: '{"name":"Hacked Item","price":0}',
  },
  {
    label: "Delete a product (no login)",
    method: "DELETE",
    url: "http://localhost:3000/api/products/1",
    body: null,
  },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1 className={styles.title}>Product catalog (demo)</h1>
        <p className={styles.lead}>
          These APIs are <strong>not protected</strong> on purpose. Try adding or
          deleting items from Postman with no login — then open{" "}
          <code className={styles.code}>src/app/api/products/route.ts</code> and
          ask what checks are missing.
        </p>

        <section className={styles.section}>
          <h2>Products</h2>
          <ProductList />
        </section>

        <section className={styles.section}>
          <h2>Try in Postman</h2>
          <ul className={styles.list}>
            {postmanSteps.map((step) => (
              <li key={step.label} className={styles.endpoint}>
                <PostmanStep
                  method={step.method}
                  label={step.label}
                  url={step.url}
                  body={step.body}
                />
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}

function PostmanStep({
  method,
  label,
  url,
  body,
}: {
  method: string;
  label: string;
  url: string;
  body: string | null;
}) {
  const curl = body
    ? `curl -s -X ${method} ${url} \\\n  -H "Content-Type: application/json" \\\n  -d '${body}'`
    : `curl -s -X ${method} ${url}`;

  return (
    <>
      <div>
        <strong>{method}</strong> — {label}
      </div>
      <code className={styles.url}>{url}</code>
      <pre className={styles.pre}>{curl}</pre>
    </>
  );
}