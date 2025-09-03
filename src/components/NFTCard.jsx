import React from "react";
import { Link } from "react-router-dom";

export default function NFTCard({ nft }) {
  return (
    <Link to={`/nft/${nft.id}`} className="card">
      <div className="card-media">
        <img src={nft.image} alt={nft.name} loading="lazy" />
        {nft.badge && <span className="badge">{nft.badge}</span>}
      </div>
      <div className="card-body">
        <h3 className="card-title">{nft.name}</h3>
        <p className="muted">By {nft.artist}</p>
        <div className="row-between">
          <span className="price">{nft.price} ETH</span>
          <span className="muted tiny">
            #{nft.id.padStart ? nft.id.padStart(3, "0") : nft.id}
          </span>
        </div>
      </div>
    </Link>
  );
}
