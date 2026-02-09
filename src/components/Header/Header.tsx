import { NavLink } from "react-router";
import './Header.css';

const Header = () => {


    //Standard är att en tom route pekar på startsidan av applikationen
    //Denna komponent visar navigeringsmenyn och vilken url som skall anges
    //för varje navigeringsalternativ

    //För våra utbildningar lägger vi in en lista i listan som gör att vi får
    //effekten med en dropdownlista när vi klickar på ett alternativ i menyn
    return (<nav className="navbar">
                <ul>
                    <li><NavLink to="/">Start</NavLink></li>
                    <li><NavLink to="/about">Om företaget</NavLink></li>
                    <li><NavLink to="/contact">Kontakt</NavLink></li>
                    <li>
                        <a>Våra utbildningar</a>
                        <ul>
                            <li><NavLink to="/education/1">.NET Cloud developer</NavLink></li>
                            <li><NavLink to="/education/2">.NET uvecklare</NavLink></li>
                            <li><NavLink to="/education/3">Frontenduvecklare</NavLink></li>

                        </ul>
                    </li>


                </ul>
            </nav>);

}

export default Header;