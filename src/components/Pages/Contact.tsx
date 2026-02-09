//Detta är en hook i React router som används för att koppla navigering till ett HTML element.
//Det vanligaste är att koppla det till en knapp eller en bild men även en rubrik tex en h1 tagg
//brukar användas ibland
import { useNavigate } from "react-router";

const Contact = () => {

    //Precis som med useRef måste man skapa en pekare som används för en route med useNavigate
    const navigate = useNavigate();

    //useNavigate kan användas med valfritt HTML element. Om ett onClick event läggs på kan sedan
    //en route anges
    return(<div className="view">
            <h1 onClick={() => navigate("/")}>Kontakta oss</h1>
            <p>IT-Högskolan Göteborgs lokaler är centralt belägna, med Varbergsgatan som närmsta hållplats.

                Vill du prata med oss?
                Du når oss på 031-790 42 55 under vår telefontid:
                Måndag, onsdag och fredag: kl. 9:00–12:00

                Besöksadress:
                Anders Personsgatan 14
                416 64 Göteborg</p>

                <button onClick={() => navigate("/")}>Till startsidan</button>


    </div>)


}

export default Contact;