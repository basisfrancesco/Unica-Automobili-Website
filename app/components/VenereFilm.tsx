export type FilmImage={src:string;alt:string;srcSet?:string};
export type FilmScene={label:string;title:string;text:string;images:FilmImage[];anchor?:string};

function Photograph({image,sizes}:{image:FilmImage;sizes:string}){
  return <div className="vc-scroll-photo"><img src={image.src} srcSet={image.srcSet} sizes={sizes} alt={image.alt} loading="lazy" decoding="async"/></div>;
}

/** All scenes participate in the ordinary document flow, without scroll interception. */
export default function VenereFilm({scenes}:{scenes:FilmScene[]}){
  return <div className="vc-scroll-story">
    {scenes.map((scene,index)=>{
      const layout=index===0?"profile":scene.images.length===1?"panorama":index%2===1?"diptych":"detail";
      return <figure className={`vc-scroll-scene vc-scroll-${layout}`} key={scene.label} id={scene.anchor}>
        <div className="vc-scroll-images">
          {scene.images.map((image,i)=><Photograph key={image.src} image={image} sizes={scene.images.length===1?"(max-width: 819px) 100vw, 86vw":layout==="detail"&&i===0?"(max-width: 819px) 50vw, 53vw":"(max-width: 819px) 50vw, 38vw"}/>)}
        </div>
        <figcaption className="vc-scroll-caption">
          <p className="vc-label">{scene.label}</p>
          <div className="vc-scroll-copy"><h3>{scene.title}</h3><p>{scene.text}</p></div>
        </figcaption>
      </figure>;
    })}
  </div>;
}
