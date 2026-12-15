// Draw before sprites. Pass the loaded quay.png, existing dawnLevel (0..1), and 8 fps tick.
// Includes the four fires. Skip the castle skyline, fires, bats and summoning circle on this map.
function createDuckArena(art){
  const make=()=>{const a=document.createElement('canvas');a.width=960;a.height=540;return a.getContext('2d')};
  const base=make(),day=make();
  day.filter='brightness(2.05) sepia(.5) saturate(1.4) contrast(1.09)';
  day.drawImage(art,0,0,960,540);
  const sky=new Path2D('M321 -3 H749 L741 29 L736 30 L732 4 L723 6 L723 29 L715 10 L708 16 L708 49 L691 59 L686 44 L679 44 L678 72 L667 76 L663 56 L648 43 L644 23 L637 43 L625 51 L620 66 L608 65 L605 52 L600 60 L596 40 L590 60 L570 67 L568 55 L562 68 L534 86 L503 74 L484 86 L463 76 L458 84 L441 72 L432 25 L422 58 L422 77 L387 59 L375 70 L369 53 L363 35 L357 38 L357 60 L349 56 L346 38 L341 52 L325 27 Z');
  const mask=make(),skyLayer=make(); mask.filter="blur(1.1px)";mask.fill(sky); mask.filter="none";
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
    const sy=103-73*sun;{const c=skyLayer;c.clearRect(0,0,960,540);c.save();
    for(const [a,top,bottom] of [[rose,'#723876','#ff9583'],[sun,'#ff9f73','#fff3bf']]){
      let g=c.createLinearGradient(0,0,0,99);g.addColorStop(0,top);g.addColorStop(1,bottom);
      c.fillStyle=g;c.globalAlpha=a*.98;c.fillRect(0,0,960,140);
    }
    function disk(x,y,r,color){
      for(let j=-r;j<=r;j+=2){let w=Math.round(Math.sqrt(r*r-j*j));box(c,x-w,y+j,w*2,2,color)}
    }
    const my=28+92*t;
    c.globalAlpha=1-smooth(.46,.77);
    halo(c,395,my,62,'#9ebeff');disk(395,my,20,'#eff4ff');
    for(const [x,y,r] of [[-8,-8,6],[0,-12,4],[-13,1,3],[7,9,5],[13,-3,3]])disk(395+x,my+y,r,'#cedaff');
    c.globalAlpha=1;disk(548,sy,21,'#fffbdc');c.globalCompositeOperation='destination-in';c.drawImage(mask.canvas,0,0);c.restore();} c.drawImage(skyLayer.canvas,0,0);
    wash(c,535,95,450,'#ff6461',rose*.51);
    wash(c,548,sy,260,'#ffdf80',sun*.96);
    wash(c,469,125,245,'#ffad7c',sun*.47);
    c.globalCompositeOperation='screen';
    for(const [x,w,dx] of [[495,11,-551],[519,28,-446],[558,7,-352],[578,35,-292],[630,15,-150]]){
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
    // Ripples carry the gold window reflections.
    ctx.save();
    ctx.beginPath();ctx.moveTo(240,150);ctx.lineTo(408,135);ctx.lineTo(600,135);ctx.lineTo(726,150);ctx.lineTo(695,161);ctx.lineTo(620,165);ctx.lineTo(620,181);ctx.lineTo(338,181);ctx.lineTo(338,165);ctx.lineTo(251,161);ctx.closePath();ctx.clip();
    for(let y=135;y<182;y+=2){
      let dx=Math.round(2.5*Math.sin(tick*.4+y*3)+1.2*Math.sin(tick*.31-y));
      ctx.drawImage(base.canvas,235,y,500,2,235+dx,y,500,2);
    }
    for(let i=0;i<92;i++){
      const x=255+(i*113)%463,y=135+(i*17)%47;
      ctx.globalAlpha=.28+.27*Math.sin(tick*.62+i*3);
      box(ctx,x+4*Math.sin(i+tick*.24),y,3+i%9,1,i%3?'#8bfafa':'#ffdd73');
    }
    ctx.restore();ctx.restore();
    ctx.save();ctx.scale(ctx.canvas.width/960,ctx.canvas.height/540);ctx.imageSmoothingEnabled=false;
    ctx.drawImage(base.canvas,0,0);
    for(let i=0;i<44;i++){
      const x=426+(i*53)%110,y=136+(i*7)%26;
      ctx.globalAlpha=.25+.23*Math.sin(tick*.62+i*3);
      box(ctx,x+4*Math.sin(i+tick*.24),y,3+i%9,1,t>.63?'#fff4bc':'#cfdbff');
    }
    ctx.save();ctx.scale(2,2);ctx.globalAlpha=1-.52*t**3;
    [[71,100,1.12],[409,100,1.12],[41,217,1.35],[439,217,1.35]].forEach((p,i)=>fire(ctx,...p,i));ctx.restore();
    const coins=[[42,234],[915,246],[70,276],[898,293],[186,75],[66,238],[930,253],[19,255],[891,248],[60,285],[883,284],[505,243],[406,376]];
    coins.forEach(([x,y],i)=>{
      const q=(tick+i*23)%53;
      if(q>6)return;
      const k=[1,2,4,6,3,2,1][q];
      halo(ctx,x,y,2*k,'#ffd35c99');
      box(ctx,x-k,y,2*k+1,1,'#fffbc3');box(ctx,x,y-k-1,1,2*k+3,'#fffbc3');
      box(ctx,x-1,y-1,3,3,'#ffffff');
    });
    ctx.restore();
  }
}


