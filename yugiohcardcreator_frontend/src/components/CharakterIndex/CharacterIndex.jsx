import React from "react";
import SetoKaiba from "./characters/SetoKaiba";
import YugiMuto from "./characters/YugiMuto";
import JoeyWheeler from "./characters/JoeyWheeler";
import Atem from "./characters/Atem";
import Dartz from "./characters/Dartz";
import IshizuIshtar from "./characters/IshizuIshtar";
import MaiValentine from "./characters/MaiValentine";
import MaximillianPegasus from "./characters/MaximillianPegasus";
import Odion from "./characters/Odion";
import RexRaptor from "./characters/RexRaptor";
import TeaGardner from "./characters/TeaGardner";
import Tristan from "./characters/Tristan";
import WeevilUnderwood from "./characters/WeevilUnderwood";
import MarikIshtar from "./characters/MarikIshtar";
import MakoTsunami from "./characters/MakoTsunami";
import Bakura from "./characters/Bakura.jsx";
import YamiBakura from "./characters/YamiBakura.jsx";
import YamiMarik from "./characters/YamiMarik.jsx";
import Header from "../Header/Header";
import joeymusic from "../../media/joeymusic.mp3";
import "./CharacterIndex.css"; // <- falls du es trennen willst

function CharacterIndex() {
  return (
    <>
      <audio className="bg-audio" autoPlay loop>
        <source src={joeymusic} type="audio/mpeg" />
      </audio>

      <main className="charactersPage">
        <Header />

        <section className="charactersGrid">
          <YugiMuto />
          <Atem />
          <SetoKaiba />

          <JoeyWheeler />
          <TeaGardner />
          <Tristan />

          <MaximillianPegasus />
          <MaiValentine />
          <WeevilUnderwood />

          <RexRaptor />
          <MarikIshtar />
          <IshizuIshtar />

          <Odion />
          <MakoTsunami />
          <Dartz />

          <Bakura />
          <YamiBakura />
          <YamiMarik />
        </section>
      </main>
    </>
  );
}

export default CharacterIndex;
