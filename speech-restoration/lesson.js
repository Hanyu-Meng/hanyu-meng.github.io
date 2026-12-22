(() => {
  "use strict";
  const get = id => document.getElementById(id);
  const buttons = [...get('ks').querySelectorAll('button')];
  const E = Math.exp, exact = t => 1 - 0.8 * E(-t);
  const svg = (name, props, text) => {
    const el = document.createElementNS('http://www.w3.org/2000/svg', name);
    for (const [key, value] of Object.entries(props)) el.setAttribute(key, value);
    if (text !== undefined) el.textContent = text;
    return el;
  };
  const path = (d, cls) => svg('path', {d, class:cls, fill:'none'});
  const label = (x,y,s,anchor='middle',cls='') => svg('text', {x,y,'text-anchor':anchor,class:cls},s);
  const seq = n => Array.from({length:n},(_,i)=>i);
  const drawFlow = k => {
    const g = get('plot-lines'), x = t => 54 + t*460, y = z => 257 - z*214;
    g.replaceChildren();
    for (const v of [0,.25,.5,.75,1]) {
      g.append(path('M54 '+y(v)+'h460 M'+x(v)+' 43V257','grid'),
        label(42,y(v)+6,String(v),'end'),label(x(v),284,String(v)));
    }
    g.append(label(54,22,'状态 z','start'),label(513,22,'生成进度 u','end'));
    // A local tangent in (u, z) units becomes a line in SVG pixel coordinates.
    for (const j of seq(9)) for (const i of seq(17)) {
      const v = 1-j/8, cx = x(i/16), cy = y(j/8), dy = 214/460*v*7.5;
      g.append(path('M'+(cx-7.5)+' '+(cy+dy)+'l15 '+(-2*dy),'tangent'));
    }
    const smooth = seq(101).map(i => x(i/100)+','+y(exact(i/100))).join(' ');
    const states = [.2];
    for (let i=0; i<k; i++) states.push(states[i]+(1-states[i])/k);
    const points = states.map((v,i)=>x(i/k)+','+y(v)).join(' ');
    g.append(svg('polyline',{points:smooth,class:'solution',fill:'none'}),
      svg('circle',{cx:x(1),cy:y(exact(1)),r:4,class:'truth'}),
      svg('polyline',{points,class:'trace',fill:'none','pathLength':1}));
    states.forEach((v,i)=>g.append(svg('circle',{cx:x(i/k),cy:y(v),r:i===k?6:4.4,class:'point'})));
    const final = states[k], err = Math.abs(final-exact(1));
    get('end').textContent = final.toFixed(4);
    get('plot-desc').textContent = '从 0.2 出发，'+k+' 步欧拉近似得到 '+final.toFixed(4)+'，连续解约为 0.7057。';
    get('flow-readout').textContent = k+' 步，每步走 '+(1/k)+'。终点误差为 '+err.toFixed(4)+'。';
  };
  const drawTime = () => {
    const k = Number(get('steps').value), r = Number(get('future').value), c = Number(get('count').value);
    const ready = 20+(c-1)*10, wait = ready+r*10, work = 1+1.5*c*k;
    const total = wait+work, hop = 10*c, factor = work/hop;
    get('ahead').textContent = r+' 帧';
    get('group-size').textContent = c+' 帧';
    const g = get('time-lines');
    g.replaceChildren();
    const max = total<=100 ? 100 : 200;
    const X = ms => 24+ms*(524/max);
    const band = (from,to,cls) => svg('rect',{x:X(from),width:X(to)-X(from),y:41,height:91,class:cls});
    g.append(band(0,ready,'base'),band(ready,wait,'future'),band(wait,total,'work'));
    for (let i=0; i<=5; i++) {
      const t=i*max/5;
      g.append(path('M'+X(t)+' 41V140','grid'),label(X(t),162,String(t)));
    }
    // Synthetic illustration, never uses a microphone or recorded waveform.
    let wave = '';
    for (let i=0;i<260;i++) {
      const t = max*i/260, cx = X(t);
      const env = 5+25*E(-(((t-16)/10)**2))+28*E(-(((t-57)/20)**2))+15*E(-(((t-120)/30)**2));
      const a = env*(.27+.33*Math.sin(i*7.11)**2+.4*Math.cos(i*3.37)**2);
      wave += 'M'+cx.toFixed(1)+' '+(86-a).toFixed(1)+'v'+(2*a).toFixed(1);
    }
    g.append(path(wave,'waveform'),path('M'+X(ready)+' 41V132','split'),
      path('M'+X(wait)+' 41V132','split'),path('M'+X(total)+' 29V136','finish'),
      label(X(total),21,'交付 '+total+' ms',total>max*.84?'end':total<max*.15?'start':'middle','delivery'),
      label(548,188,'语音时间 / ms','end'));
    const desc = '收帧 '+ready+' + 前瞻 '+(10*r)+' + 计算 '+work+' = '+total+' ms';
    get('time-desc').textContent=desc;
    get('timing-text').textContent=desc;
    get('sustain').textContent='每 '+hop+' ms 到一块，RTF = '+Number(factor.toFixed(4))+'。'+
      (work<hop?'平均每块还剩 '+Number((hop-work).toFixed(1))+' ms。':work===hop?'刚好用满预算，没有抖动余量。':'每块超时 '+Number((work-hop).toFixed(1))+' ms，队列会增长。');
    get('sustain').classList.toggle('over',work>=hop);
  };
  const update = k => {
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(Number(b.textContent)===k)));
    get('steps').value=String(k);
    drawFlow(k);
    drawTime();
  };
  buttons.forEach(b=>b.addEventListener('click',()=>update(Number(b.textContent))));
  get('steps').addEventListener('change',()=>update(Number(get('steps').value)));
  for (const id of ['future','count']) get(id).addEventListener('input',drawTime);
  get('restore').addEventListener('click',()=>{
    get('future').value='1';
    get('count').value='1';
    update(4);
  });
  update(Number(get('steps').value));
})();
