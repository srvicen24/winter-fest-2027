// Material de dirección, sin caras. Los dos interiores son encuadres independientes.
// Enderezamos el borde cosido de cada paño para que pueda cerrar el centro con
// una traslación. El sesgo de la apertura se aplica luego en el escenario.
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
const out = 'src/assets/lona';
await mkdir(out, { recursive: true });
const src = (movil) => sharp('.shots/codex/scroll/fondo-lona' + (movil ? '-movil' : '') + '.png');
const W = 1000, H = 625;
const tela = await src(false).resize(W,H,{fit:'fill'}).removeAlpha().raw().toBuffer();
for (const m of [true,false]) {
  const suelo = src(m);
  await suelo.webp({quality:96}).toFile(out + (m ? '/vertical' : '/horizontal')+'.webp');
}
for (const izq of [true,false]) {
  // Costura exterior, a intervalos irregulares para conservar los tres ojales.
  const borde = izq ? [[0,248],[91,205],[160,174],[235,148],[290,121],[376,99],[450,82],[560,71],[624,74]]
                    : [[0,252],[80,214],[145,193],[226,170],[305,146],[405,114],[456,100],[525,106],[624,115]];
  const buffer = Buffer.alloc(W * H * 3);
  for (let y=0;y<H;y++) {
    const n = Math.max(1,borde.findIndex(([v])=>v>=y));
    const [a,x0] = borde[n-1], [b,x1] = borde[n];
    const edge = x0+(x1-x0)*(y-a)/(b-a)-2;
    const seam = izq ? [178,105,43] : [193,116,60];
    const v = Math.max(0,Math.min(1,(y-(izq?94:80))/(izq?284:324)));
    const ojal = v<.5 ? seam[0]+2*v*(seam[1]-seam[0]) : seam[1]+(2*v-1)*(seam[2]-seam[1]);
    for (let x=0;x<650;x++) {
      const d=649-x;
      const t=d/105;
      const fold=t*5.2+1.6*Math.sin(t*1.45+y/370)+y/190+0.2*Math.sin(y/61+t);
      const light=0.23+0.38*(1+Math.cos(fold))+0.17*Math.sin(fold*2.15);
      const k=Math.max(0,Math.min(1,(d-73)/40));
      const xx=Math.max(0,Math.round(edge-d*(edge-Math.min(ojal,edge-31))/55));
      const texture=Math.floor(22+95*(1+Math.sin(d/122+y/392))/2);
      const row=Math.floor(12+(y*.27+Math.sin(d/50)*9+300)%160);
      for(let c=0;c<3;c++){
        const main=tela[3*(y*W+(izq?xx:999-xx))+c];
        const cloth=tela[3*(row*W+(izq?texture:999-texture))+c];
        buffer[3*(y*650+(izq?x:649-x))+c]=Math.min(255,main*(1-k)+(cloth*.65+[3,11,23][c])*light*k);
      }
    }
  }
  await sharp(buffer.subarray(0,H*650*3),{raw:{width:650,height:H,channels:3}}).webp({quality:94}).toFile(out+(izq?'/izq':'/der')+'.webp');
}

// Negativo del alfa de los recortes de compone-cartel. Cero luz en las caras,
// en las franjas de los nombres y junto a la marca.
for(const m of [true,false]){
  const width=m?390:1440,height=m?400:450;
  const layers=m?[['javi-boss',110,52,218],['dany-bpm',275,45,218],['di-carlo',94,218,208],['rosee-m',293,223,211]]
    :[['javi-boss',245,119,418],['dany-bpm',499,60,462],['di-carlo',954,55,462],['rosee-m',1176,118,420]];
  const alpha=Buffer.alloc(width*height,255);
  for(const [name,cx,top,w] of layers){
    const mask=await sharp('.shots/codex/cartel/produccion/'+name+'-frio.png').resize(w,w).extractChannel('alpha').raw().toBuffer();
    for(let y=0;y<Math.min(w,height-top,m&&top<200?202-top:w);y++)for(let x=0;x<w;x++){
      const left=x+cx-Math.round(w/2);
      if(left<0||left>=width)continue;
      const i=(y+top)*width+left;
      alpha[i]=Math.min(alpha[i],Math.max(0,255-mask[y*w+x]*5));
    }
  }
  for(let i=0;i<alpha.length;i++){
    const y=Math.floor(i/width);
    alpha[i]*=m?Math.max(0,Math.min(1,(y-46)/30,(166-y)/25),Math.min(1,(y-231)/23,(355-y)/30)):Math.max(0,Math.min(1,(y-58)/73,(383-y)/69));
  }
  await sharp(alpha,{raw:{width,height,channels:1}}).blur(1).greyscale().webp({lossless:true}).toFile(out+(m?'/sombra-m':'/sombra-d')+'.webp'); // sin pérdida: un tercio del PNG
}
