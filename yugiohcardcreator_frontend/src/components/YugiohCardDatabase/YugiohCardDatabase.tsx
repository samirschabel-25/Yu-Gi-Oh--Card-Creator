import React, { useDeferredValue, useEffect, useMemo, useState } from "react";
import Header from "../Header/Header";
import "./YugiohCardDatabase.css";
import MonsterCard from "./MonsterCard/MonsterCard";
import joeymusictwo from "../../media/joeymusic2.mp3";

interface ApiResponse {
  data: CardDetails[];
}

interface CardDetails {
  id: number;
  name: string;
  type: string; // z.B. "Effect Monster", "Spell Card", "Trap Card"
  desc: string;
  race?: string; // z.B. "Dragon" oder bei Spells/Traps oft "Continuous", "Quick-Play", etc.
  level?: number; // meistens nur bei Monstern
  card_images: CardImage[];
}

interface CardImage {
  image_url: string;
}

const PAGE_SIZE = 24;

function YugiohCardDatabase() {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  const [allCards, setAllCards] = useState<CardDetails[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [visible, setVisible] = useState(PAGE_SIZE);

  useEffect(() => {
    const ctrl = new AbortController();

    setLoading(true);
    setErrorMsg("");

    fetch("https://db.ygoprodeck.com/api/v7/cardinfo.php", {
      signal: ctrl.signal,
    })
      .then((r) => {
        if (!r.ok) throw new Error("Request failed");
        return r.json() as Promise<ApiResponse>;
      })
      .then((json) => {
        setAllCards(Array.isArray(json.data) ? json.data : []);
        setLoading(false);
      })
      .catch((err) => {
        if (err?.name === "AbortError") return;
        setErrorMsg("Konnte Karten nicht laden.");
        setLoading(false);
      });

    return () => ctrl.abort();
  }, []);

  // Suche über ALLE Karten (Monster + Spell + Trap)
  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    if (!q) return allCards;
    return allCards.filter((c) => c.name?.toLowerCase().includes(q));
  }, [deferredQuery, allCards]);

  // Pagination reset bei neuer Suche
  useEffect(() => {
    setVisible(PAGE_SIZE);
  }, [deferredQuery]);

  const visibleItems = filtered.slice(0, visible);
  const hasMore = visible < filtered.length;

  return (
    <div className="dbPage">
      <Header />

      <audio autoPlay loop>
        <source src={joeymusictwo} type="audio/mpeg" />
      </audio>

      <main className="dbShell">
        <div className="dbToolbar">
          <div className="dbToolbar__left">
            <h2 className="dbTitle">Yu-Gi-Oh Card Database</h2>
            <p className="dbMeta">
              {loading
                ? "Lädt..."
                : `${filtered.length.toLocaleString()} Treffer`}
            </p>
          </div>

          <div className="dbToolbar__right">
            <div className="dbSearch">
              <input
                className="dbSearch__input"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Card..."
                aria-label="Search Card"
              />
              {query.length > 0 && (
                <button
                  type="button"
                  className="dbSearch__clear"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>

        {errorMsg && <div className="dbState dbState--error">{errorMsg}</div>}

        {loading ? (
          <div className="dbState">loading...</div>
        ) : filtered.length === 0 ? (
          <div className="dbState">Keine Treffer.</div>
        ) : (
          <>
            <div className="dbGrid">
              {visibleItems.map((c) => (
                <MonsterCard
                  key={c.id}
                  id={String(c.id)}
                  name={c.name}
                  type={c.type}
                  desc={c.desc}
                  level={String(c.level ?? "")}
                  race={c.race ?? ""}
                  image={c.card_images?.[0]?.image_url}
                />
              ))}
            </div>

            <div className="dbFooter">
              {hasMore ? (
                <button
                  className="dbBtn"
                  type="button"
                  onClick={() => setVisible((v) => v + PAGE_SIZE)}
                >
                  Mehr laden ({Math.min(visible + PAGE_SIZE, filtered.length)}/
                  {filtered.length})
                </button>
              ) : (
                <div className="dbHint">Ende erreicht.</div>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default YugiohCardDatabase;
