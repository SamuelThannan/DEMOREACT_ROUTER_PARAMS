import type { Education } from "../types/Types";

const GetEducationById = (id:number) =>{

    //I vanliga fall hämtas detta från ett web api
      const educations: Education[] = [
    {
      id: 1,
      title: ".NET Cloud developer",
      description:
        "Som .NET Cloud Developer kommer du utveckla moderna och skalbara applikationer med Azure och .NET. FÃ¶retag i alla branscher satsar pÃ¥ molnlÃ¶sningar, och efterfrÃ¥gan pÃ¥ utvecklare med dessa kunskaper Ã¤r hÃ¶g. Vill du bygga smarta system och lÃ¥ta din karriÃ¤r ta hÃ¶jd?",
    },
    {
      id: 2,
      title: ".NET uvecklare",
      description:
        "Som .NET-utvecklare arbetar du i en efterfrÃ¥gad roll dÃ¤r du bygger sÃ¤kra, effektiva lÃ¶sningar fÃ¶r bÃ¥de fÃ¶retag och privatpersoner â€“ inom allt frÃ¥n e-handel till kryptering. Vill du skapa mjukvara som Ã¤r snabb, sÃ¤ker och byggd fÃ¶r framtiden? DÃ¥ Ã¤r vÃ¥r utbildning till .NET-utvecklare rÃ¤tt val fÃ¶r dig.",
    },
    {
      id: 3,
      title: "Frontenduvecklare",
      description:
        "Vill du jobba med webbutveckling, design och anvÃ¤ndarupplevelse? Som frontendutvecklare ser du till att webbplatser och appar Ã¤r snabba, snygga och enkla att anvÃ¤nda. FÃ¶retag behÃ¶ver dig fÃ¶r att skapa allt frÃ¥n e-handel till webbappar â€“ en roll med stora jobbmÃ¶jligheter i en vÃ¤xande bransch.",
    },
  ];

  //Har man tre === innebär det att det logiska villkoret även kontrollerar datatypen
  const result:Education[] = educations.filter(education => education.id == id);

  return result;


}

export default GetEducationById;