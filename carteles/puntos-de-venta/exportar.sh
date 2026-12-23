#!/usr/bin/env bash
# Exporta los tres formatos, con nombres y con logos: bash carteles/puntos-de-venta/exportar.sh
cd "$(dirname "$0")/../.." || exit 1
python -m http.server 4477 --bind 127.0.0.1 >/dev/null 2>&1 & srv=$!
trap 'playwright-cli -s=cartel close >/dev/null; kill $srv' EXIT
sleep 1; D=carteles/puntos-de-venta; U=http://127.0.0.1:4477/$D/cartel.html
playwright-cli -s=cartel open "$U" >/dev/null
playwright-cli -s=cartel run-code "async page => {
  const r=[];
  const ctx=await page.context().browser().newContext({deviceScaleFactor:2});
  const p=await ctx.newPage();
  for (const [v,q] of [['',''],['logos-','&logos']]) {
    for (const [f,h] of [['post',1350],['historia',1920],['a4',1527]]) {
      await p.setViewportSize({width:1080,height:h});
      await p.goto('$U?f='+f+q,{waitUntil:'networkidle'});
      r.push(v+f+': '+await p.evaluate(()=>window.listo));
      await p.screenshot({path:'$D/puntos-de-venta-'+v+f+'.png'});
    }
    await p.pdf({path:'$D/puntos-de-venta-'+v+'a4.pdf',width:'210mm',height:'297mm',printBackground:true,scale:210/25.4*96/1080,pageRanges:'1'});
  }
  return r;
}"
