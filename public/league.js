(function(){
var K='wz-league', S='wz-space', D, view='home', cur=null, tab='m', el;
try{D=JSON.parse(localStorage.getItem(K))||[];}catch(e){D=[];}
function save(){ try{localStorage.setItem(K,JSON.stringify(D));}catch(e){alert('Storage full: not saved');} }
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return '&#'+c.charCodeAt(0)+';';});}
function T(){return D[cur];}
function nm(i){return i==null?'TBD':i<0?'Bye':esc(T().n[i]);}
function btn(a,label,cls,v){return '<button class="'+(cls||'')+'" data-a="'+a+'" data-v="'+(v==null?'':v)+'">'+label+'</button>';}

function robin(ids,g,twice){
  var a=ids.slice(), out=[]; if(a.length%2) a.push(-1);
  var n=a.length;
  for(var r=0;r<n-1;r++){
    for(var i=0;i<n/2;i++){var x=a[i],y=a[n-1-i]; if(x>=0&&y>=0) out.push({g:g,r:r,a:x,b:y});}
    a.splice(1,0,a.pop());
  }
  if(twice) out=out.concat(out.map(function(m){return {g:g,r:m.r+n-1,a:m.b,b:m.a};}));
  return out;
}
function bracket(first){
  var rounds=[first.map(function(p){return {a:p[0],b:p[1]};})];
  while(rounds[rounds.length-1].length>1){
    var next=[]; for(var i=0;i<rounds[rounds.length-1].length/2;i++) next.push({a:null,b:null});
    rounds.push(next);
  }
  return rounds;
}
function seeded(n){
  var size=2; while(size<n) size*=2;
  var o=[1]; while(o.length<size){var s=o.length*2+1; o=[].concat.apply([],o.map(function(x){return [x,s-x];}));}
  var pairs=[]; for(var i=0;i<size;i+=2) pairs.push([o[i]<=n?o[i]-1:-1, o[i+1]<=n?o[i+1]-1:-1]);
  return pairs;
}
function winner(m){
  if(m.a==null||m.b==null) return null;
  if(m.b<0) return m.a; if(m.a<0) return m.b;
  if(m.s==null) return null;
  return m.s>m.t?m.a:m.t>m.s?m.b:(m.p==null?null:m.p);
}
function flow(t){
  if(!t.ko) return;
  for(var r=1;r<t.ko.length;r++) t.ko[r].forEach(function(m,i){
    var a=winner(t.ko[r-1][2*i]), b=winner(t.ko[r-1][2*i+1]);
    if(a!==m.a||b!==m.b){m.a=a;m.b=b;delete m.s;delete m.t;delete m.p;}
  });
}
function table(t,g){
  var rows={};
  function row(i){return rows[i]||(rows[i]={i:i,P:0,W:0,D:0,L:0,F:0,A:0,Pts:0});}
  t.ms.filter(function(m){return m.g===g;}).forEach(function(m){
    var a=row(m.a), b=row(m.b); if(m.s==null) return;
    a.P++;b.P++;a.F+=m.s;a.A+=m.t;b.F+=m.t;b.A+=m.s;
    if(m.s===m.t){a.D++;b.D++;a.Pts+=t.d;b.Pts+=t.d;}
    else{var w=m.s>m.t?a:b,l=w===a?b:a; w.W++;l.L++;w.Pts+=t.w;}
  });
  return Object.keys(rows).map(function(k){return rows[k];}).sort(function(x,y){
    return y.Pts-x.Pts||y.F/(y.P||1)-x.F/(x.P||1)||t.n[x.i].localeCompare(t.n[y.i]);});
}
function champion(t){
  if(t.ko){var w=winner(t.ko[t.ko.length-1][0]); return w;}
  return t.type==='league'&&t.ms.every(function(m){return m.s!=null;})?table(t,0)[0].i:null;
}
function create(){
  var v=function(id){return document.getElementById(id).value;};
  var names=v('ln').split('\n').map(function(s){return s.trim();}).filter(Boolean);
  var type=v('lt'), G=+v('lg2'), min=type==='groups'?G*2:2;
  if(!v('lname').trim()||names.length<min) return alert('Enter a name and at least '+min+' players');
  if(new Set(names.map(function(s){return s.toLowerCase();})).size<names.length) return alert('Duplicate player names');
  if(document.getElementById('lr').checked) names.sort(function(){return Math.random()-.5;});
  var t={name:v('lname').trim(),type:type,n:names,ms:[],G:G,w:+v('lw'),d:+v('ld')};
  var ids=names.map(function(_,i){return i;}), twice=v('l2')==='2';
  if(type==='league') t.ms=robin(ids,0,twice);
  if(type==='groups') for(var g=0;g<G;g++) t.ms=t.ms.concat(robin(ids.filter(function(i){return i%G===g;}),g,twice));
  if(type==='ko'){t.ko=bracket(seeded(names.length));flow(t);}
  D.unshift(t); save(); cur=0; view='t'; tab='m'; draw();
}
function startKo(){
  var t=T(), top=[], pairs=[];
  for(var g=0;g<t.G;g++) top.push(table(t,g));
  [0,1].forEach(function(side){for(var g=0;g<t.G;g+=2) pairs.push([top[g+side][0].i,top[g+1-side][1].i]);});
  t.ko=bracket(pairs); flow(t); save(); tab='m'; draw();
}
function pick(key){var p=key.split('.'); return p[0]==='k'?T().ko[p[1]][p[2]]:T().ms[p[1]];}
function score(key){
  var m=pick(key); if(m.a==null||m.b==null||m.a<0||m.b<0) return;
  function field(id,i,v){return '<label>'+nm(i)+' (%)</label><input class="f" id="'+id+'" type="number" inputmode="decimal" min="0" max="100" step="any" value="'+(v==null?'':v)+'">';}
  el.innerHTML='<div class="w"><header>'+btn('back','←')+'<h1>Result</h1></header>'+field('s1',m.a,m.s)+field('s2',m.b,m.t)
    +btn('put','Save','p f',key)+(m.s==null?'':btn('clear','Clear result','f',key))+'</div>';
}
function put(key,clear){
  var t=T(), m=pick(key), ko=key[0]==='k', x, y;
  if(!clear){
    var a=document.getElementById('s1').value, b=document.getElementById('s2').value; x=+a; y=+b;
    if(a===''||b===''||!(x>=0&&x<=100&&y>=0&&y<=100)) return alert('Enter both percentages (0 to 100)');
  }
  if(!ko&&t.type==='groups'&&t.ko){ if(!confirm('This removes the knockout stage. Continue?')) return; delete t.ko; }
  delete m.s;delete m.t;delete m.p;
  if(!clear){m.s=x;m.t=y;
    if(ko&&x===y) m.p=confirm('Tie. OK = '+t.n[m.a]+' goes through, Cancel = '+t.n[m.b])?m.a:m.b;}
  flow(t); save(); draw();
}
function match(m,key){
  return '<button class="c m" data-a="score" data-v="'+key+'"><span>'+nm(m.a)+'</span><b>'+(m.s==null?'vs':m.s+'% - '+m.t+'%')+'</b><span>'+nm(m.b)+'</span></button>';
}
function group(g){return 'Group '+String.fromCharCode(65+g);}
function fixtures(t){
  var h='';
  if(t.ko) t.ko.forEach(function(r,ri){
    var left=t.ko.length-ri;
    h+='<h3>'+(left===1?'FINAL':left===2?'SEMI FINALS':left===3?'QUARTER FINALS':'ROUND '+(ri+1))+'</h3>'+r.map(function(m,i){return match(m,'k.'+ri+'.'+i);}).join('');
  });
  var last='';
  t.ms.forEach(function(m,i){
    var head=(t.type==='groups'?group(m.g)+' · ':'')+'Round '+(m.r+1);
    if(head!==last) h+='<h3>'+(last=head)+'</h3>';
    h+=match(m,'m.'+i);
  });
  if(t.type==='groups'&&!t.ko&&t.ms.every(function(m){return m.s!=null;})) h=btn('ko','Start Knockout Stage','p f')+h;
  return h;
}
function standings(t){
  if(t.type==='ko') return fixtures(t);
  var h='';
  for(var g=0;g<(t.type==='groups'?t.G:1);g++){
    h+=(t.type==='groups'?'<h3>'+group(g)+'</h3>':'')+'<div class="c x"><table><tr><th>#</th><th>Player</th><th>P</th><th>W</th><th>D</th><th>L</th><th>Pts</th></tr>'
     +table(t,g).map(function(r,k){return '<tr><td>'+(k+1)+'</td><td>'+nm(r.i)+'</td><td>'+[r.P,r.W,r.D,r.L].join('</td><td>')+'</td><td><b>'+r.Pts+'</b></td></tr>';}).join('')+'</table></div>';
  }
  return h;
}
function players(t){
  return t.n.map(function(n,i){
    var f=0,c=0; t.ms.concat([].concat.apply([],t.ko||[])).forEach(function(m){
      if(m.s==null) return; if(m.a===i){f+=m.s;c++;} if(m.b===i){f+=m.t;c++;}});
    return btn('rename',esc(n)+'<br><small>'+(c?'Average '+Math.round(f/c*10)/10+'%':'No results yet')+'</small>','c',i);
  }).join('');
}
function draw(){
  var h='';
  if(view==='start') h='<div class="hero"><h1>🏆 Winzera</h1><small>Choose how to continue</small></div>'+btn('fest','Fest Manager','p f')+btn('league','Individual League','f');
  if(view==='home') h='<header><h1>Individual League</h1>'+btn('exit','Exit')+'</header>'+btn('new','+ New Tournament','p f')
    +(D.map(function(t,i){return btn('open',esc(t.name)+'<br><small>'+({league:'League',ko:'Knockout',groups:'Groups + Knockout'})[t.type]+' · '+t.n.length+' players</small>','c',i);}).join('')||'<p><small>No tournaments yet.</small></p>')
    +'<nav>'+btn('backup','Backup')+btn('restore','Restore')+'</nav><input type="file" id="lfile" accept=".json" hidden>';
  if(view==='new') h='<header>'+btn('home','←')+'<h1>New Tournament</h1></header><input class="f" id="lname" placeholder="Tournament name">'
    +'<label>Format</label><select class="f" id="lt"><option value="league">League</option><option value="ko">Knockout</option><option value="groups">Groups + Knockout</option></select>'
    +'<label>Players or teams (one per line)</label><textarea class="f" id="ln" rows="7"></textarea>'
    +'<label>Matches (league / group)</label><select class="f" id="l2"><option value="1">Single</option><option value="2">Home &amp; away</option></select>'
    +'<label>Groups (top 2 qualify)</label><select class="f" id="lg2"><option>2</option><option>4</option><option>8</option></select>'
    +'<label>Points for win / draw</label><nav><input id="lw" type="number" value="3" style="width:50%"><input id="ld" type="number" value="1" style="width:50%"></nav>'
    +'<label><input type="checkbox" id="lr" checked> Random draw</label>'+btn('create','Create Fixtures','p f');
  if(view==='t'){var t=T(), c=champion(t);
    h='<header>'+btn('home','←')+'<h1>'+esc(t.name)+'</h1>'+btn('share','Share')+btn('edit','✎')+btn('del','🗑')+'</header>'
     +(c!=null?'<div class="champ">🏆 '+nm(c)+'</div>':'')
     +'<nav>'+btn('tab','Matches',tab==='m'?'p':'','m')+btn('tab',t.type==='ko'?'Bracket':'Table',tab==='s'?'p':'','s')+btn('tab','Players',tab==='p'?'p':'','p')+'</nav>'
     +(tab==='m'?fixtures(t):tab==='s'?standings(t):players(t));}
  el.innerHTML='<div class="w">'+h+'</div>';
}
function share(){
  var t=T(), rows=[], c=champion(t), W=1080;
  function head(x){rows.push({h:x});}
  function N(i){return i==null?'TBD':i<0?'Bye':t.n[i];}
  function match(m){rows.push({m:[N(m.a),m.s==null?'vs':m.s+'% - '+m.t+'%',N(m.b)]});}
  function games(){
    (t.ko||[]).forEach(function(r,ri){var left=t.ko.length-ri; head(left===1?'FINAL':left===2?'SEMI FINALS':left===3?'QUARTER FINALS':'ROUND '+(ri+1)); r.forEach(match);});
    var last=''; t.ms.forEach(function(m){var x=(t.type==='groups'?group(m.g)+' · ':'')+'Round '+(m.r+1); if(x!==last) head(last=x); match(m);});
  }
  if(tab==='p'){head('Players'); t.n.forEach(function(n,i){
      var f=0,k=0; t.ms.concat([].concat.apply([],t.ko||[])).forEach(function(m){if(m.s==null)return; if(m.a===i){f+=m.s;k++;} if(m.b===i){f+=m.t;k++;}});
      rows.push({t:[i+1,n,k?'Average '+Math.round(f/k*10)/10+'%':'-']});});}
  else if(tab==='s'&&t.type!=='ko'){
    for(var g=0;g<(t.type==='groups'?t.G:1);g++){ head(t.type==='groups'?group(g):'Points Table');
      rows.push({c:['#','Player','P','W','D','L','Pts'],b:true});
      table(t,g).forEach(function(r,k){rows.push({c:[k+1,N(r.i),r.P,r.W,r.D,r.L,r.Pts]});});}
  } else games();
  var H=260+(c!=null?110:0)+rows.length*84, k=Math.min(1,12000/H);
  var cv=document.createElement('canvas'); cv.width=W*k; cv.height=H*k;
  var x=cv.getContext('2d'); x.scale(k,k);
  function box(X,Y,w,h,col){x.fillStyle=col;x.fillRect(X,Y,w,h);}
  function text(v,X,Y,size,col,max,align){
    x.font='700 '+size+'px system-ui,sans-serif'; x.fillStyle=col; x.textAlign=align||'center';
    v=String(v); if(x.measureText(v).width>max){while(v.length>1&&x.measureText(v+'…').width>max) v=v.slice(0,-1); v+='…';}
    x.fillText(v,X,Y);
  }
  box(0,0,W,H,'#0b1020'); text(t.name,W/2,100,56,'#fff',1000); box(440,130,200,8,'#c6ff4a');
  var y=180;
  if(c!=null){box(40,y,1000,90,'#ffc04d'); text('🏆 '+N(c),W/2,y+60,44,'#241400',940); y+=110;}
  rows.forEach(function(r){
    if(r.h){text(r.h,50,y+58,32,'#c6ff4a',980,'left');}
    else{
      box(40,y+6,1000,72,'#151c36');
      if(r.m){text(r.m[0],225,y+54,34,'#fff',340);text(r.m[1],W/2,y+54,32,'#c6ff4a',280);text(r.m[2],855,y+54,34,'#fff',340);}
      if(r.t){text(r.t[0],90,y+54,32,'#9aa6d6',80);text(r.t[1],150,y+54,34,'#fff',530,'left');text(r.t[2],1010,y+54,30,'#c6ff4a',320,'right');}
      if(r.c){var col=r.b?'#9aa6d6':'#fff'; text(r.c[0],90,y+54,32,col,70); text(r.c[1],150,y+54,32,col,420,'left');
        r.c.slice(2).forEach(function(v,i){text(v,625+i*90,y+54,32,i===4&&!r.b?'#c6ff4a':col,85);});}
    }
    y+=84;
  });
  text('Winzera',W/2,H-30,28,'#9aa6d6',400);
  cv.toBlob(function(blob){
    var name=(t.name.replace(/[\\/:*?"<>|]+/g,' ').trim()||'winzera')+'.png';
    function download(){var l=document.createElement('a'); l.href=URL.createObjectURL(blob); l.download=name; l.click();}
    var f=window.File&&new File([blob],name,{type:'image/png'});
    if(f&&navigator.canShare&&navigator.canShare({files:[f]})) navigator.share({files:[f]}).catch(function(e){if(e.name!=='AbortError') download();});
    else download();
  },'image/png');
}
function playerRow(o,n){return '<div class="er" data-o="'+o+'"><input value="'+esc(n)+'">'+btn('drop','✕')+'</div>';}
function edit(){
  var t=T();
  el.innerHTML='<div class="w"><header>'+btn('back','←')+'<h1>Edit Tournament</h1></header><label>Name</label><input class="f" id="ename" value="'+esc(t.name)+'">'
    +'<label>Players</label><div id="elist">'+t.n.map(function(n,i){return playerRow(i,n);}).join('')+'</div>'+btn('add','+ Add player','f')+btn('update','Save changes','p f')+'</div>';
}
function update(){
  var t=T(), name=document.getElementById('ename').value.trim();
  var list=[].map.call(el.querySelectorAll('.er'),function(r){return {o:+r.dataset.o,n:r.querySelector('input').value.trim()};}).filter(function(p){return p.n;});
  var names=list.map(function(p){return p.n;});
  if(!name||names.length<2) return alert('Enter a name and at least 2 players');
  if(new Set(names.map(function(n){return n.toLowerCase();})).size<names.length) return alert('Duplicate player names');
  var changed=list.length!==t.n.length||list.some(function(p,i){return p.o!==i;});
  if(changed){
    var at={}; list.forEach(function(p,i){if(p.o>=0) at[p.o]=i;});
    if(t.type==='ko'){
      if(t.ko.some(function(r){return r.some(function(m){return m.s!=null;});})&&!confirm('Changing players redraws the bracket and clears its results. Continue?')) return;
      t.ko=bracket(seeded(names.length));
    } else {
      var groups=[], count=t.type==='groups'?t.G:1, size=[];
      for(var g=0;g<count;g++) size.push(0);
      list.forEach(function(p,i){var m=t.ms.filter(function(m){return m.a===p.o||m.b===p.o;})[0]; if(p.o>=0&&m){groups[i]=m.g;size[m.g]++;}});
      list.forEach(function(p,i){if(groups[i]==null){var g=size.indexOf(Math.min.apply(null,size)); groups[i]=g; size[g]++;}});
      if(t.type==='groups'&&Math.min.apply(null,size)<2) return alert('Each group needs at least 2 players');
      if(t.ko&&!confirm('This removes the knockout stage. Continue?')) return;
      var twice=t.ms.some(function(m){return t.ms.some(function(o){return o.a===m.b&&o.b===m.a;});});
      var ms=[]; for(var g2=0;g2<count;g2++) ms=ms.concat(robin(names.map(function(_,i){return i;}).filter(function(i){return groups[i]===g2;}),g2,twice));
      var old=t.ms.filter(function(m){return m.s!=null&&at[m.a]!=null&&at[m.b]!=null;});
      [false,true].forEach(function(rev){ms.forEach(function(m){
        if(m.s!=null) return;
        for(var j=0;j<old.length;j++){var o=old[j]; if(at[rev?o.b:o.a]===m.a&&at[rev?o.a:o.b]===m.b){m.s=rev?o.t:o.s;m.t=rev?o.s:o.t;old.splice(j,1);break;}}
      });});
      t.ms=ms; delete t.ko;
    }
  }
  t.name=name; t.n=names; flow(t); save(); draw();
}
function space(v){try{v?localStorage.setItem(S,v):localStorage.removeItem(S);}catch(e){}}
function act(a,v){
  if(a==='fest'){space('fest');el.remove();return;}
  if(a==='league'){space('league');view='home';}
  else if(a==='exit'||a==='switch'){space('');view='start';if(!el.isConnected)document.body.appendChild(el);}
  else if(a==='new'||a==='home') view=a;
  else if(a==='create') return create();
  else if(a==='open'){cur=+v;view='t';tab='m';}
  else if(a==='tab') tab=v;
  else if(a==='score') return score(v);
  else if(a==='ko') return startKo();
  else if(a==='put') return put(v);
  else if(a==='edit') return edit();
  else if(a==='update') return update();
  else if(a==='add'){document.getElementById('elist').insertAdjacentHTML('beforeend',playerRow(-1,'')); document.querySelector('#elist .er:last-child input').focus(); return;}
  else if(a==='clear') return put(v,true);
  else if(a==='share') return share();
  else if(a==='rename'){var n=(prompt('Player name',T().n[v])||'').trim(); if(!n) return; T().n[v]=n; save();}
  else if(a==='del'){if(!confirm('Delete this tournament?')) return; D.splice(cur,1); save(); view='home';}
  else if(a==='backup'){var l=document.createElement('a'); l.href=URL.createObjectURL(new Blob([JSON.stringify(D)],{type:'application/json'})); l.download='winzera-league.json'; l.click(); return;}
  else if(a==='restore'){var f=document.getElementById('lfile'); f.onchange=function(){f.files[0].text().then(function(s){
      try{var x=JSON.parse(s); if(!Array.isArray(x)||!x.every(function(t){return t.name&&t.n&&t.ms;})) throw 0;
        if(confirm('Replace all league tournaments with this backup?')){D=x;save();draw();}}catch(e){alert('Not a league backup file');}});}; f.click(); return;}
  draw();
}
el=document.createElement('div'); el.id='lg';
el.addEventListener('click',function(e){var b=e.target.closest('[data-a]'); if(!b) return; if(b.dataset.a==='drop'){b.parentNode.remove();return;} act(b.dataset.a,b.dataset.v);});
var saved=null; try{saved=localStorage.getItem(S);}catch(e){}
view=saved==='league'?'home':'start';
draw(); if(saved!=='fest') document.body.appendChild(el);
var ls=document.getElementById('loginScreen');
if(ls){var sw=document.createElement('button'); sw.id='lg-switch'; sw.type='button'; sw.textContent='\u21c4 Switch Mode'; sw.onclick=function(){act('switch');}; ls.appendChild(sw);}
window.__lg={robin:robin,seeded:seeded,bracket:bracket,flow:flow,winner:winner};
})();
