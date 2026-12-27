import { useState, type JSX } from "react";
import style from "./Sandwich.module.css";

export default function Sandwich(): JSX.Element {
  const [sandwich, setSandwich] = useState<string>("");

  function handleAddBread(): void {
    setSandwich((prev) => `${prev} Brot 🍞`);
  }
  function handleAddCheese(): void {
    setSandwich((prev) => `${prev} Käse 🧀`);
  }
  function handleAddSalami(): void {
    setSandwich((prev) => `${prev} Salami 🍗`);
  }
  function handleAddSalat(): void {
    setSandwich((prev) => `${prev} Salat 🥦`);
  }
  function handleClear(): void {
    setSandwich("");
  }
  function handleOrder(): void {
    if (!sandwich) {
      alert("Bitte wähle zuerst Zutaten aus!");
      return;
    }
    alert(`Danke! Deine Bestellung:${sandwich}`);
    setSandwich("");
  }

  return (
    <div className={style.container}>
      <h2>Sandwich</h2>
      <img
        className={style.image}
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVZBPvDEwqTxsjJ7y1EvmDKphFlzrLBb86aPP8WXAfns62iseAZFPwUYw&s"
        alt="Club Sandwich"
      />
      <h3>Sandwich-Konfigurator:</h3>
      <div className={style.btnContainer}>
        <button type="button" className={style.btn} onClick={handleAddBread}>
          Add Brot
        </button>
        <button type="button" className={style.btn} onClick={handleAddCheese}>
          Add Käse
        </button>
        <button type="button" className={style.btn} onClick={handleAddSalami}>
          Add Salami
        </button>
        <button type="button" className={style.btn} onClick={handleAddSalat}>
          Add Salat
        </button>
        <button type="button" className={style.btn} onClick={handleClear}>
          Löschen
        </button>
        <button type="button" className={style.btn} onClick={handleOrder}>
          Bestellen
        </button>
      </div>
      <p>
        <strong>Dein Sandwich:</strong> {sandwich || "Noch nichts ausgewählt"}
      </p>
    </div>
  );
}
