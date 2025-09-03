import React from "react";
import { useParams, Link } from "react-router-dom";
import { NFTS } from "../data/nfts";

export default function Details() {
  const { id } = useParams();
  const nft = NFTS.find((n) => String(n.id) === String(id));

  if (!nft) {
    return (
      <div style={{ padding: 24 }}>
        <h2>Not Found</h2>
        <Link to="/gallery" className="btn">
          Back to Gallery
        </Link>
      </div>
    );
  }

  return (
    <div className="details">
      <div className="details-media">
        <img src={nft.image} alt={nft.name} />
      </div>

      <div className="details-info">
        <Link to="/gallery" className="link-back">
          ← Back to Gallery
        </Link>
        <h2 className="details-title">{nft.name}</h2>
        <p className="muted">By {nft.artist}</p>

        <div className="details-meta">
          <div>
            <span className="muted tiny">PRICE</span>
            <div className="price">{nft.price} ETH</div>
          </div>
          <div>
            <span className="muted tiny">CATEGORY</span>
            <div className="chip">{nft.category}</div>
          </div>
          {nft.badge && (
            <div>
              <span className="muted tiny">STATUS</span>
              <div className="chip chip-green">{nft.badge}</div>
            </div>
          )}
        </div>

        <p className="details-desc">{nft.description}</p>

        {nft.attributes?.length > 0 && (
          <>
            <h4 className="section-title">Attributes</h4>
            <div className="attrs">
              {nft.attributes.map((a, idx) => (
                <div key={idx} className="attr">
                  <span className="muted tiny">{a.trait_type}</span>
                  <div className="attr-value">{a.value}</div>
                </div>
              ))}
            </div>
          </>
        )}

        <button
          className="btn primary"
          onClick={() => alert("This is a demo — no wallet connected.")}
        >
          Buy / Make Offer
        </button>
      </div>
    </div>
  );
}
