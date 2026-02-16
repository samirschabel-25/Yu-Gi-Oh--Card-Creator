import React from "react";
import "./LandingPage.css";
import yugilogo from "../../media/yugiohlogo.png";
import yugi from "../../media/yugi.png";
import kaiba from "../../media/kaiba.png";
import { Link } from "react-router-dom";
import yugiintro from "../../media/yugiintroenglish.mp3";

function LandingPage() {
  return (
    <>
      <audio className="bg-audio" autoPlay loop>
        <source src={yugiintro} type="audio/mpeg" />
      </audio>

      <main className="landing">
        <header className="landing__header">
          <img src={yugilogo} className="landing__logo" alt="Yu-Gi-Oh Logo" />

          <h1 className="landing__title">Yu-Gi-Oh! Card Creator</h1>

          <div className="landing__cta">
            <div className="wrap">
              <div className="old-enterlink">
                <Link className="lnk" to="/home">
                  Enter
                </Link>
              </div>

              <div className="new-enterlink">
                <Link className="lnk" to="/home">
                  Enter
                </Link>
              </div>
            </div>
          </div>
        </header>

        <section className="landing__characters" aria-hidden="true">
          <img src={yugi} className="character character--left" alt="" />
          <img src={kaiba} className="character character--right" alt="" />
        </section>
      </main>
    </>
  );
}

export default LandingPage;
