import { useState, type JSX } from "react";
import style from "./Sandwich.module.css";


export default function Sandwich(): JSX.Element {
  const [sandwich, setSandwich] = useState<string>("");
 

  function handleAddBread(): void {
    setSandwich(`${sandwich} Bread🍞`);
  }
  function handleAddCheese(): void {
    setSandwich(`${sandwich} Cheese🧀`);
  }
  function handleAddSalami(): void {
    setSandwich(`${sandwich} Salami🍗`);
  }
  function handleAddSalat(): void {
    setSandwich(`${sandwich} Salat🥦`);
  }
  function handleClear(): void {
    setSandwich("");
  }

  return (
    <div>
      <h2>Sandwich</h2>
      <img
        className={style.image}
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVZBPvDEwqTxsjJ7y1EvmDKphFlzrLBb86aPP8WXAfns62iseAZFPwUYw&s"
        alt="Club Sandwich"
      />
      <h3>Sandwich-Konfigurator:</h3>
      <div className={style.btnContainer}>
        <button type="button" className={style.btn} onClick={handleAddBread}>
          Add Bread
        </button>
        <button type="button" className={style.btn} onClick={handleAddCheese}>
          Add Cheese
        </button>
        <button type="button" className={style.btn} onClick={handleAddSalami}>
          Add Salami
        </button>
        <button type="button" className={style.btn} onClick={handleAddSalat}>
          Add Salat
        </button>
        <button type="button" className={style.btn} onClick={handleClear}>
          Bestellen
        </button>
      </div>
      <p>
              <strong>Dein Sandwich:</strong> {sandwich || "Noch nichts ausgewählt"}
      </p>

    </div>
  );
}