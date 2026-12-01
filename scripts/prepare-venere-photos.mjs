import { mkdir, rm, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
const root=process.cwd();
const source=path.join(root,"public","images","V3","4k photo");
const destination=path.join(root,"public","images","V3","editorial");
if(process.argv.includes("--clean-export")){
  await rm(path.join(root,"out","images","V3","4k photo"),{recursive:true,force:true});
}else{
  const files=[
    ["Ant 1.png","coast"],["Ant 2.png","coast-front"],["Post 3.png","coast-rear"],
    ["Cerchio 2.png","coast-wheel"],["Ant 5.png","atelier-light"],["Cerchio 3.png","atelier-wheel"],
    ["Scarico 2.png","atelier-exhaust"],["Posteriore 2.png","atelier-rear"],["Post 5.png","atelier-finale"],
  ];
  await mkdir(destination,{recursive:true});
  for(const [name,slug] of files){
    const original=path.join(source,name);
    const input=await stat(original);
    for(const width of [640,1280,2560]){
      const target=path.join(destination,`${slug}-${width}.webp`);
      const cached=await stat(target).catch(()=>null);
      if(cached&&cached.mtimeMs>=input.mtimeMs&&cached.size>0)continue;
      const output=await sharp(original).rotate().resize({width}).webp({quality:width===2560?86:82,effort:4}).toFile(target);
      console.log(`[Venere] ${slug} ${output.width}×${output.height} · ${Math.round(output.size/1024)} KiB`);
    }
  }
}
