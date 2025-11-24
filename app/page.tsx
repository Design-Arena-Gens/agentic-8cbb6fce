import { Suspense } from "react";
import { fetchTrendingProducts } from "../lib/fetchTrendingProducts";
import type { TrendingProduct } from "../lib/types";

async function TrendingProductsList() {
  const products = await fetchTrendingProducts();

  return (
    <section className="grid" aria-label="Trending digital products">
      {products.map((product) => (
        <article className="card" key={product.id}>
          <span className="pill">{product.source}</span>
          <h3>
            <a href={product.link} target="_blank" rel="noreferrer">
              {product.title}
            </a>
          </h3>
          <p>{product.summary}</p>
          <div className="metrics">
            {product.metrics ? (
              <span className="metric">
                <strong>
                  {Intl.NumberFormat("en-US", {
                    notation: "compact"
                  }).format(product.metrics.scoreValue)}
                </strong>
                {product.metrics.scoreLabel}
              </span>
            ) : null}

            {product.metrics?.comments ? (
              <span className="metric">
                <strong>{product.metrics.comments}</strong> Comments
              </span>
            ) : null}

            <span className="metric">
              <strong>
                {new Date(product.publishedAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric"
                })}
              </strong>
            </span>
          </div>
          {product.tags.length ? (
            <div className="metrics" aria-label="Tags">
              {product.tags.map((tag) => (
                <span key={`${product.id}-${tag}`} className="metric">
                  #{tag}
                </span>
              ))}
            </div>
          ) : null}
          <a className="source" href={product.link} target="_blank" rel="noreferrer">
            View launch ↗
          </a>
        </article>
      ))}
    </section>
  );
}

function Hero() {
  return (
    <header className="header">
      <div>
        <h1>Trending Digital Products</h1>
        <p>
          Real-time insight into breakout digital products and indie launches.
          Data sourced from Product Hunt and Hacker News Show HN.
        </p>
      </div>
      <div className="timestamp">
        Updated {new Date().toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" })}
      </div>
    </header>
  );
}

export const revalidate = 1800;

export default async function Page() {
  return (
    <main>
      <Hero />
      <Suspense fallback={<p>Loading the latest launches…</p>}>
        <TrendingProductsList />
      </Suspense>
    </main>
  );
}
