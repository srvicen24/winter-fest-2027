#!/usr/bin/env bash
# Exporta los tres formatos, con nombres y con logos: bash carteles/winter-fest/exportar.sh
cd "$(dirname "$0")/../.." || exit 1
python -m http.server 4478 --bind 127.0.0.1 >/dev/null 2>&1 & srv=$!
trap 'playwright-cli -s=cartel2 close >/dev/null; kill $srv' EXIT
sleep 1; D=carteles/winter-fest; U=http://127.0.0.1:4478/$D/cartel.html
playwright-cli -s=cartel2 open "$U" >/dev/null
playwright-cli -s=cartel2 run-code "async page => {
  const r=[];
  const ctx=await page.context().browser().newContext({deviceScaleFactor:2});
  const p=await ctx.newPage();
  for (const [v,q] of [['',''],['logos-','&logos']]) {
    for (const [f,h] of [['post',1350],['historia',1920],['a4',1527]]) {
      await p.setViewportSize({width:1080,height:h});
      await p.goto('$U?f='+f+q,{waitUntil:'networkidle'});
      r.push(v+f+': '+await p.evaluate(()=>window.listo));
      await p.screenshot({path:'$D/winter-fest-'+v+f+'.png'});
    }
    await p.pdf({path:'$D/winter-fest-'+v+'a4.pdf',width:'210mm',height:'297mm',printBackground:true,scale:210/25.4*96/1080,pageRanges:'1'});
  }
  return r;
}"
