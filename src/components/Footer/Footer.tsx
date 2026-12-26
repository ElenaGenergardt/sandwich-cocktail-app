import type { JSX } from "react";
import style from "./Footer.module.css";
import { NavLink } from "react-router-dom";

export default function Footer(): JSX.Element {
    return (
        <footer className={style.footer}>
            <div className={style.container}>

                <div className={style.column}>
                    <h3 className={style.heading}>Kontakt</h3>
                    <address className={style.address}>
                        <p>Musterstraße 12, 10115 Berlin</p>
                        <p>
                            Tel:{" "}
                            <a href="tel:+49301234567" className={style.contactLink}>
                                +49 30 123 45 67
                            </a>
                        </p>
                        <p>
                            Email:{" "}
                            <a href="mailto:info@cocktail-bar.de" className={style.contactLink}>
                                info@cocktail-bar.de
                            </a>
                        </p>
                    </address>
                </div>

                <div className={style.column}>
                    <h3 className={style.heading}>Öffnungszeiten</h3>
                    <p className={style.text}>Mo – Fr: 12:00 – 23:00</p>
                    <p className={style.text}>Sa – So: 14:00 – 01:00</p>
                    <div className={style.socials}>
                        <a href="https://instagram.com" target="_blank" rel="noreferrer" className={style.socialLink}>
                            Instagram
                        </a>
                        <a href="https://facebook.com" target="_blank" rel="noreferrer" className={style.socialLink}>
                            Facebook
                        </a>
                    </div>
                </div>
            </div>

            <div className={style.bottomBar}>
                <p className={style.copyright}>
                    © {new Date().getFullYear()} Cocktail & Sandwich Bar. Alle Rechte vorbehalten.
                </p>
                <div className={style.legalLinks}>
                    <NavLink to="/impressum" className={style.legalLink}>
                        Impressum
                    </NavLink>
                    <NavLink to="/datenschutz" className={style.legalLink}>
                        Datenschutz
                    </NavLink>
                </div>
            </div>
        </footer>
    );
}

