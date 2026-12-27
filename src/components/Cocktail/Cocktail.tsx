import { useEffect, useState } from "react";
import style from "./Cocktail.module.css";
import type { JSX } from "react";

export default function Cocktail(): JSX.Element {
  const [name, setName] = useState<string>("");
  const [image, setImage] = useState<string>("");

  async function loadCocktail(): Promise<void> {
    const res = await fetch(
      "https://www.thecocktaildb.com/api/json/v1/1/random.php",
    );
    const obj = await res.json();
    const { drinks } = obj;
    const { strDrink, strDrinkThumb } = drinks[0];
    setName(strDrink);
    setImage(strDrinkThumb);
  }
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadCocktail();
  }, []);

  // pending - ожидание
  // fullfilled - выполненный - вы получили значение
  // rejected - отвергнуть - отклонен - ошибка без значения
  // раскрывает Promise от fetch

  // раскрывает Promise от асинхронного метода json()

  // поэтапно выводите в консоль

  return (
    <div className={style.container}>
      <h2>Cocktail: {name}</h2>
      <img className={style.image} src={image} alt={name} />
      <div className={style.btnContainer}>
        <button
          className={style.btn}
          type="button"
          onClick={() => loadCocktail()}
        >
          Next image
        </button>
      </div>
    </div>
  );
}
