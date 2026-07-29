const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];const WA='919929562585';
const images={
strength:'https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=2200',
boxing:'https://images.pexels.com/photos/4761792/pexels-photo-4761792.jpeg?auto=compress&cs=tinysrgb&w=2200',
yoga:'https://images.pexels.com/photos/3823039/pexels-photo-3823039.jpeg?auto=compress&cs=tinysrgb&w=2200',
running:'https://images.pexels.com/photos/2402777/pexels-photo-2402777.jpeg?auto=compress&cs=tinysrgb&w=2200',
female:'https://images.pexels.com/photos/3764014/pexels-photo-3764014.jpeg?auto=compress&cs=tinysrgb&w=2200',
gym:'https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?auto=compress&cs=tinysrgb&w=2200',
mobility:'https://images.pexels.com/photos/3823063/pexels-photo-3823063.jpeg?auto=compress&cs=tinysrgb&w=2200',
group:'https://images.pexels.com/photos/414029/pexels-photo-414029.jpeg?auto=compress&cs=tinysrgb&w=2200',
trainer:'https://images.pexels.com/photos/6455784/pexels-photo-6455784.jpeg?auto=compress&cs=tinysrgb&w=2200',
wellness:'https://images.pexels.com/photos/4056723/pexels-photo-4056723.jpeg?auto=compress&cs=tinysrgb&w=2200'
};
const colors=[{name:'Flame',hex:'#e75b3b'},{name:'Lime',hex:'#9ac441'},{name:'Blue',hex:'#3f7fe0'},{name:'Violet',hex:'#8355d8'},{name:'Teal',hex:'#249b91'},{name:'Amber',hex:'#d6972f'},{name:'Rose',hex:'#cb5874'},{name:'Slate',hex:'#687786'}];
const texts=[
{name:'Purpose',k:'Strength · Mobility · Coaching',t:'Train With Purpose.',p:'Simple coaching, steady progress, stronger habits.'},
{name:'Strength',k:'Strength · Technique · Progress',t:'Build Strength That Lasts.',p:'Better movement, clear progression and smart recovery.'},
{name:'Energy',k:'Group Training · Daily Momentum',t:'Bring More Energy to the Week.',p:'Structured classes with coaching and community.'},
{name:'Yoga',k:'Yoga · Mobility · Breath',t:'Move Better. Feel Better.',p:'Mobility and recovery without the noise.'},
{name:'Boxing',k:'Boxing · Conditioning · Focus',t:'Train Sharp. Move Fast.',p:'Conditioning built around skill and control.'},
{name:'Personal',k:'1-to-1 Coaching',t:'A Plan Built Around You.',p:'Focused support for your schedule and goals.'},
{name:'Wellness',k:'Fitness · Recovery · Balance',t:'Stronger Without Burning Out.',p:'Training that respects recovery and real life.'}
];
const heroStyles=[
{name:'Power Frame',className:'hero-01',photo:images.strength,color:'#e75b3b',text:0},
{name:'Group Energy',className:'hero-02',photo:images.group,color:'#9ac441',text:2},
{name:'Boxing Focus',className:'hero-03',photo:images.boxing,color:'#d6972f',text:4},
{name:'Athlete Edge',className:'hero-04',photo:images.female,color:'#cb5874',text:1},
{name:'Ivory Yoga',className:'hero-05',photo:images.yoga,color:'#249b91',text:3},
{name:'Coach Glass',className:'hero-06',photo:images.trainer,color:'#8355d8',text:5},
{name:'Morning Run',className:'hero-07',photo:images.running,color:'#3f7fe0',text:2},
{name:'Mobility Flow',className:'hero-08',photo:images.mobility,color:'#249b91',text:3},
{name:'Gym Cinema',className:'hero-09',photo:images.gym,color:'#e75b3b',text:1},
{name:'Recovery Light',className:'hero-10',photo:images.wellness,color:'#687786',text:6}
];
const programs=[
{name:'Strength Foundations',image:images.strength,desc:'Technique, progression and full-body strength for beginners.'},
{name:'Personal Training',image:images.trainer,desc:'One-to-one coaching around goals, schedule and ability.'},
{name:'Yoga & Mobility',image:images.yoga,desc:'Movement quality, flexibility, breathing and recovery.'},
{name:'Boxing Conditioning',image:images.boxing,desc:'Skill-based conditioning with progressive intensity.'}
];
const schedule={
Monday:[['6:30 AM','Strength','45 min','Coach A'],['7:30 AM','Mobility','40 min','Coach B'],['6:00 PM','Boxing','50 min','Coach C']],
Tuesday:[['6:30 AM','Yoga','50 min','Coach B'],['7:30 AM','Strength','45 min','Coach A'],['6:30 PM','Conditioning','45 min','Coach C']],
Wednesday:[['6:30 AM','Strength','45 min','Coach A'],['7:30 AM','Mobility','40 min','Coach B'],['6:00 PM','Boxing','50 min','Coach C']],
Thursday:[['6:30 AM','Yoga','50 min','Coach B'],['7:30 AM','Strength','45 min','Coach A'],['6:30 PM','Conditioning','45 min','Coach C']],
Friday:[['6:30 AM','Strength','45 min','Coach A'],['7:30 AM','Mobility','40 min','Coach B'],['6:00 PM','Boxing','50 min','Coach C']],
Saturday:[['8:00 AM','Group Strength','60 min','Coach A'],['9:30 AM','Yoga','60 min','Coach B']],
Sunday:[['8:30 AM','Recovery Flow','50 min','Coach B']]
};
const trainers=[
{name:'Aarav Mehta',focus:'Strength & Conditioning',photo:images.trainer,desc:'Concept coach profile. Replace with verified qualifications and experience.'},
{name:'Naina Kapoor',focus:'Yoga & Mobility',photo:images.yoga,desc:'Concept coach profile. Replace with verified qualifications and experience.'},
{name:'Kabir Singh',focus:'Boxing & Conditioning',photo:images.boxing,desc:'Concept coach profile. Replace with verified qualifications and experience.'}
];
const plans=[
{name:'Open Gym',price:1999,features:['Gym access','Basic induction','Monthly assessment']},
{name:'Coach Plus',price:3999,features:['Gym access','4 group classes','Monthly coach review'],featured:true},
{name:'Personal',price:8999,features:['8 personal sessions','Custom program','Progress review']}
];
let state={style:0,color:0,text:0,styleLocked:false,colorLocked:false,textLocked:false,fontLocked:false,auto:true},styleTimer,colorTimer,textTimer;

function formatINR(n){return new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n)}
function rgb(hex){hex=hex.replace('#','');const n=parseInt(hex,16);return[(n>>16)&255,(n>>8)&255,n&255].join(',')}
function save(){localStorage.setItem('forge-settings',JSON.stringify({style:state.style,color:state.color,text:state.text,styleLocked:state.styleLocked,colorLocked:state.colorLocked,textLocked:state.textLocked,theme:document.documentElement.dataset.theme,font:document.documentElement.style.getPropertyValue('--font')}))}
function restore(){try{const s=JSON.parse(localStorage.getItem('forge-settings')||'{}');Object.assign(state,{style:Number.isInteger(s.style)?s.style:0,color:Number.isInteger(s.color)?s.color:0,text:Number.isInteger(s.text)?s.text:0,styleLocked:!!s.styleLocked,colorLocked:!!s.colorLocked,textLocked:!!s.textLocked});if(s.theme)document.documentElement.dataset.theme=s.theme;if(s.font)document.documentElement.style.setProperty('--font',s.font)}catch{}}
function setColor(hex,index=null){document.documentElement.style.setProperty('--accent',hex);document.documentElement.style.setProperty('--accent-rgb',rgb(hex));$('#colorPicker').value=hex;if(index!==null)state.color=index;save()}
function setText(i){state.text=(i+texts.length)%texts.length;const x=texts[state.text];$('#heroKicker').textContent=x.k;$('#heroTitle').textContent=x.t;$('#heroText').textContent=x.p;$$('#textList button').forEach((b,n)=>b.classList.toggle('active',n===state.text));save()}
function setStyle(i,user=false){state.style=(i+heroStyles.length)%heroStyles.length;const x=heroStyles[state.style];$('.hero').className=`hero ${x.className}`;$('#heroImage').style.backgroundImage=`url("${x.photo}")`;$('#styleName').textContent=`${String(state.style+1).padStart(2,'0')} · ${x.name}`;$$('#styleDots button').forEach((b,n)=>b.classList.toggle('active',n===state.style));$$('#styleList button').forEach((b,n)=>b.classList.toggle('active',n===state.style));if(!state.colorLocked)setColor(x.color,colors.findIndex(c=>c.hex===x.color));if(!state.textLocked)setText(x.text);save();if(user)restartAuto()}
function restartAuto(){clearInterval(styleTimer);clearInterval(colorTimer);clearInterval(textTimer);if(!state.auto)return;styleTimer=setInterval(()=>{if(!state.styleLocked)setStyle(state.style+1)},60000);colorTimer=setInterval(()=>{if(!state.colorLocked){state.color=(state.color+1)%colors.length;setColor(colors[state.color].hex,state.color)}},18000);textTimer=setInterval(()=>{if(!state.textLocked)setText(state.text+1)},24000)}

heroStyles.forEach((x,i)=>{const d=document.createElement('button');d.textContent=String(i+1).padStart(2,'0');d.onclick=()=>setStyle(i,true);$('#styleDots').appendChild(d);const b=document.createElement('button');b.textContent=x.name;b.onclick=()=>setStyle(i,true);$('#styleList').appendChild(b)});
colors.forEach((c,i)=>{const b=document.createElement('button');b.style.background=c.hex;b.title=c.name;b.onclick=()=>setColor(c.hex,i);$('#colorList').appendChild(b)});
texts.forEach((x,i)=>{const b=document.createElement('button');b.textContent=x.name;b.onclick=()=>setText(i);$('#textList').appendChild(b)});

$('#programGrid').innerHTML=programs.map(p=>`<article class="program-card reveal visible"><div class="program-image" style="background-image:url('${p.image}')"></div><div class="program-body"><span class="eyebrow">Program</span><h3>${p.name}</h3><p>${p.desc}</p><button data-program="${p.name}">Ask About Program →</button></div></article>`).join('');
$$('[data-program]').forEach(b=>b.onclick=()=>wa(`Fitness program enquiry\nProgram: ${b.dataset.program}\nPlease share verified schedule, fees and trainer details.`));

Object.keys(schedule).forEach((day,i)=>{const b=document.createElement('button');b.textContent=day;b.classList.toggle('active',i===0);b.onclick=()=>renderSchedule(day);$('#scheduleTabs').appendChild(b)});
function renderSchedule(day){$('#scheduleList').innerHTML=schedule[day].map(c=>`<article class="class-row"><b>${c[0]}</b><strong>${c[1]}</strong><span>${c[2]} · ${c[3]}</span><button data-class="${c[1]} ${day} ${c[0]}">Book</button></article>`).join('');$$('#scheduleTabs button').forEach(b=>b.classList.toggle('active',b.textContent===day));$$('[data-class]').forEach(b=>b.onclick=()=>wa(`Class booking enquiry\nClass: ${b.dataset.class}\nPlease confirm availability.`))}
$('#trainerGrid').innerHTML=trainers.map(t=>`<article class="trainer-card reveal visible"><div class="trainer-photo" style="background-image:url('${t.photo}')"></div><div class="trainer-body"><span>CONCEPT PROFILE</span><h3>${t.name}</h3><b>${t.focus}</b><p>${t.desc}</p></div></article>`).join('');
$('#planGrid').innerHTML=plans.map(p=>`<article class="plan-card ${p.featured?'featured':''} reveal visible"><span>${p.name}</span><h3>${p.name} Membership</h3><strong>${formatINR(p.price)}<small> / month</small></strong><ul>${p.features.map(x=>`<li>${x}</li>`).join('')}</ul><button class="button primary" data-plan="${p.name}">Choose ${p.name}</button></article>`).join('');
$$('[data-plan]').forEach(b=>b.onclick=()=>wa(`Fitness membership enquiry\nPlan: ${b.dataset.plan}\nPlease share verified inclusions, fees and cancellation terms.`));

['BMI','Calories'].forEach((x,i)=>{const b=document.createElement('button');b.textContent=x;b.classList.toggle('active',i===0);b.onclick=()=>renderTool(x);$('#toolTabs').appendChild(b)});
function renderTool(type){
  $$('#toolTabs button').forEach(b=>b.classList.toggle('active',b.textContent===type));
  if(type==='BMI'){
    $('#toolCard').innerHTML=`<form class="tool-form" id="bmiForm"><label>Height (cm)<input id="bmiHeight" type="number" min="100" value="170"></label><label>Weight (kg)<input id="bmiWeight" type="number" min="30" value="70"></label></form><div class="tool-result"><span>Estimated BMI</span><strong id="bmiResult">24.2</strong><small>General screening estimate only. It does not diagnose health or body composition.</small></div>`;
    const calc=()=>{const h=(+$('#bmiHeight').value||170)/100,w=+$('#bmiWeight').value||70;$('#bmiResult').textContent=(w/(h*h)).toFixed(1)};$$('#bmiForm input').forEach(x=>x.oninput=calc);calc();
  } else {
    $('#toolCard').innerHTML=`<form class="tool-form" id="calForm"><label>Body Weight (kg)<input id="calWeight" type="number" min="30" value="70"></label><label>Activity<select id="calActivity"><option value="25">Light</option><option value="30" selected>Moderate</option><option value="35">High</option></select></label></form><div class="tool-result"><span>Estimated daily maintenance range</span><strong id="calResult">2,100 kcal</strong><small>Very rough planning estimate only. Medical or nutrition advice requires a qualified professional.</small></div>`;
    const calc=()=>{$('#calResult').textContent=`${Math.round((+$('#calWeight').value||70)*(+$('#calActivity').value)).toLocaleString('en-IN')} kcal`};$$('#calForm input,#calForm select').forEach(x=>x.oninput=calc);calc();
  }
}

function wa(message){window.open(`https://wa.me/${WA}?text=${encodeURIComponent(message)}`,'_blank')}
$('#trialForm').onsubmit=e=>{e.preventDefault();const f=new FormData(e.currentTarget);wa(`Fitness trial request\nName: ${f.get('name')}\nPhone: ${f.get('phone')}\nGoal: ${f.get('goal')}\nExperience: ${f.get('experience')}\nTime: ${f.get('time')}\nProgram: ${f.get('program')}\nNotes: ${f.get('notes')}`)};
$('#contactForm').onsubmit=e=>{e.preventDefault();const f=new FormData(e.currentTarget);wa(`Fitness website enquiry\nName: ${f.get('name')}\nBusiness: ${f.get('business')}\nPhone: ${f.get('phone')}\nBusiness type: ${f.get('type')}\nRequirement: ${f.get('message')}`)};

function lockButton(id,key,label){const b=$(id);b.onclick=()=>{state[key]=!state[key];b.classList.toggle('locked',state[key]);b.textContent=state[key]?`${label} Locked`:`Lock ${label}`;save()}}
lockButton('#lockStyle','styleLocked','Style');lockButton('#lockColor','colorLocked','Color');lockButton('#lockText','textLocked','Text');lockButton('#lockFont','fontLocked','Font');
$('#previousStyle').onclick=()=>setStyle(state.style-1,true);$('#nextStyle').onclick=()=>setStyle(state.style+1,true);$('#customizerToggle').onclick=()=>$('#customizerPanel').classList.toggle('open');$('#autoToggle').onclick=e=>{state.auto=!state.auto;e.target.textContent=state.auto?'Pause Auto':'Play Auto';restartAuto()};$('#colorPicker').oninput=e=>setColor(e.target.value);$('#colorSearch').onchange=e=>{const v=e.target.value.trim().toLowerCase(),found=colors.find(c=>c.name.toLowerCase().includes(v));if(found)setColor(found.hex,colors.indexOf(found));else if(/^#[0-9a-f]{6}$/i.test(v))setColor(v)};$('#fontSelect').onchange=e=>{document.documentElement.style.setProperty('--font',e.target.value);save()};$('#fontSearch').onchange=e=>{const v=e.target.value.trim();if(v){document.documentElement.style.setProperty('--font',`${v}, Arial, sans-serif`);save()}};$('#themeToggle').onclick=e=>{const dark=document.documentElement.dataset.theme!=='dark';document.documentElement.dataset.theme=dark?'dark':'light';e.target.textContent=dark?'Light Mode':'Dark Mode';save()};$('#menuButton').onclick=()=>{const n=$('#navLinks');n.classList.toggle('open');$('#menuButton').setAttribute('aria-expanded',n.classList.contains('open'))};$$('#navLinks a').forEach(a=>a.onclick=()=>$('#navLinks').classList.remove('open'));
const observer=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)x.target.classList.add('visible')}),{threshold:.1});$$('.reveal').forEach(x=>observer.observe(x));

restore();renderSchedule('Monday');renderTool('BMI');setStyle(state.style);if(state.colorLocked)setColor(colors[state.color]?.hex||colors[0].hex,state.color);if(state.textLocked)setText(state.text);
[['#lockStyle','styleLocked','Style'],['#lockColor','colorLocked','Color'],['#lockText','textLocked','Text'],['#lockFont','fontLocked','Font']].forEach(([id,key,label])=>{const b=$(id);b.classList.toggle('locked',state[key]);b.textContent=state[key]?`${label} Locked`:`Lock ${label}`});
restartAuto();