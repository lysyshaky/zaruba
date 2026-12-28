import{t}from"./index-CnNr75TY.js";function e(e,n){let r=+(new URLSearchParams(location.search).get(`bench`)||60),i=n([`hart`,`lastivka`,`mavka`,`stozhar`,`botsman`,`upyr`].map((e,n)=>({hero:e,team:n%2,name:t.find(t=>t.id===e).name,bot:2})),0,`bench`),a=0,o=0,s=performance.now(),c=document.createElement(`pre`);c.id=`bench`,document.body.append(c);let l=setInterval(()=>{let t=(performance.now()-s)/1e3;if(e.focus={x:0,z:1},t>3&&!i.record&&(i.frames=[],i.js=[],i.record=!0),i.record&&(a=Math.max(a,e.r.info.render.calls),o=Math.max(o,e.r.info.render.triangles)),t<r+3){c.textContent=`Вимірюємо: ${Math.ceil(r+3-t)} с`;return}clearInterval(l);let n=[...i.frames].sort((t,e)=>t-e),u=n.reduce((t,e)=>t+e,0)/n.length,d=[...i.js].sort((t,e)=>t-e),f=n.slice(Math.floor(n.length*.99)),p=performance.memory?.usedJSHeapSize??0,m={fps:+(1e3/u).toFixed(1),low1:+(1e3/(f.reduce((t,e)=>t+e,0)/f.length)).toFixed(1),worst:+n.at(-1).toFixed(1),js:+(d.reduce((t,e)=>t+e,0)/d.length).toFixed(2),js99:+d[Math.floor(d.length*.99)].toFixed(2),sim:+i.simMs.toFixed(2),calls:a,tris:o,mb:Math.round(p/1e6)};Object.assign(window,{benchResult:m}),c.textContent=`Кадрів за секунду: ${m.fps}
Найгірший 1%: ${m.low1}
Найдовший кадр: ${m.worst} мс
JS на кадр: ${m.js} мс (99%: ${m.js99})
Крок симуляції: ${m.sim} мс
Виклики малювання: ${m.calls}
Трикутники: ${m.tris}
Пам'ять JS: ${m.mb} МБ`},100)}export{e as runBench};