// @ts-ignore
import React, { useEffect, useState } from "react";
import Header from "../Header/Header";
import "./CardDatabase.css";
import YugiohCard from "../../model";
import yugimusictwo from "../../media/yugimusic2.mp3";

function CardDatabase() {
  const [cards, setCards] = useState([] /** @type {YugiohCard[]} */);

  const fetchAll = () => {
    fetch(`http://localhost:8080/cards`)
      .then((response) => response.json())
      .then((cardsFromBackend) => setCards(cardsFromBackend));
  };

  useEffect(() => {
    fetchAll();
  }, []); // ✅ wichtig!

  return (
    <main className="db">
      <Header />

      <audio className="bg-audio" autoPlay loop>
        <source src={yugimusictwo} type="audio/mpeg" />
      </audio>

      <section className="db__list">
        {cards.map((card) => (
          <article key={card.id} className="cardRow">
            {/* Preview: Frame + Artwork overlay */}
            <div
              className="cardPreview"
              aria-label={`Card preview ${card.name}`}
            >
              <img className="cardFrame" src={card.cardtype} alt="" />
              <img className="cardArt" src={card.image} alt="" />
            </div>

            {/* Details */}
            <div className="cardDetails">
              <h2 className="cardTitle">{card.name}</h2>

              <dl className="detailsGrid">
                <div className="detail">
                  <dt>Race</dt>
                  <dd>{card.race}</dd>
                </div>

                <div className="detail">
                  <dt>Type</dt>
                  <dd>{card.type}</dd>
                </div>

                <div className="detail">
                  <dt>Level</dt>
                  <dd>{card.normallevel}</dd>
                </div>

                <div className="detail">
                  <dt>Xyz-Level</dt>
                  <dd>{card.xyzlevel}</dd>
                </div>

                <div className="detail detail--attribute">
                  <dt>Attribute</dt>
                  <dd className="attributeValue">
                    <img
                      className="attributeIcon"
                      src={card.attribute}
                      alt=""
                    />
                  </dd>
                </div>

                <div className="detail">
                  <dt>Attack</dt>
                  <dd>{card.attack}</dd>
                </div>

                <div className="detail">
                  <dt>Defence</dt>
                  <dd>{card.defence}</dd>
                </div>

                <div className="detail detail--desc">
                  <dt>Description</dt>
                  <dd className="descText">{card.description}</dd>
                </div>
              </dl>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

export default CardDatabase;
