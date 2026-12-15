// Draw before sprites. Pass the loaded shrine.png, existing dawnLevel (0..1), and 8 fps tick.
// Includes the four fires. Skip the castle skyline, fires, bats and summoning circle on this map.
function createKeenArena(art){
  const make=()=>{const a=document.createElement('canvas');a.width=960;a.height=540;return a.getContext('2d')};
  const base=make(),day=make();
  day.filter='brightness(1.55) sepia(.65) saturate(1.4) contrast(1.09)';
  day.drawImage(art,0,0,960,540);
  const sky=new Path2D('M169 0L181 3L176 10L189 14L174 19L194 24L205 33L217 27L201 16L218 10L207 0H337L353 40H390V56H359V72H388L385 99L356 94L343 97L305 83L280 91L244 88L218 94L199 100L155 98L157 88L214 80L187 63L237 36L207 30L191 22L181 10Z M623 0H774L765 9L784 18L757 21L795 31L807 27L799 38L819 39L803 48L812 52L789 59L805 66L787 91L766 96L754 68L740 91L697 84L674 90L645 84L604 98L575 100L571 72L601 72L601 56L570 56L570 40L607 40Z M424 42H466V55H424Z M495 42H541V55H495Z');
  const mask=make(),skyLayer=make(); mask.filter="blur(3px)";mask.fill(sky); mask.filter="none";
  let last=-1,tick=0;
  function wash(c,x,y,r,color,opacity){
    c.save();c.globalAlpha=opacity;c.globalCompositeOperation='screen';
    halo(c,x,y,r,color);c.restore();
  }
  function grade(t){
    const c=base;
    const smooth=(a,b)=>{const k=Math.min(1,Math.max(0,(t-a)/(b-a)));return k*k*(3-2*k)};
    const rose=smooth(0,.78),sun=smooth(.54,1);
    c.save();c.drawImage(art,0,0,960,540);
    c.globalAlpha=.37*rose+.56*sun;c.drawImage(day.canvas,0,0);c.globalAlpha=1;
    const sy=119-84*sun;{const c=skyLayer;c.clearRect(0,0,960,540);c.save();
    for(const [a,top,bottom] of [[rose,'#723876','#ff9583'],[sun,'#ff9f73','#fff3bf']]){
      let g=c.createLinearGradient(0,0,0,99);g.addColorStop(0,top);g.addColorStop(1,bottom);
      c.fillStyle=g;c.globalAlpha=a*.98;c.fillRect(0,0,960,140);
    }
    function disk(x,y,r,color){
      for(let j=-r;j<=r;j+=2){let w=Math.round(Math.sqrt(r*r-j*j));box(c,x-w,y+j,w*2,2,color)}
    }
    const my=33+100*t;
    c.globalAlpha=1-smooth(.46,.77);
    halo(c,282,my,62,'#9ebeff');disk(282,my,23,'#eff4ff');
    for(const [x,y,r] of [[-8,-8,6],[0,-12,4],[-13,1,3],[7,9,5],[13,-3,3]])disk(282+x,my+y,r,'#cedaff');
    c.globalAlpha=1;disk(662,sy,25,'#fffbdc');c.globalCompositeOperation='destination-in';c.drawImage(mask.canvas,0,0);c.restore();} c.drawImage(skyLayer.canvas,0,0);
    wash(c,621,110,450,'#ff6461',rose*.51);
    wash(c,662,sy,260,'#ffdf80',sun*.96);
    wash(c,469,125,245,'#ffad7c',sun*.47);
    c.globalCompositeOperation='screen';
    for(const [x,w,dx] of [[619,11,-551],[637,28,-446],[673,7,-352],[687,35,-292],[730,15,-150]]){
      const g=c.createLinearGradient(0,50,0,535);g.addColorStop(0,'#fff1ae');g.addColorStop(1,'#ff904000');
      c.globalAlpha=sun*.28;c.fillStyle=g;c.beginPath();c.moveTo(x,53);c.lineTo(x+w,53);c.lineTo(x+dx+4*w,540);c.lineTo(x+dx,540);c.fill();
    }
    c.restore();
  }
  function box(c,x,y,w,h,col){ c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),w,h); }
function halo(c,x,y,r,col){
 let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'transparent');
 c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);
}
function fire(c,x,y,s,i){
 c.save();c.translate(x,y);c.scale(s,s);
 let z=tick+i*17, h=19+Math.round(3*Math.sin(z*1.8));
 halo(c,0,-7,43+h/3,'#ff762580');halo(c,0,-6,22,'#ff6b1ca0');
 for(let a=0;a<3;a++){
  for(let k=0;k<h-a*6;k++){
   let f=k/(h-a*6),w=Math.ceil((8-a*2.4)*(1-f)**.7);
   let xx=Math.sin(z*.8-k*.36)*(f*3)+Math.sin(z*2+i)*f;
   box(c,xx-w,-k-1,2*w,2,['#f34b1c','#ffb11a','#fff4a1'][a]);
  }
 }
 for(let j=0;j<6;j++){
  let f=(z+5*j)%19;
  box(c,Math.sin(j*5+f*.22)*10,-5-f*1.55,1,2,f>12?'#ff7245':'#ffde76');
 }
 c.restore();
}

  return function draw(ctx,level,frame){
    const t=Math.max(0,Math.min(1,level));tick=frame;
    if(last!==t){grade(t);last=t}
    ctx.save();ctx.scale(ctx.canvas.width/960,ctx.canvas.height/540);ctx.imageSmoothingEnabled=false;
    ctx.drawImage(base.canvas,0,0);
    for(let i=0;i<44;i++){
      const x=426+(i*53)%110,y=136+(i*7)%26;
      ctx.globalAlpha=.25+.23*Math.sin(tick*.62+i*3);
      box(ctx,x+4*Math.sin(i+tick*.24),y,3+i%9,1,t>.63?'#fff4bc':'#cfdbff');
    }
    ctx.save();ctx.scale(2,2);ctx.globalAlpha=1-.52*t**3;
    [[69,102,1.12],[410,102,1.12],[38,224,1.35],[442,224,1.35]].forEach((p,i)=>fire(ctx,...p,i));ctx.restore();
    for(let i=0;i<34;i++){
      let f=(tick*(1+i%3*.25)+i*47)%160/160;
      let x=(i%2?945:15)+(i%2?-1:1)*(i*31%130+f*(95+i*31%290))+18*Math.sin(f*18+i);
      let y=25+f*(185+i*117%325)+7*Math.cos(f*20+i);
      ctx.globalAlpha=.8*Math.sin(f*Math.PI);box(ctx,x,y,4,3,'#f2a4cf');box(ctx,x+2,y-1,3,2,'#ffdfec');
    }
    ctx.restore();
  }
}


