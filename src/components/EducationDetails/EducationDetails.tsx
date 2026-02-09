import { useParams } from "react-router";
import GetEducationById from "../../services/EducationService";
import type { Education } from "../../types/Types";

//Här skickar vi inte in props men däremot tar vi ut en parameter från url:en, en så kallad
//route parameter
const EducationDetails = () => {

    const{id} = useParams();

    //Här gör vi en typkonvertering eftersom id kommer in som en sträng och måste skickas in som en number
    //till GetEducationById
    const education:Education[] = GetEducationById(Number(id));

    return(<div className="view">
            <h1>{education[0].title}</h1>
            <p>{education[0].description}</p>


    </div>)
}

export default EducationDetails;

