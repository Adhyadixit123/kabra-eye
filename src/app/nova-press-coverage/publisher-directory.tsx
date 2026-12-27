"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import articles from "@/data/nova-coverage.json";
import styles from "./coverage.module.css";

export function PublisherDirectory() {
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const matches = articles.filter(({ publisher }) => publisher.toLowerCase().includes(term));

  return (
    <>
      <label className={styles.search}>
        Find a publisher
        <input id="publishers" type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>
      <p role="status">
        {matches.length === 0
          ? "No publishers found. Try a shorter name or clear the search."
          : `${matches.length} ${matches.length === 1 ? "publisher" : "publishers"}`}
      </p>
      <ul className={styles.directory} aria-label="Publishers">
        {matches.map(({ publisher, url }) => (
          <li key={url}>
            <a href={url} rel="sponsored">
              {publisher}
              <ArrowUpRight size={17} aria-hidden />
            </a>
          </li>
        ))}
      </ul>
      <a href="#publishers">Back to publisher search</a>
    </>
  );
}
