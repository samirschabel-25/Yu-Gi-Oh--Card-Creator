import React, { useEffect, useId, useState } from "react";
import "./MonsterCard.css";

interface MonsterCardProps {
  id: string;
  name: string;
  type: string;
  desc: string;
  level: string;
  race: string;
  image: string;
}

function MonsterCard(props: MonsterCardProps) {
  const [open, setOpen] = useState(false);
  const titleId = useId();

  const close = () => setOpen(false);
  const openModal = () => setOpen(true);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };

    document.addEventListener("keydown", onKeyDown);
    // Scroll im Hintergrund sperren
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      {/* Card */}
      <button type="button" className="mcCard" onClick={openModal}>
        <div className="mcThumb">
          <img src={props.image} alt={props.name} loading="lazy" />
        </div>
        <div className="mcBody">
          <div className="mcName" title={props.name}>
            {props.name}
          </div>

          <div className="mcMeta">
            <span>{props.race || "—"}</span>
            <span className="dot">•</span>
            <span>{props.type || "—"}</span>
            {props.level ? (
              <>
                <span className="dot">•</span>
                <span>Lv {props.level}</span>
              </>
            ) : null}
          </div>
        </div>
      </button>

      {/* Modal */}
      {open && (
        <div
          className="mcModal"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
        >
          <div className="mcOverlay" onClick={close} />

          <div className="mcPanel">
            <div className="mcPanelHeader">
              <div>
                <h3 id={titleId} className="mcPanelTitle">
                  {props.name}
                </h3>
                <div className="mcPanelMeta">
                  <span>{props.race || "—"}</span>
                  <span className="dot">•</span>
                  <span>{props.type || "—"}</span>
                  {props.level ? (
                    <>
                      <span className="dot">•</span>
                      <span>Lv {props.level}</span>
                    </>
                  ) : null}
                </div>
              </div>

              <button
                type="button"
                className="mcClose"
                onClick={close}
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <div className="mcPanelContent">
              <div className="mcPanelLeft">
                <img className="mcBigImg" src={props.image} alt={props.name} />
              </div>

              <div className="mcPanelRight">
                <div className="mcSectionTitle">Description</div>
                <p className="mcDesc">{props.desc}</p>
              </div>
            </div>

            <div className="mcPanelFooter">
              <button type="button" className="mcBtn" onClick={close}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default MonsterCard;
