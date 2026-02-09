
import { Link } from "react-router";

const About = () => {

    //Att använda en Link i React-router funkar liknande att ha en "a" tagg i HTML
    //(den kan användas till annat men inte hantera en Route i React)
    return(<div className="view">
        <h1>Det självklara valet för dig som är nyfiken på IT-branschen!</h1>
        <p>På IT-Högskolan får du mer än en utbildning. Du får en framtid inom en
            av världens mest dynamiska och snabbväxande branscher. Vi har ett tydligt mål:
            att förbereda dig för en framgångsrik IT-karriär, med rätt verktyg, rätt mindset och rätt nätverk.
            Våra kvalitetsutbildningar har gett oss högt förtroende i IT-branschen och majoriteten
            av våra studerande har jobb vid avslutade studier. Som yrkeshögskola har du rätt till
            studiemedel via CSN och efter avslutad utbildning erhåller du en Yrkeshögskoleexamen.</p>

        <Link to="/">Detta är en länk till startsidan</Link>

    </div>)


}

export default About;