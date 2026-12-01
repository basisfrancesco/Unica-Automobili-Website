import { EditorialHero, EditorialIntro, EditorialScene, EditorialCTA, vPhoto } from "../components/Editorial";

const steps = [
  {label:"Conversazione",title:"Prima di tutto, ci conosciamo.",text:"Parli direttamente con noi. Vogliamo capire come guidi, cosa ami e ciò che nessuna automobile di serie riesce a darti.",image:"front-logo",alt:"Lo scudo Unica"},
  {label:"Co-creazione",title:"Ogni scelta è davvero tua.",text:"Colori, materiali, dettagli, assetto e carattere vengono definiti insieme. La personalizzazione non è una lista di optional, ma parte del progetto.",image:"front-light",alt:"Dettaglio del frontale Venere"},
  {label:"Accesso diretto",title:"La costruzione non avviene lontano.",text:"Puoi seguire l’avanzamento, parlare con chi lavora sulla vettura e venire in atelier. Le nostre porte restano aperte.",image:"side-vent",alt:"Dettaglio dello scarico laterale Venere"},
  {label:"Consegna",title:"Il primo viaggio inizia molto prima.",text:"Quando l’automobile è pronta, conosci già ogni scelta e ogni passaggio che l’ha resa tua. La consegna non conclude il rapporto: lo porta sulla strada.",image:"rear-three-quarter",alt:"Venere vista da dietro"},
];

export default function AtelierPage() {
  return <main className="ed-page">
    <EditorialHero image={vPhoto("side-vent")} alt="Dettaglio di carrozzeria e scarico laterale Venere" label="Unica / L’atelier" title={<>Dall’idea<br/><em>alla materia.</em></>} description="Un solo progetto, tutte le competenze necessarie per costruire un’automobile coerente." chapter="01 / L’esperienza" next="#metodo"/>
    <EditorialIntro id="metodo" label="01 / Il nostro metodo" title={<>La tua automobile.<br/>Con noi, <em>dall’inizio alla fine.</em></>}><p>La personalizzazione è un dialogo continuo, dal primo incontro alla consegna.</p></EditorialIntro>
    <section className="ed-process"><div className="ed-dark-intro" data-reveal><p className="ed-label">02 / Il percorso</p><h2>Quattro momenti.<br/><em>Un progetto condiviso.</em></h2></div>
      {steps.map((step,i)=><article className="ed-process-step" key={step.label}><div className="ed-process-media"><img src={vPhoto(step.image)} alt={step.alt} loading="lazy"/></div><div className="ed-process-copy" data-reveal><p className="ed-label">0{i+1} / {step.label}</p><h3>{step.title}</h3><p>{step.text}</p></div></article>)}
    </section>
    <EditorialScene image={vPhoto("rear-logo")} alt="Firma Venere sulla carrozzeria" label="03 / Design · Engineering · Coachbuilding" title={<>Non esistono due<br/><em>Unica uguali.</em></>}/>
    <div id="contatti"><EditorialCTA label="04 / Il tuo progetto" title={<>Raccontaci<br/><em>la tua idea.</em></>} description="Il primo passo è una conversazione." href="mailto:unica.automobili@gmail.com" action="Scrivi all’atelier"/></div>
  </main>;
}
