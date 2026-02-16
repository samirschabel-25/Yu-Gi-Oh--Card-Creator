import React from "react";
import "./HomePage.css";
import yugimusic from "../../media/yugimusic.mp3";
import { Link } from "react-router-dom";
import yugilogo from "../../media/yugiohlogo.png";
import blueeyes from "../../media/blueeyes.png";
import blueeyessound from "../../media/blueeyessound.mp3";

function HomePage() {
  return (
    <>
      <audio className="bg-audio" autoPlay loop>
        <source src={yugimusic} type="audio/mpeg" />
      </audio>

      <main className="home">
        <header className="home__header">
          <img src={yugilogo} className="home__logo" alt="Yu-Gi-Oh Logo" />
          <h1 className="home__title">Yu-Gi-Oh! Card Creator</h1>
        </header>

        <section className="home__content">
          <nav className="home__nav">
            <Link className="nav-option" to="/introduction">
              Introduction
            </Link>
            <Link className="nav-option" to="/cardlist">
              Yu-Gi-Oh! Card List
            </Link>
            <Link className="nav-option" to="/cardcreator">
              Card Creator
            </Link>
            <Link className="nav-option" to="/cardcreatordatabase">
              Created Cards
            </Link>
            <Link className="nav-option" to="/character">
              Character Index
            </Link>
            <Link className="nav-option" to="/about">
              About
            </Link>
          </nav>

          <div className="home__art" aria-hidden="true">
            <img className="blueeyes-img" src={blueeyes} alt="" />
          </div>
        </section>
      </main>

      <audio className="sfx-audio" autoPlay>
        <source src={blueeyessound} type="audio/mpeg" />
      </audio>
    </>
  );
}

export default HomePage;
