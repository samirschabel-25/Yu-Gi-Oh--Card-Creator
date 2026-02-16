import React, { useMemo, useState } from "react";
import Header from "../Header/Header";
import "./YugiohCardCreator.css";
import { createArraysWithIds } from "../../utils/array";

import kaibamusic from "../../media/kaibamusic.mp3";
import normalcard from "../../media/normal.png";
import effectcard from "../../media/effect.png";
import fusioncard from "../../media/fusion.png";
import ritualcard from "../../media/ritual.png";
import synchrocard from "../../media/synchro.png";
import xyzcard from "../../media/xyz.png";
import levelstarNormal from "../../media/levelstar_normal.png";
import levelstarXyz from "../../media/levelstar_xyz.png";

import dark from "../../media/dark.png";
import light from "../../media/light.png";
import divine from "../../media/divine.png";
import fire from "../../media/fire.png";
import earth from "../../media/earth.png";
import wind from "../../media/wind.png";
import water from "../../media/water.png";

const attributes = [dark, light, divine, earth, fire, wind, water];
const cardtypes = [
  normalcard,
  effectcard,
  fusioncard,
  ritualcard,
  synchrocard,
  xyzcard,
];

function YugiohCardCreator() {
  const levelOptions = useMemo(
    () => Array.from({ length: 13 }, (_, i) => i),
    [],
  );

  const [normalStars, setNormalStars] = useState<{ id: string }[]>([]);
  const [xyzStars, setXyzStars] = useState<{ id: string }[]>([]);
  const [race, setRace] = useState("");
  const [attribute, setAttribute] = useState<string | undefined>();
  const [type, setType] = useState("");
  const [card, setCard] = useState<string | undefined>();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [attack, setAttack] = useState("");
  const [defence, setDefence] = useState("");
  const [img, setImg] = useState({} as File);
  const [url, setUrl] = useState("");

  const isXyz = card === xyzcard;

  const addCard = () => {
    fetch(`http://localhost:8080/cards`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        attribute,
        xyzlevel: xyzStars.length,
        normallevel: normalStars.length,
        cardtype: card,
        type,
        race,
        description,
        attack,
        defence,
        image: url,
      }),
    })
      .then((response) => response.json())
      .then(() => {
        setName("");
        setAttribute(undefined);
        setNormalStars([]);
        setXyzStars([]);
        setType("");
        setRace("");
        setAttack("");
        setDefence("");
        setImg({} as File);
        setCard(undefined);
        setDescription("");
        setUrl("");
      });
  };

  const changeAttribute = (src: string) => setAttribute(src);
  const changeType = (types: string) => setType(types);
  const changeRace = (races: string) => setRace(races);

  const changeCard = (cardSrc: string) => {
    setCard(cardSrc);

    // Sterne sauber trennen je nach Kartentyp
    if (cardSrc === xyzcard) {
      setNormalStars([]);
    } else {
      setXyzStars([]);
    }
  };

  const changeLevel = (stars: number) => {
    if (card !== xyzcard) setNormalStars(createArraysWithIds(stars));
  };

  const changeXyzLevel = (xyzlevel: number) => {
    if (card === xyzcard) setXyzStars(createArraysWithIds(xyzlevel));
  };

  const performFileUpload = () => {
    if (!img || !img.size) return;

    const formData = new FormData();
    formData.append("file", img);
    formData.append("upload_preset", "yugiohcardcreator");

    fetch("https://api.cloudinary.com/v1_1/schabelprojects/image/upload", {
      method: "POST",
      body: formData,
    })
      .then((response) => response.json())
      .then((data) => setUrl(data.secure_url));
  };

  const starsToRender = isXyz ? xyzStars : normalStars;
  const starImgSrc = isXyz ? levelstarXyz : levelstarNormal;

  return (
    <div className="ygoPage">
      <Header />

      <main className="ygoLayout">
        {/* LEFT: Preview */}
        <section className="previewPanel">
          <div className={`cardPreview ${isXyz ? "isXyz" : ""}`}>
            <img
              className="cardFrame"
              src={card || normalcard}
              alt="Card frame"
            />

            {url && <img className="artImage" src={url} alt="Artwork" />}

            {/* Kartenname (oben) */}
            <div className="cardName">{name || " "}</div>

            {/* Eigenschaft / Attribut (oben rechts) */}
            {attribute && (
              <img className="cardAttribute" src={attribute} alt="Attribute" />
            )}

            {/* Stufe / Sterne */}
            <div className={`stars ${isXyz ? "starsXyz" : "starsNormal"}`}>
              {starsToRender.map((s) => (
                <img key={s.id} src={starImgSrc} alt="" />
              ))}
            </div>

            {/* Typ / Rasse (unter Bild) */}
            <div className="cardTypeLine">
              {race || type ? `${race}${race && type ? "/" : ""}${type}` : " "}
            </div>

            {/* Kartentext */}
            <div className="cardDesc">{description || " "}</div>

            {/* ATK / DEF */}
            <div className="cardAtk">{attack || " "}</div>
            <div className="cardDef">{defence || " "}</div>
          </div>
        </section>

        {/* RIGHT: Editor */}
        <section className="editorPanel">
          <div className="editorHeader">
            <h2 className="editorTitle">{name || "Yu-Gi-Oh Card Creator"}</h2>
          </div>

          <form
            className="editorForm"
            onSubmit={(e) => {
              e.preventDefault();
              addCard();
            }}
          >
            <div className="formRow">
              <label className="lbl">Name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="txt"
                type="text"
                placeholder="Blue-Eyes White Dragon"
              />
            </div>

            <div className="formRow formRow2">
              <div>
                <label className="lbl">Level</label>
                <select
                  className="sel"
                  value={normalStars.length}
                  onChange={(e) => changeLevel(parseInt(e.target.value))}
                  disabled={isXyz}
                >
                  {levelOptions.map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="lbl">Xyz-Level</label>
                <select
                  className="sel"
                  value={xyzStars.length}
                  onChange={(e) => changeXyzLevel(parseInt(e.target.value))}
                  disabled={!isXyz}
                >
                  {levelOptions.map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="formRow">
              <label className="lbl">Attribute</label>
              <div className="iconGrid">
                {attributes.map((a) => (
                  <button
                    type="button"
                    key={a}
                    className={`iconBtn ${attribute === a ? "selected" : ""}`}
                    onClick={() => changeAttribute(a)}
                    aria-label="Set attribute"
                  >
                    <img src={a} alt="" />
                  </button>
                ))}
              </div>
            </div>

            <div className="formRow formRow2">
              <div>
                <label className="lbl">Type</label>
                <select
                  className="sel"
                  value={type}
                  onChange={(e) => changeType(e.target.value)}
                >
                  <option value=""></option>
                  <option value="Effect">Effect</option>
                  <option value="Fusion">Fusion</option>
                  <option value="Normal">Normal</option>
                  <option value="Ritual">Ritual</option>
                  <option value="Synchro">Synchro</option>
                  <option value="Xyz">Xyz</option>
                </select>
              </div>

              <div>
                <label className="lbl">Race</label>
                <select
                  className="sel"
                  value={race}
                  onChange={(e) => changeRace(e.target.value)}
                >
                  <option value=""></option>
                  <option value="Aqua">Aqua</option>
                  <option value="Beast">Beast</option>
                  <option value="Beast-Warrior">Beast-Warrior</option>
                  <option value="Dinosaur">Dinosaur</option>
                  <option value="Divine-Beast">Divine-Beast</option>
                  <option value="Dragon">Dragon</option>
                  <option value="Fairy">Fairy</option>
                  <option value="Fiend">Fiend</option>
                  <option value="Fish">Fish</option>
                  <option value="Insect">Insect</option>
                  <option value="Machine">Machine</option>
                  <option value="Plant">Plant</option>
                  <option value="Psychic">Psychic</option>
                  <option value="Pyro">Pyro</option>
                  <option value="Reptile">Reptile</option>
                  <option value="Rock">Rock</option>
                  <option value="Sea Serpent">Sea Serpent</option>
                  <option value="Spellcaster">Spellcaster</option>
                  <option value="Thunder">Thunder</option>
                  <option value="Winged Beast">Winged Beast</option>
                  <option value="Wyrm">Wyrm</option>
                  <option value="Zombie">Zombie</option>
                </select>
              </div>
            </div>

            <div className="formRow">
              <label className="lbl">CardType / Frame</label>
              <div className="iconGrid iconGridWide">
                {cardtypes.map((ct) => (
                  <button
                    type="button"
                    key={ct}
                    className={`iconBtn ${card === ct ? "selected" : ""}`}
                    onClick={() => changeCard(ct)}
                    aria-label="Set card frame"
                  >
                    <img src={ct} alt="" />
                  </button>
                ))}
              </div>
            </div>

            <div className="formRow formRow2">
              <div>
                <label className="lbl">ATK</label>
                <input
                  className="txt"
                  value={attack}
                  onChange={(e) => setAttack(e.target.value)}
                />
              </div>
              <div>
                <label className="lbl">DEF</label>
                <input
                  className="txt"
                  value={defence}
                  onChange={(e) => setDefence(e.target.value)}
                />
              </div>
            </div>

            <div className="formRow">
              <label className="lbl">Description</label>
              <textarea
                className="ta"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Description..."
              />
            </div>

            <div className="formRow">
              <label className="lbl">Image</label>
              <div className="uploadRow">
                <input
                  className="file"
                  type="file"
                  onChange={(ev) => {
                    if (ev.target.files?.[0]) setImg(ev.target.files[0]);
                  }}
                />
                <button
                  type="button"
                  className="btnPrimary"
                  disabled={!img?.size}
                  onClick={performFileUpload}
                >
                  Upload Image
                </button>
              </div>

              {url && <div className="hint">✅ Upload ok</div>}
            </div>

            <button type="submit" className="btnSave">
              Save this Card
            </button>
          </form>
        </section>
      </main>

      <audio autoPlay loop>
        <source src={kaibamusic} type="audio/mpeg" />
      </audio>
    </div>
  );
}

export default YugiohCardCreator;
