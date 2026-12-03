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
const mgEras=['Early career','Breakout','Prime','Veteran'];
const mgTeamKeys=Object.keys(mgTeams);
const mgTeamMap=["Orlando", "Miami", "Nashville", "Charlotte", "Phoenix", "Miami", "Philadelphia", "Washington", "Atlanta", "Toronto", "Phoenix", "Mexico", "Mexico", "Chicago", "Houston", "Philadelphia", "Portland", "Seattle", "Toronto", "Baltimore", "Atlanta", "LasVegas", "NewYork", "NewYork", "SanDiego", "Seattle", "Washington", "Baltimore", "Washington", "SanDiego", "Baltimore", "Nashville", "Seattle", "Seattle", "Orlando", "Mexico", "SanDiego", "Houston", "LasVegas", "Charlotte", "SanDiego", "Orlando", "Charlotte", "Philadelphia", "Phoenix", "Nashville", "Washington", "Portland", "Mexico", "Orlando", "Portland", "Charlotte", "Chicago", "Houston", "Nashville", "Baltimore", "Chicago", "Mexico", "Miami", "Seattle", "NewYork", "Chicago", "LasVegas", "NewYork", "Atlanta", "Atlanta", "Charlotte", "Houston", "Washington", "LasVegas", "Miami", "Portland", "Nashville", "Orlando", "LasVegas", "Philadelphia", "Chicago", "Toronto", "SanDiego", "Miami", "Philadelphia", "Toronto", "NewYork", "Phoenix", "Toronto", "Atlanta", "Phoenix", "Baltimore", "Houston", "Portland"];mgPlayers.forEach((p,i)=>p.team=mgTeamMap[i]);
function mgEraPlayer(p,era){if(!era)return p;let seed=(p.id+1)*7919+(mgEras.indexOf(era)+1)*104729;let rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};let phase=mgEras.indexOf(era),peak=p.id%4;let r=Math.max(60,Math.min(99,p.r-Math.abs(phase-peak)*5+Math.round(rnd()*10-4)));let role=p.role.toLowerCase();let stats={Scoring:Math.min(99,Math.max(45,r+Math.round(rnd()*16-8))),Shooting:Math.min(99,Math.max(40,r-12+( /shoot|3pt|snip|stretch|3-level/.test(role)?12:0)+Math.round(rnd()*18-9))),Defense:Math.min(99,Math.max(40,r-10+(/2-way|clamp|swat|defen/.test(role)?12:0)+Math.round(rnd()*18-9))),Playmaking:Math.min(99,Math.max(35,r-15+(/dime|facilitat|playmak|general/.test(role)?15:0)+Math.round(rnd()*18-9))),Rebounding:Math.min(99,Math.max(35,r-15+(['C','PF'].includes(p.pos)?15:0)+Math.round(rnd()*18-9)))};return {...p,r,era,stats}}
function mgGet(pos){let p=mgPlayers[mg.roster[pos]];return p?mgEraPlayer(p,mg.versions?.[pos]):undefined}
function mgSpin(kind,reroll=false){if(mg.busy||mg.mode!=='random'||mgTeam().length===5)return;if(reroll){if(!mg[kind+'Roll']||!mg[kind])return;mg[kind+'Roll']--}else if(mg[kind]||(kind==='era'&&!mg.team))return;let run=mg,values=kind==='team'?mgTeamKeys.filter(k=>mgPlayers.some(p=>p.team===k&&!Object.values(mg.roster).includes(p.id))):mgEras;let old=mg[kind];if(reroll&&values.length>1)values=values.filter(x=>x!==old);mg.busy=kind;let i=0;function tick(){if(mg!==run||mg.mode!=='random'){run.busy='';return}mg[kind]=values[Math.floor(Math.random()*values.length)];if(++i>=18){mg.busy='';render();return}render();setTimeout(tick,45+i*7)}tick()}
function mgRoulette(){let disabled=mg.busy?'disabled':'';let tile=(k,label,value)=>`<div class="mg-wheel"><small>${label}</small><strong class="${mg.busy===k?'mg-rolling':''}" aria-live="${mg.busy?'off':'polite'}">${esc(value||'Not spun')}</strong><button data-mg="spin:${k}" ${disabled|| (mg[k]||(k==='era'&&!mg.team)?'disabled':'')}>Spin ${label.toLowerCase()}</button><button data-mg="reroll:${k}" ${disabled||(!mg[k]||!mg[k+'Roll']?'disabled':'')}>Reroll · ${mg[k+'Roll']} left</button></div>`;return `<div class="mg-wheels">${tile('team','Team',mgTeams[mg.team])}${tile('era','Era',mg.era)}</div>`}
const mgPos=['PG','SG','SF','PF','C'],mgModes={random:'Random Draft',three:'Pick Three',cap:'Salary Cap'};let mg={mode:'',roster:{},offers:[],results:[],slot:'PG'},mgHistory=[];try{mgHistory=JSON.parse(localStorage.getItem('pm82history')||'[]')}catch{};const mgCost=p=>p.r-70;function mgOffer(){let pool=mgPlayers.filter(p=>!Object.values(mg.roster).includes(p.id));mg.offers=[];for(let i=0;i<(mg.mode==='three'?3:1);i++)mg.offers.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0].id)}function mgStart(mode){mg={mode,roster:{},offers:[],results:[],slot:'PG',versions:{},team:'',era:'',teamRoll:1,eraRoll:1,busy:''};mgOffer()}function mgTeam(){return mgPos.map(mgGet).filter(Boolean)}function mgPower(){let t=mgTeam(),fit=mgPos.filter(pos=>mgPlayers[mg.roster[pos]]?.pos===pos).length;let roles=t.map(p=>p.role.toLowerCase()).join(' ');let balance=['shoot|3pt|snip|stretch|3-level','defen|2-way|clamp|swat','dime|facilitat|playmak|general','board|glass|paint|rim'].filter(s=>new RegExp(s).test(roles)).length;return t.reduce((s,p)=>s+(p.stats?(p.r*.65+Object.values(p.stats).reduce((a,b)=>a+b,0)/5*.35):p.r),0)/5+(fit-5)*2+balance*1.5}function mgSim(n){if(mgTeam().length!==5)return;while(n--&&mg.results.length<82){let opp=76+Math.random()*17,prob=1/(1+Math.exp(-(mgPower()-opp)/5));mg.results.push(Math.random()<prob)}if(mg.results.length===82){mgHistory.unshift({mode:mg.mode,w:mg.results.filter(Boolean).length,team:mgTeam().map(p=>p.name)});mgHistory=mgHistory.slice(0,50);try{localStorage.setItem('pm82history',JSON.stringify(mgHistory))}catch{}}}function mgPage(){let t=mgTeam(),w=mg.results.filter(Boolean).length,spent=t.reduce((s,p)=>s+mgCost(p),0);let history=mgHistory.length?`<details class="panel"><summary>Season history · ${mgHistory.length} runs</summary>${mgHistory.map(h=>`<p>${esc(mgModes[h.mode])} · <b>${h.w}–${82-h.w}</b> · ${esc(h.team.join(', '))}</p>`).join('')}</details>`:'';if(!mg.mode)return panel('Road to 82–0',`<p class="sub">Draft five players and chase an undefeated simulated season.</p><div class="mg-grid">${Object.entries(mgModes).map(([k,v])=>`<button data-mg="start:${k}"><strong>${v}</strong><small>${{random:'Spin a team and career era each round',three:'Choose one of three offers',cap:'Build a five within 95 credits'}[k]}</small></button>`).join('')}</div>`)+history;let slots=mgPos.map(pos=>{let p=mgGet(pos);return `<button data-mg="slot:${pos}" class="${mg.slot===pos?'mg-selected':''}" ${mg.results.length?'disabled':''}><small>${pos}</small><strong>${p?esc(p.name):'Empty slot'}</strong><small>${p?p.r+' OVR · '+p.pos+(p.era?' · '+p.era:''):''}</small></button>`}).join('');let pool=mg.mode==='cap'?mgPlayers.filter(p=>p.pos===mg.slot&&!Object.values(mg.roster).includes(p.id)):mg.mode==='random'?(mg.team&&mg.era&&!mg.busy?mgPlayers.filter(p=>p.team===mg.team&&!Object.values(mg.roster).includes(p.id)).map(p=>mgEraPlayer(p,mg.era)):[]):mg.offers.map(i=>mgPlayers[i]);return `<button data-mg="menu">← Back to Minigames</button>`+panel(mgModes[mg.mode],`<div class="mg-score"><strong>${w}–${mg.results.length-w}</strong><span>${82-mg.results.length} games remaining</span></div><div class="mg-grid mg-roster">${slots}</div>${mg.mode==='cap'?`<p>Budget: ${spent} / 95 credits</p>`:''}${t.length===5?`<p>Team strength: ${mgPower().toFixed(1)} · estimated</p><div class="actions"><button data-mg="sim:1" ${mg.results.length===82?'disabled':''}>Simulate next game</button><button class="primary" data-mg="sim:82" ${mg.results.length===82?'disabled':''}>Simulate season</button></div><div class="mg-results">${mg.results.map((v,i)=>`<span title="Game ${i+1}">${v?'W':'L'}</span>`).join('')}</div>`:`<p class="sub">Select an empty position, then draft a player. ${mg.mode==='cap'?'Select an occupied position to replace its player.':''}</p>${mg.mode==='random'?mgRoulette():''}<div class="mg-grid">${pool.map(p=>`<button data-mg="pick:${p.id}" ${mg.mode==='cap'&&spent-(mgPlayers[mg.roster[mg.slot]]?mgCost(mgPlayers[mg.roster[mg.slot]]):0)+mgCost(p)>95?'disabled':''}><b>${p.r} OVR · ${p.pos}</b><strong>${esc(p.name)}</strong><small>${esc(p.role)}${p.stats?'<br>'+Object.entries(p.stats).map(([k,v])=>k+' '+v).join(' · '):''}${mg.mode==='cap'?' · '+mgCost(p)+' credits':''}</small></button>`).join('')}</div>`}<p class="sub">Unofficial simulation based on overall ratings, position fit and archetype keywords. Career-era ratings and attributes are fictional estimates, not actual game attributes.</p><button data-mg="restart">Restart draft</button>`)+history}document.addEventListener('click',e=>{let b=e.target.closest('[data-mg]');if(!b||b.disabled)return;let [a,v]=b.dataset.mg.split(':');if(a==='spin'||a==='reroll'){mgSpin(v,a==='reroll');return}if(mg.busy)return;if(a==='start')mgStart(v);if(a==='menu')mg.mode='';if(a==='restart')mgStart(mg.mode);if(a==='slot'&&!mg.results.length&&(mg.mode==='cap'||mg.roster[v]===undefined))mg.slot=v;if(a==='pick'&&!mg.results.length){let p=mgPlayers[+v];if(!p||Object.values(mg.roster).includes(p.id))return;if(mg.mode==='random'){if(!mg.team||!mg.era||p.team!==mg.team)return;mg.versions[mg.slot]=mg.era;mg.team='';mg.era=''}mg.roster[mg.slot]=p.id;mg.slot=mgPos.find(x=>mg.roster[x]===undefined)||mg.slot;mgOffer()}if(a==='sim')mgSim(+v);render()});
