import React, { useMemo, useState } from "react";
import Controls from "../components/Controls";
import NFTCard from "../components/NFTCard";
import { NFTS } from "../data/nfts";

export default function Gallery() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState("featured");

  const filtered = useMemo(() => {
    let items = [...NFTS];

    // search
    const q = query.trim().toLowerCase();
    if (q) {
      items = items.filter(
        (i) =>
          i.name.toLowerCase().includes(q) || i.artist.toLowerCase().includes(q)
      );
    }

    // category
    if (category !== "all") {
      items = items.filter((i) => i.category === category);
    }

    // price range
    const min = minPrice !== "" ? parseFloat(minPrice) : null;
    const max = maxPrice !== "" ? parseFloat(maxPrice) : null;
    if (min !== null) items = items.filter((i) => i.price >= min);
    if (max !== null) items = items.filter((i) => i.price <= max);

    // sorting
    switch (sortBy) {
      case "price-asc":
        items.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        items.sort((a, b) => b.price - a.price);
        break;
      case "name-asc":
        items.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "name-desc":
        items.sort((a, b) => b.name.localeCompare(a.name));
        break;
      default:
        // featured: keep original order or by badge first
        items.sort((a, b) => (b.badge ? 1 : 0) - (a.badge ? 1 : 0));
        break;
    }

    return items;
  }, [query, category, minPrice, maxPrice, sortBy]);

  return (
    <>
      <h1 className="page-title">Explore NFTs</h1>
      <Controls
        query={query}
        setQuery={setQuery}
        category={category}
        setCategory={setCategory}
        minPrice={minPrice}
        setMinPrice={setMinPrice}
        maxPrice={maxPrice}
        setMaxPrice={setMaxPrice}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />

      {filtered.length === 0 ? (
        <p className="muted" style={{ padding: "24px 0" }}>
          No NFTs match your filters.
        </p>
      ) : (
        <section className="grid">
          {filtered.map((nft) => (
            <NFTCard key={nft.id} nft={nft} />
          ))}
        </section>
      )}
    </>
  );
}
