// Park Camera / 1.0.0 — standalone classic script.
(function (){
  "use strict";
  function create({artist,wall}){
    function sheet(w=1200,h=750){
      const c=document.createElement('canvas');
      c.width=w;c.height=h;return c
    }
    // 摄像头在轿厢左后角。鱼眼画面逐点反投影到原有的门、扶手和触屏上。
    function cabin(){
      const c=sheet(),g=c.getContext('2d'),img=g.createImageData(1200,750);
      const maps=['door','right','left'].map(type=>{
        const a=sheet();wall(a,type);
        const {data}=a.getContext('2d').getImageData(0,0,1000,1250);
        return data
      });
      for(let y=0,k=0;y<750;y++)for(let x=0;x<1200;x++,k+=4){
        const u=(x-600)/618,v=(y-375)/618,r=u*u+v*v;
        const lens=1-.27*r,flat=.77*lens-.638*v;
        const a=.427*flat+.904*u,b=.904*flat-.427*u,d=.638*lens+.77*v;
        const l=a>0?1.84/a:-.16/a,m=b>0?1.96/b:-.04/b;
        const t=Math.min(l,m,2.38/d);
        const i=(a*t+.16)*500,j=(b*t+.04)*500,z=60+d*t*500;
        let f=0,red=0;
        if(z>1249.9){
          const e=Math.min(i,j,1000-i,1000-j);
          f=118+65*Math.cos((i+j)*.009)-Math.max(0,84-e);
          if(i%250<4||j%250<4)f*=.52;
          if(Math.abs(e-38)<5)f*=.43;
          red=57*Math.exp(-(((i-550)/125)**2+((j-920)/132)**2))
        }else if(z>=0){
          const side=t===l,px=side?(a>0?1000-j:j):i;
          const tex=maps[side?(a>0?1:2):0];
          f=tex[4*(Math.trunc(z)*1000+Math.min(999,px|0))+1];
          if(side&&a>0){
            const dist=Math.max(Math.abs(px-500),Math.abs(z-510)*1.6);
            if(dist<272)f=dist<250?136+Math.sin(z*1.94)*27:12;
            const q=(px-500)/155,h=(z-510)/67;
            if(q*q+Math.abs(h)<1)f=32;
            if(q*q*5+h*h<.75)f=232;
            if(q*q*5+h*h<.35)f=16;
            f+=64*Math.max(0,1-dist/458)
          }
          if(!side&&b>0)red=255*Math.exp(-Math.abs(i-500)/26);
        }
        const f0=(f-53)*1.5+21+Math.random()*27-13;
        img.data[k]=f0*.87+red;
        img.data[k+1]=f0+red*.2;
        img.data[k+2]=f0*.96+red*.09;
        img.data[k+3]=255
      }
      g.putImageData(img,0,0);
      return c
    }
    // 共用同一张底片，只有监视器信号和乘客随走带位置变。
    let room;
    function camera(c){
      room ||= cabin();
      const {g,box,grad,path,line,light,rand}=artist(c,1200,750);
      const grain=sheet(1200,750);
      artist(grain,1200,750).grit(9000,3,.27);
      let mx,my;
      function arm(){
        // 将触点变换到斜着的屏幕上，先定指尖，再由手腕反推肘部。
        const fx=78+126*mx-18*my,fy=-54+28*mx+137*my;
        const wx=fx-18,wy=fy+32;
        const ex=87+34*mx+15*(1-my),ey=68+my*79;
        function sleeve(a,b,c,d,l,r){
          const len=Math.hypot(c-a,d-b);
          g.save();g.translate(a,b);g.rotate(Math.atan2(d-b,c-a));
          g.scale(len/100,1);
          path('M-4 -'+l+'L101 -'+r+'V'+r+'L-4 '+l+'Z',grad(0,-l,0,l,'#435655','#152325','#050b0e','#030809'));
          path('M13-18L28 9 16-10 45-16 79-16 30-7Z M63-13L83-16 95 3 83-10','#9eafaf44');
          g.restore()
        }
        light(fx,fy,46,42,'#eafefd99');
        g.save();g.translate(fx,fy);
        path('M-29 43L-24 15 -20 11 -18 18 -5 4 0 0 4 3 -6 17 6 23 4 35 -14 45Z','#13232a');
        g.restore();
        sleeve(52,43,ex,ey,28,26);
        g.fillStyle=grad(ex-29,ey-8,ex+20,ey+11,'#223439','#03080b');
        g.beginPath();g.arc(ex,ey,25,0,7);g.fill();
        sleeve(ex,ey,wx,wy,25,15)
      }
      function rider(x,y,size,tilt,visitor){
        g.save();g.translate(x,y);g.rotate(tilt);g.scale(size,size);
        const shade='#030708',cloth=grad(-94,34,90,79,'#091817',shade,'#081316','#2e3e3d');
        light(0,305,172,60,'#010405fc');light(-69,315,192,41,'#010405b0');
        // 双脚、外套、袖口。只有屏前的人伸手。
        path('M-65 132L58 127 46 236 48 261 42 275 40 299Q76 308 46 322L9 328 2 312 6 291 -4 214 -18 249 -20 287 -30 303 -29 317 -68 327 -80 316 -61 300 -68 291 -55 215Z',shade);
        if(visitor)path('M56 38Q112 48 97 192L73 212 64 153Z',shade);
        else arm();
        path('M-100 178Q-117 100-96 63L-88 40Q-78 26-33 17L27 4Q78 8 83 65L58 147 72 222Q2 246-79 213L-68 146 -79 192 -99 199Z',cloth);
        path('M-90 46L-68 32 -27 27 0 79 -50 48 -93 68M-87 137L-57 84 -72 137 -53 127 -76 157 M16 79L54 26 64 33 41 59M38 135L60 98 49 149 4 172M-64 194L-11 206 -72 202','#52686755');
        path('M-92 50Q-72 26-50 27L-74 34ZM14 7Q79-3 83 54L62 22Z','#bfd3c6b8');
        for(let i=0;i<24;i++){
          const X=i*37%119-62,Y=i*173%132+59;
          line(X,Y,X+Math.sin(i)*22,Y+20,i%2?'#00070a6b':'#a8d0cf18',1+i%3)
        }
        if(!visitor)g.translate(mx*15-9,my*11-6);
        g.rotate(visitor?-.1+Math.sin(x)*.5:.26);
        path('M-46 7C-71-106 66-84 49-4Q42 42 7 49L-29 34Z',grad(-46,0,45,-35,shade,'#000407','#263535'));
        for(let i=0;i<133;i++){
          const a=i*2.4,X=Math.sin(a),Y=Math.cos(a),v=i*79%17;
          line(X*34,Y*42-20,X*(47+v*.5)-8,Y*(54+v*.5)-13+X*v,i%11?shade:'#47585b55',1+i%4)
        }
        if(visitor){
          path('M-37-4Q-8-4 13-34L36-12 31 7 15 35 -4 41 -28 24Z','#03070a');
          path('M-27 1L-14-4 -7 0ZM8 1L20-5 26-2ZM-15 17Q2 29 18 12Q5 33-15 17','#c9dfd8');
          for(const a of [-17,16])light(a,0,12,9,'#baffee88')
        }
        g.restore()
      }
      return (time,noise=0,u=.85,v=.39)=>{
        mx=time ? .64+.3*Math.sin(time*.05):u;my=time ? .49+.31*Math.cos(time*.08):v;
        g.drawImage(room,0,0);
        g.save();g.translate(678,579);g.rotate(-.46);light(0,0,291,91,'#001014b6');g.restore();
        const sec=time/10;
        const others=sec<1.6?0:sec<5?1:sec<8?3:sec<11.9?6:0;
        const figures=[[625,190,.92,.03],[449,245,1.07,-.32],[760,154,.89,.14],[338,360,1.34,-.47],[571,350,1.26,-.19],[994,385,1.36,.35]];
        for(const a of figures){a[1]+=Math.sin(sec*1.57+a[0])*5;a[3]+=.066*Math.cos(sec+a[0])}
        if(others)figures.slice(0,Math.min(3,others)).forEach(a=>rider(...a,true));
        if(sec<11.9)rider(888,243,1.12,.24,false);
        figures.slice(3,others).forEach(a=>rider(...a,true));
        if(sec>9&&sec<11.9)rider(580+Math.sin(sec*4)*30,420-(sec-9)*47,1.43+(sec-9)*.85,-.25,true);
        if(noise){
          for(let i=0;i<13;i++){
            const y=rand()*742,h=rand()*32;
            g.drawImage(c,0,y,1200,h,(rand()-.5)*noise*144,y,1200,h)
          }
        }
        light(1008,171,202,260,'#aafff126');
        box(0,0,1200,750,grad(0,0,1200,0,'#020909bd','#06121422','#04181700','#030d1291'));
        g.drawImage(grain,0,0);
        for(let y=1;y<750;y+=4)box(0,y,1200,1.4,'#0007114d');
        return sec>=11.9?0:others+1+Number(sec>9)
      }
    }
    return camera;
  }
  window.ParkCameraV1=Object.freeze({version:"1.0.0",create});
  window.dispatchEvent(new Event('park-camera-ready'));
})();
