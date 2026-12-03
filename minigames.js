const mgPlayers=`Demarcus Jackson|99|SF|2-Way Offensive Threat
Jordan Dawson|98|SG|2-Way Scoring Machine
Zarr Chef|98|PG|3PT Assassin
Damion Douglas|97|SF|All-Around Magician
Gerald Black|97|C|2-Way Wrecking Force of Nature
Jermone Redman|97|C|Swatting Paint Bully
Jorge Baker|97|PF|Mr. Two Way
Mitchell Rivers|97|SG|Facilitating Iso Savant
Morris Geezer|97|C|Glass-Cleaning 3-Level Maestro
Phoenix Cooper|97|SF|2-Way Midrange Reaper
Donovan James|96|PG|Thieving Floor-General
Trevor Newman|96|C|Snatching Anomaly
Dacosta Campbell|95|PG|3-Level Ankle Bully
Davis Smoke|95|PF|Artillery-Striking Bully
Lorenzo Quinn|95|PG|2-Way Dime Dishing Athlete
Moe Frank|95|C|All-Around Paint Bully
Rudy Justice|95|SF|2-Way Silky Scorer
Vasska Doubek|95|C|3-Level Post Visionary
Kyle Yard|94|PF|Inside-The-Arc Shot Swatter
Nick Vermons|94|PG|Crafty Offensive General
Owen Jackville|94|SF|2-Way 3-Level Shot Creator
Taymari Kame|94|PG|2-Way Middy Rim Racer
Zachary Mayback Jr.|94|SG|2-Way 3-Level High Flyer
James Marion Jr.|93|PG|Point-Fading Perimeter Phenom
Harrison Maxwell|91|PG|2-Way Physical Dime-Dropper
Thatcher Campbell|91|SG|Scoring Phenom
Bud Black|89|C|Paint Punisher
Miller Shamus|89|C|2-Way Rim-Reaping Board Hunter
RJ Buck|89|PF|Diming 3-Level Powerhouse
Brandon Vassel|88|C|Post-Scoring Stretch Cleaner
Duke Kupp|88|PF|Automatic Point Forward
Mickey Yard|88|C|Rim Rocker
James Faheem|87|PG|Silky Iso Guard
Kai Mann|87|PF|Swatting Post Creator
Louis Sontos|87|C|Sharpshooting Break Starter
Philip Conner Jr.|87|SF|Athletic 3PT Trigger
Camilo Simon|86|SG|Ball-Hawking 3PT Facilitator
Gabe Waggins|86|SG|Tough Bucket
Jaylen Mont|86|SF|Physical 3 & D Sniper
Kennedy Jones|86|C|2-Way 3-Level Scorer
Ramone Sawheel|86|SF|Shot-Erasing Lob Threat
Cameron Romy|85|PG|Offensive Specialist
Georgie Martinez|85|SG|3 & D Two Guard
Jack Abbate|85|SG|Sharpshooting PlaySlash
Jacob Underwood|85|SG|Pesty 3PT Hunter
Jamal Shumpert|85|PF|Triple-Double Threat
Jaymari Lamb|85|SF|2-Way 3-Level Threat
Keith Breeks|85|PF|Glass Cleaning 3PT Gunner
Troy Seasgrove|85|PF|Hustling Ball-Hawk
Laylo Christian|84|PF|The Sharpshooter
Liam Karton|84|C|Stretch Anchor
Marvin Gray|84|PG|Facilitating Midrange Maestro
Silas Mcdaniels|84|C|Versatile Lockdown
Anthony Chandler|83|C|Silky Stretch
Fernandez Meo|83|SG|2-Way Shot-Erasing Sharpshooter
Frankie Mann|83|SF|Mid-Post Streaky Shooter
Grady Max|83|PG|Playmaking 3PT-Threat
James Gardner|83|SG|Crafty 3PT Sniper
Lamar Christian|83|SF|Hustling 3 & D
Maks Cane|83|SF|High-Flying Clamp Thief
Vince Marrick|83|PF|Lock & Board Four
Xzavier James|83|SF|Acrobatic Shot-Creator
Karmit James|82|C|Snagging Post Powerhouse
Rory Moonay|82|C|Bulldozing Putback Pro
Ryan Mordel|82|PG|2-Way Blow-By Bully
Howard Larson|81|PF|2-Way Sniping Board Hunter
Akane Ito|80|PF|3PT Defensive Menace
Amoi Odean|80|PF|Versatile Midrange Maestro
George Gankins|80|PG|Clamp Chamber
Patrick Vongrove|80|SG|Crafty Walking Bucket
Dae Lee|79|PF|Catch & Pop Ace
Greg Montana|79|PG|Sharpshooting Hustler
Kyle Dumont|79|SF|Perimeter Lurker
Marcus Todd|79|SG|Gritty Defensive Engine
Matthew Franks|79|PF|2-Way Point Four Creator
Terry Bouknight|79|PG|2-Way Diming Sniper
Tim Weather|79|SG|Mr. Automatic
Trent Cameron|79|SG|3 & D Dime Dropper
Gee Manning|78|PF|Swatting Board Bully
Kormeez Fargo|78|PG|Blowby Distributor
Brian Channing|77|SF|Ball-Hawking PlaySlash
Donovan Red|77|PG|Crafty Iso Guard
Edik Gorwell|77|SF|2-Way Off-Screen Shooter
Lamar Bailey|77|PF|Swats & Shots
Myles Vorker|77|C|Midrange Pick & Pop Crasher
Tyler Newmen|77|SG|Sharpshooting Ball Hawk
Edward Jenning|75|SF|2-Way Power Dunker
Gerald Jackson|74|SG|2-Way Speedy Finisher
John McCoy|74|SF|Drive & Rise Powerhouse
Jamiel London|73|SG|Defensive Dime Dropper`.split('\n').map((s,i)=>{let [name,r,pos,role]=s.split('|');return {id:i,name,r:+r,pos,role}});
const mgTeams={Orlando:'Orlando Supernovas',Miami:'Miami Beach Kings',Nashville:'Nashville Anthem',Charlotte:'Charlotte Empire',Phoenix:'Phoenix Power',Philadelphia:'Philadelphia Glory',Washington:'Washington Volt',Atlanta:'Atlanta Breeze',Toronto:'Toronto Terror',Mexico:'Mexico City Aztecs',Chicago:'Chicago Aces',Houston:'Houston Hustle',Portland:'Portland Vipers',Seattle:'Seattle Reign',Baltimore:'Baltimore Nighthawks',LasVegas:'Las Vegas Thrill',NewYork:'New York Knights',SanDiego:'San Diego Storm'};
const mgTeamKeys=Object.keys(mgTeams);
const mgTeamMap=["Orlando", "Miami", "Nashville", "Charlotte", "Phoenix", "Miami", "Philadelphia", "Washington", "Atlanta", "Toronto", "Phoenix", "Mexico", "Mexico", "Chicago", "Houston", "Philadelphia", "Portland", "Seattle", "Toronto", "Baltimore", "Atlanta", "LasVegas", "NewYork", "NewYork", "SanDiego", "Seattle", "Washington", "Baltimore", "Washington", "SanDiego", "Baltimore", "Nashville", "Seattle", "Seattle", "Orlando", "Mexico", "SanDiego", "Houston", "LasVegas", "Charlotte", "SanDiego", "Orlando", "Charlotte", "Philadelphia", "Phoenix", "Nashville", "Washington", "Portland", "Mexico", "Orlando", "Portland", "Charlotte", "Chicago", "Houston", "Nashville", "Baltimore", "Chicago", "Mexico", "Miami", "Seattle", "NewYork", "Chicago", "LasVegas", "NewYork", "Atlanta", "Atlanta", "Charlotte", "Houston", "Washington", "LasVegas", "Miami", "Portland", "Nashville", "Orlando", "LasVegas", "Philadelphia", "Chicago", "Toronto", "SanDiego", "Miami", "Philadelphia", "Toronto", "NewYork", "Phoenix", "Toronto", "Atlanta", "Phoenix", "Baltimore", "Houston", "Portland"];mgPlayers.forEach((p,i)=>p.team=mgTeamMap[i]);
const mgSecondaryOverrides={"Demarcus Jackson": "SG", "Jordan Dawson": "PG", "Zarr Chef": "SG", "Damion Douglas": "PF", "Gerald Black": "PF", "Jermone Redman": "PF", "Jorge Baker": "SF", "Mitchell Rivers": "PG", "Phoenix Cooper": "PF", "Lorenzo Quinn": "SG", "Harrison Maxwell": "SG", "James Marion Jr.": "SG", "Georgie Martinez": "SF", "Fernandez Meo": "SF", "Trent Cameron": "SF"};
for(const p of mgPlayers){let role=p.role.toLowerCase();p.secondary=mgSecondaryOverrides[p.name]||({PG:'SG',SG:/dime|facilitat|playmak|iso|general/.test(role)?'PG':'SF',SF:/paint|post|power|lob|board/.test(role)?'PF':'SG',PF:/point forward|perimeter|playmak/.test(role)?'SF':'C',C:'PF'}[p.pos]);if(p.secondary===p.pos)p.secondary=({PG:'SG',SG:'PG',SF:'PF',PF:'C',C:'PF'})[p.pos]}
// Exclusive team: only obtainable through Random Draft team spins.
mgTeams.AllStars='Practical All-Stars';
const mgRareOdds=.01;
const mgRareRoster=[
['Patel Curry',110,'PG','SG','Limitless Half-Court 3PT Nuclear Sniper',43.2,4.8,12.4,2.8,.4,79,76,99],
['Vecolt',118,'SG','PG','Unstoppable 3-Level Bucket Apocalypse',58.8,6.4,8.1,3.4,1.1,82,68,98],
["6’8 WittyB Demigod",115,'SF','PF','5-Way Triple-Double Everything Demigod',45.6,15.3,14.2,4.2,3.8,81,65,97],
['Max Potential Duke Cupp',114,'PF','C','Limitless Stretch Rim-Erasing Fortress',37.8,17.2,5.5,2.6,7.1,80,73,96],
['Baby Shaq',120,'C','PF','Paint-Only 50-25 Glass-Crushing Titan',50.4,25.7,4.8,1.5,6.2,83,0,58]
];
for(const [name,r,pos,secondary,role,...values] of mgRareRoster){mgPlayers.push({id:mgPlayers.length,name,r,pos,secondary,role,team:'AllStars',rare:true,averages:Object.fromEntries(['PTS','REB','AST','STL','BLK','FG%','3P%','FT%'].map((k,i)=>[k,i>=5?values[i]+'%':values[i].toFixed(1)]))})}
// Fictional full-length season averages, stable by player ID.
function mgAverages(p){if(p.rare)return p.averages;const role=p.role.toLowerCase(),big=['PF','C'].includes(p.pos),guard=p.pos==='PG',q=(p.r-73)/26;const has=re=>re.test(role)?1:0;const noise=k=>((Math.imul(p.id+17,2654435761+k*7919)>>>0)%1000)/1000-.5;const f=(x,k)=>Math.max(0,x+noise(k)*1.2).toFixed(1);return {'PTS':f(5+20*q+5*has(/scor|bucket|offens|3-level|iso|sharpshoot|reaper/),1),'REB':f((big?5:2)+q*(big?6:3)+3*has(/board|glass|snag|rebound/),2),'AST':f((guard?4:1.3)+q*(guard?5:3)+3*has(/dime|facilitat|playmak|general|distribut/),3),'STL':f(.5+q*1+.8*has(/thiev|hawk|clamp|2-way|defen/),4),'BLK':f((big?.8:.2)+q*(big?1.3:.5)+1.2*has(/swat|rim|shot-erasing|anchor/),5),'FG%':Math.round(42+q*15+5*has(/paint|post|rim|finisher/)+noise(6)*6)+'%','3P%':Math.round(23+q*12+9*has(/3pt|snip|sharpshoot|stretch|3-level|3 & d/)+noise(7)*8)+'%','FT%':Math.round(62+q*20+5*has(/shoot|scor|snip/)+noise(8)*8)+'%'}}
function mgAverageCard(p){return `<span class="mg-avg-label">Season averages</span><span class="mg-averages">${Object.entries(mgAverages(p)).map(([k,v])=>`<span><strong>${v}</strong><small>${k}</small></span>`).join('')}</span>`}
function mgEligible(p,pos){return !!p&&(p.pos===pos||p.secondary===pos)}
function mgOpenFit(p){return mgPos.some(pos=>mg.roster[pos]===undefined&&mgEligible(p,pos))}
// Check that remaining roster slots can still be filled by distinct available players.
function mgCanPick(p,pos){if(!mgEligible(p,pos))return false;let slots=mgPos.filter(x=>x!==pos&&mg.roster[x]===undefined);let used=new Set([...Object.values(mg.roster),p.id]);function fill(i){if(i===slots.length)return true;for(const q of mgPlayers){if(q.rare||used.has(q.id)||!mgEligible(q,slots[i]))continue;used.add(q.id);if(fill(i+1))return true;used.delete(q.id)}return false}return fill(0)}
function mgAvailable(p){return !Object.values(mg.roster).includes(p.id)&&!mgTeam().some(q=>q.name===p.name)}
function mgGet(pos){return mgPlayers[mg.roster[pos]]}
function mgSpin(reroll=false){if(mg.busy||mg.mode!=='random'||mgTeam().length===5|| (reroll?(!mg.teamRoll||!mg.team):!!mg.team))return;let values=mgTeamKeys.filter(k=>mgPlayers.some(p=>p.team===k&&mgAvailable(p)&&mgOpenFit(p)));if(reroll)values=values.filter(k=>k!==mg.team);if(!values.length)return;if(reroll)mg.teamRoll--;let run=mg,previous=mg.team;mg.busy=true;let i=0;function tick(){if(mg!==run||mg.mode!=='random')return;mg.team=values[Math.floor(Math.random()*values.length)];if(++i>=16){if((!reroll||previous!=='AllStars')&&Math.random()<mgRareOdds&&mgPlayers.some(p=>p.rare&&mgAvailable(p)&&mgOpenFit(p)))mg.team='AllStars';mg.busy=false;render();if(mg.team==='AllStars')mgCelebration();return}render();setTimeout(tick,35+i*7)}tick()}
function mgRoulette(){const rare=mg.team==='AllStars'&&!mg.busy;return `<section class="mg-roulette ${rare?'mg-rare-reveal':''}">${rare?'<div class="mg-rare-banner" role="status">✦ SECRET TEAM DISCOVERED · 1% CHANCE</div>':''}<div class="mg-wheel-label">TEAM ROULETTE <span>ROUND ${mgTeam().length+1} / 5</span></div><strong class="mg-team-name ${mg.busy?'mg-rolling':''}">${esc(mgTeams[mg.team]||'Ready to spin')}</strong><div class="mg-wheel-actions"><button class="primary" data-mg="spin" ${mg.busy||mg.team?'disabled':''}>${mg.busy?'Spinning…':mg.team?'Team selected':'Spin team'}</button><button data-mg="reroll" ${mg.busy||!mg.team||!mg.teamRoll?'disabled':''}>↻ Reroll · ${mg.teamRoll} left</button></div></section>`}
const mgPos=['PG','SG','SF','PF','C'],mgModes={random:'Random Draft'};let mg={mode:'',roster:{},offers:[],results:[],slot:'PG'},mgHistory=[];try{mgHistory=JSON.parse(localStorage.getItem('pm82history')||'[]')}catch{};const mgCost=p=>p.r-70;function mgOffer(){let pool=mgPlayers.filter(p=>!p.rare&&mgAvailable(p)&&mgOpenFit(p));mg.offers=[];for(let i=0;i<Math.min(pool.length+mg.offers.length,(mg.mode==='three'?3:1));i++)mg.offers.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0].id)}function mgStart(mode){mg={mode,roster:{},offers:[],results:[],slot:'PG',versions:{},team:'',teamRoll:1,busy:''};mgOffer()}function mgTeam(){return mgPos.map(mgGet).filter(Boolean)}function mgPower(){let t=mgTeam(),fit=mgPos.filter(pos=>mgPlayers[mg.roster[pos]]?.pos===pos).length;let roles=t.map(p=>p.role.toLowerCase()).join(' ');let balance=['shoot|3pt|snip|stretch|3-level','defen|2-way|clamp|swat','dime|facilitat|playmak|general','board|glass|paint|rim'].filter(s=>new RegExp(s).test(roles)).length;return t.reduce((s,p)=>s+(p.stats?(p.r*.65+Object.values(p.stats).reduce((a,b)=>a+b,0)/5*.35):p.r),0)/5+(fit-5)*0.5+balance*1.5}function mgSim(n){if(mgTeam().length!==5)return;while(n--&&mg.results.length<82){let opp=76+Math.random()*17,prob=1/(1+Math.exp(-(mgPower()-opp)/5));mg.results.push(Math.random()<prob)}if(mg.results.length===82){mgHistory.unshift({mode:mg.mode,w:mg.results.filter(Boolean).length,team:mgTeam().map(p=>p.name)});mgHistory=mgHistory.slice(0,50);try{localStorage.setItem('pm82history',JSON.stringify(mgHistory))}catch{}}}function mgMove(to){const from=mg.moveFrom;if(!from||from===to)return false;const a=mgGet(from),b=mgGet(to);if(!mgEligible(a,to)||(b&&!mgEligible(b,from)))return false;const id=mg.roster[from],other=mg.roster[to],era=mg.versions[from],otherEra=mg.versions[to];mg.roster[to]=id;mg.versions[to]=era;if(b){mg.roster[from]=other;mg.versions[from]=otherEra}else{delete mg.roster[from];delete mg.versions[from]}mg.moveFrom='';mg.slot=mgPos.find(x=>mg.roster[x]===undefined)||to;return true}function mgPage(){let t=mgTeam(),w=mg.results.filter(Boolean).length,spent=t.reduce((s,p)=>s+mgCost(p),0);let history=mgHistory.length?`<details class="panel"><summary>Season history · ${mgHistory.length} runs</summary>${mgHistory.map(h=>`<p>${esc(mgModes[h.mode]||({three:'Pick Three',cap:'Salary Cap'}[h.mode])||'Legacy draft')} · <b>${h.w}–${82-h.w}</b> · ${esc(h.team.join(', '))}</p>`).join('')}</details>`:'';if(!mg.mode)return panel('Road to 82–0',`<p class="sub">Draft five players and chase an undefeated simulated season.</p><div class="mg-grid">${Object.entries(mgModes).map(([k,v])=>`<button data-mg="start:${k}"><strong>${v}</strong><small>${{random:'Spin a team and draft an eligible player',three:'Choose one of three offers',cap:'Build a five within 95 credits'}[k]}</small></button>`).join('')}</div>`)+history;let slots=mgPos.map(pos=>{let p=mgGet(pos);return `<button data-mg="slot:${pos}" ${p&&!mg.results.length?'data-mg-drag="true"':''} class="${(mg.moveFrom?mg.moveFrom===pos:mg.slot===pos)?'mg-selected':''}" ${mg.results.length||mg.moveFrom&&mg.moveFrom!==pos&&(!mgEligible(mgGet(mg.moveFrom),pos)||(p&&!mgEligible(p,mg.moveFrom)))?'disabled':''}><small>${pos}</small><strong>${p?esc(p.name):'Empty slot'}</strong><small>${p?p.r+' OVR · '+p.pos+'/'+p.secondary:''}</small></button>`}).join('');let pool=mg.mode==='cap'?mgPlayers.filter(p=>!p.rare&&mgEligible(p,mg.slot)&&!Object.values(mg.roster).includes(p.id)):mg.mode==='random'?(mg.team&&!mg.busy?mgPlayers.filter(p=>p.team===mg.team):[]):mg.offers.map(i=>mgPlayers[i]);return `<button class="mg-back" data-mg="menu">← Back to Minigames</button>`+panel(mgModes[mg.mode],`<div class="mg-score"><strong>${w}–${mg.results.length-w}</strong><span>${82-mg.results.length} games remaining</span></div><div class="mg-grid mg-roster">${slots}</div>${!mg.results.length&&t.length?`<p class="sub mg-drag-hint">Drag a drafted player to an eligible position to move or swap.</p>`:''}${mg.mode==='cap'?`<p>Budget: ${spent} / 95 credits</p>`:''}${t.length===5?`<p>Team strength: ${mgPower().toFixed(1)} · estimated</p><div class="actions"><button data-mg="sim:1" ${mg.results.length===82?'disabled':''}>Simulate next game</button><button class="primary" data-mg="sim:82" ${mg.results.length===82?'disabled':''}>Simulate season</button></div><div class="mg-results">${mg.results.map((v,i)=>`<span title="Game ${i+1}">${v?'W':'L'}</span>`).join('')}</div>`:`<p class="sub">Select an eligible position, then draft a player. Players can only fill their primary or secondary position. ${mg.mode==='cap'?'Select an occupied position to replace its player.':''}</p>${mg.mode==='random'?mgRoulette():''}${pool.length?`<h3 class="mg-pool-title">Available players <small>${pool.length}</small></h3>`:''}<div class="mg-grid mg-pool">${pool.map(p=>`<button class="${p.rare?'mg-rare-player':''}" data-mg="pick:${p.id}" ${(!mgAvailable(p)||!mgCanPick(p,mg.slot)||mg.mode==='cap'&&spent-(mgPlayers[mg.roster[mg.slot]]?mgCost(mgPlayers[mg.roster[mg.slot]]):0)+mgCost(p)>95)?'disabled':''}><b>${p.r} OVR · ${p.pos}/${p.secondary}</b><strong>${esc(p.name)}</strong><small>${esc(p.role)}${!mgAvailable(p)?' · Already drafted':!mgEligible(p,mg.slot)?' · Ineligible for selected position':''}${mg.mode==='cap'?' · '+mgCost(p)+' credits':''}</small>${mgAverageCard(p)}</button>`).join('')}</div>`}<p class="sub">Unofficial simulation based on overall ratings, position fit and archetype keywords. Uses the original Practical Basketball roster plus a secret cameo team. Season averages are fictional full-length game statistics, not recorded stats.</p><button class="mg-restart" data-mg="restart">Restart draft</button>`)+history}document.addEventListener('click',e=>{let b=e.target.closest('[data-mg]');if(!b||b.disabled)return;if(mgSuppressClick&&b.dataset.mg.startsWith('slot:'))return;let [a,v]=b.dataset.mg.split(':');if(a==='spin'||a==='reroll'){mgSpin(a==='reroll');return}if(mg.busy)return;if(a==='start'&&v==='random')mgStart(v);if(a==='menu')mg.mode='';if(a==='restart')mgStart(mg.mode);if(a==='slot'&&!mg.results.length){if(mg.mode==='cap'||mg.roster[v]===undefined)mg.slot=v;}if(a==='pick'&&!mg.results.length&&!mg.moving){let p=mgPlayers[+v];if(!p||(p.rare&&(mg.mode!=='random'||mg.team!=='AllStars'))||Object.values(mg.roster).includes(p.id)||!mgCanPick(p,mg.slot))return;if(mg.mode==='three'&&!mg.offers.includes(p.id))return;if(mg.mode==='cap'&&(mgTeam().reduce((s,q)=>s+mgCost(q),0)-(mgGet(mg.slot)?mgCost(mgGet(mg.slot)):0)+mgCost(p)>95))return;if(mg.mode==='random'){if(!mg.team||p.team!==mg.team||!mgAvailable(p))return;mg.team=''}mg.roster[mg.slot]=p.id;mg.slot=mgPos.find(x=>mg.roster[x]===undefined)||mg.slot;mgOffer()}if(a==='sim'){mg.moving=false;mg.moveFrom='';mgSim(+v)};render()});

// Pointer-based dragging works with mouse, touch and pen without a separate mode.
let mgDrag=null,mgSuppressClick=false;
function mgDropLegal(from,to){return from!==to&&mgEligible(mgGet(from),to)&&(!mgGet(to)||mgEligible(mgGet(to),from))}
function mgDragTarget(e){return document.elementFromPoint(e.clientX,e.clientY)?.closest('.mg-roster [data-mg]')}
document.addEventListener('pointerdown',e=>{const el=e.target.closest('[data-mg-drag]');if(!el||mg.busy||mg.results.length||e.button!==0)return;mgDrag={id:e.pointerId,from:el.dataset.mg.split(':')[1],x:e.clientX,y:e.clientY,el,active:false};});
document.addEventListener('pointermove',e=>{const d=mgDrag;if(!d||d.id!==e.pointerId)return;if(!d.active&&Math.hypot(e.clientX-d.x,e.clientY-d.y)<7)return;if(!d.active){d.active=true;d.el.classList.add('mg-drag-source');d.ghost=d.el.cloneNode(true);d.ghost.removeAttribute('data-mg');d.ghost.className='mg-drag-ghost';d.ghost.style.width=d.el.offsetWidth+'px';document.body.append(d.ghost);document.querySelectorAll('.mg-roster [data-mg]').forEach(el=>{if(mgDropLegal(d.from,el.dataset.mg.split(':')[1]))el.classList.add('mg-drop-ok')})}e.preventDefault();d.ghost.style.left=e.clientX+12+'px';d.ghost.style.top=e.clientY+12+'px';document.querySelectorAll('.mg-drop-hover').forEach(el=>el.classList.remove('mg-drop-hover'));const target=mgDragTarget(e);if(target?.classList.contains('mg-drop-ok'))target.classList.add('mg-drop-hover');},{passive:false});
function mgEndDrag(e,cancel=false){const d=mgDrag;if(!d||d.id!==e.pointerId)return;mgDrag=null;if(!d.active)return;const target=cancel?null:mgDragTarget(e);const to=target?.dataset.mg.split(':')[1];d.ghost?.remove();document.querySelectorAll('.mg-drag-source,.mg-drop-ok,.mg-drop-hover').forEach(el=>el.classList.remove('mg-drag-source','mg-drop-ok','mg-drop-hover'));mgSuppressClick=true;setTimeout(()=>mgSuppressClick=false,350);if(to&&mgDropLegal(d.from,to)&&!mg.results.length&&!mg.busy){mg.moveFrom=d.from;mgMove(to);render()}}
document.addEventListener('pointerup',e=>mgEndDrag(e));document.addEventListener('pointercancel',e=>mgEndDrag(e,true));

function mgCelebration(){if(document.body.dataset.page!=='minigames')return;document.querySelector('.mg-celebration')?.remove();const el=document.createElement('div');el.className='mg-celebration';el.setAttribute('role','dialog');el.setAttribute('aria-label','Practical All-Stars discovered');el.innerHTML=`<div class="mg-rays" aria-hidden="true"></div><div class="mg-ring" aria-hidden="true"></div>${Array.from({length:36},(_,i)=>`<i class="mg-spark" style="--angle:${i*137.5}deg;--distance:${90+i%7*38}px;--delay:${i%6*45}ms" aria-hidden="true"></i>`).join('')}<div class="mg-celebration-copy"><small>EXCLUSIVE TEAM DISCOVERED</small><h2>PRACTICAL<br>ALL-STARS</h2><p>Five legendary players</p><div class="mg-celebration-roster">${mgPlayers.filter(p=>p.rare).map((p,i)=>`<span style="--delay:${i*100}ms"><b>${p.r}</b><small>${p.pos}</small></span>`).join('')}</div><button type="button">Continue to draft</button></div>`;document.body.append(el);const close=()=>{el.remove();document.removeEventListener('keydown',key)};const key=e=>{if(e.key==='Escape')close()};el.querySelector('button').addEventListener('click',close);document.addEventListener('keydown',key);el.querySelector('button').focus()}
