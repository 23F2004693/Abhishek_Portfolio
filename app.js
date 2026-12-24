'use strict';
const github='https://github.com/Abhishek-1124';
const projects=[
{title:'Industrial Surface Defect Detection & Segmentation',category:'vision',type:'Computer vision · Ongoing',art:'defect',label:'Segmentation pipeline illustration',featured:true,short:'Four-class defect segmentation and presence prediction using pretrained EfficientNet encoders and a custom U-Net.',problem:'Identify and segment four classes of defects in industrial surface imagery to support visual quality inspection.',approach:'Built a pipeline with PyTorch, pretrained EfficientNet-B3/B0, a custom U-Net, OpenCV and run-length encoded mask decoding. Applied image augmentation, class-specific thresholds, mask filtering, ensembling and test-time augmentation.',result:'Verified CPU inference and deployed a Gradio demonstration on Hugging Face Spaces. Project is ongoing.',tags:['PyTorch','OpenCV','EfficientNet','U-Net','Gradio'],repo:github+'/DL-23f2004693-notebook-t32026',demo:'https://huggingface.co/spaces/AbhisFace/Industrial-Surface-Defect-Detection'},
{title:'Smart MCQ Solver',category:'genai',type:'LLM ranking & ensemble',art:'llm',label:'Answer-ranking illustration',short:'Rank five answer options with fine-tuned language models and a weighted ensemble.',problem:'Select the most likely answers to five-option multiple-choice questions without relying on free-text generation.',approach:'Compared a BiLSTM baseline, fine-tuned DeBERTa-v3 and Qwen2.5-7B-Instruct. Used group-aware validation and option-permutation scoring to reduce leakage and position bias.',result:'Qwen reached 88.4% validation accuracy and 0.93 MAP@3. Weighted ensemble experiments reached 0.98 MAP@3; built a GPU-enabled Gradio inference app.',tags:['Qwen2.5','DeBERTa','BiLSTM','Ensemble'],repo:github+'/23F2004693-DL-23F2004693-notebook-t22026',demo:'https://huggingface.co/spaces/AbhisFace/smart_mcq_solver_space'},
{title:'TechNova Policy Assistant',category:'genai',type:'Retrieval-augmented generation',art:'rag',label:'RAG workflow illustration',short:'A context-grounded document question-answering assistant with semantic retrieval and fallback handling.',problem:'Answer questions about policy documents using relevant source context, rather than relying solely on model knowledge.',approach:'Implemented document ingestion, 500-character chunks with 80-character overlap, MiniLM embeddings and FAISS top-3 retrieval. Integrated NVIDIA-hosted GPT-OSS-20B via LangChain and context-grounded prompts.',result:'Built a retrieval-grounded workflow with fallback handling for unsupported queries.',tags:['LangChain','FAISS','RAG','MiniLM'],repo:github+'/technova-policy-rag-langchain'},
{title:'Industrial Failure Mode Analysis',category:'data',type:'Multimodal sensor fusion',art:'sensor',label:'Sensor analytics illustration',short:'Analyze vibration, acoustic, pressure and visual sensor data to identify failure precursors.',problem:'Distinguish evidence-supported failure modes from cases that require additional instrumentation.',approach:'Combined multimodal sensor data and maintenance records, using Kolmogorov–Smirnov tests and distribution comparisons to assess potential precursors and data sufficiency.',result:'Identified which failure modes were supported by available observations and which needed more instrumentation.',tags:['Python','SciPy','Statistics','Sensor Fusion']},
{title:'Real-Time Drowsiness Detection',category:'vision',type:'Computer vision · Research',art:'face',label:'Detection workflow illustration',short:'Real-time webcam-based alertness classification with facial and eye features.',problem:'Detect alert and drowsy states from a live camera stream.',approach:'Built a webcam-based Streamlit application using OpenCV Haar cascades and TensorFlow/Keras inference; incorporated Docker and GitHub Actions checks.',result:'Developed a reproducible live detection application and threshold-based alert workflow.',tags:['OpenCV','TensorFlow','CNN','Streamlit'],repo:github+'/Drowsiness-Detection'},
{title:'Multi-Plant Disease Detection',category:'vision',type:'Deep learning web app',art:'plant',label:'Plant classification illustration',short:'Classify 38 health and disease categories across 14 plant species.',problem:'Use image classification to identify plant health and disease categories from uploaded images.',approach:'Integrated a trained CNN into a Flask application with image uploads, resizing, normalization and inference.',result:'Built a web interface supporting 38 classification categories across 14 species.',tags:['TensorFlow','CNN','Flask','Image Processing'],repo:github+'/final-multi-plant'},
{title:'SmartStudy — Multi-Agent Study Planner',category:'genai',type:'Agentic AI · Google ADK workshop',art:'agent',label:'Multi-agent workflow illustration',short:'A study planner with topic difficulty assessment, practice recommendations and scheduled review.',problem:'Coordinate different study-planning decisions using specialized agents.',approach:'Built sequential and parallel agents for topic difficulty, practice recommendations and exam scheduling; implemented a bounded LoopAgent review workflow with shared state and feedback.',result:'Demonstrated a coordinated multi-agent workflow for adaptive study planning.',tags:['Google ADK','Multi-Agent AI','Python']},
{title:'Personal AI Assistant',category:'genai',type:'Tool-augmented LLM · Google ADK',art:'tool',label:'Tool orchestration illustration',short:'A tool-augmented assistant connecting a language model with calculator and text-analysis capabilities.',problem:'Extend a language model with reliable tools for arithmetic and text analysis.',approach:'Connected NVIDIA Nemotron through OpenRouter and LiteLLM to Google ADK tools. Implemented AST-based arithmetic evaluation and handling for unavailable search.',result:'Built a tool-calling workflow with fallback behavior for unsupported requests.',tags:['Google ADK','Nemotron','LiteLLM','OpenRouter']},
{title:'Trekking Management Application V2',category:'engineering',type:'Full-stack application',art:'trek',label:'Trekking route illustration',short:'Role-based trekking management with booking workflows, caching and background tasks.',problem:'Manage trekking bookings, administrative operations and staff assignments in one application.',approach:'Built Flask REST APIs, a Vue.js frontend, SQLite/SQLAlchemy ORM models, JWT authentication, Redis caching and Celery-powered CSV exports.',result:'Implemented booking and management workflows, cache invalidation and asynchronous export functionality.',tags:['Flask','Vue.js','SQLite','Redis','Celery'],repo:'https://github.com/23F2004693/Trekking-Management-Application---V2'},
{title:'Hospital Management System V2',category:'engineering',type:'Full-stack application',art:'hospital',label:'Hospital workflow illustration',short:'Role-based hospital management workflows with REST APIs and asynchronous exports.',problem:'Coordinate role-based hospital management operations and data workflows.',approach:'Built Flask/Vue.js workflows with SQLite/SQLAlchemy, JWT authentication, Redis caching, Celery tasks and asynchronous CSV exports.',result:'Implemented full-stack workflows integrating API, storage, caching and background processing.',tags:['Flask','Vue.js','JWT','Redis','Celery'],repo:github+'/HOSPITAL-MANAGEMENT-SYSTEM-APP-V2-MAIN'},
{title:'RWA Tokenization Platform',category:'engineering',type:'Full-stack Web3',art:'web3',label:'Tokenization architecture illustration',short:'Asset registration, fractional ownership and marketplace workflows for real-world asset tokenization.',problem:'Explore a Web3 system for asset registration and fractional ownership.',approach:'Built platform workflows using Solidity, Foundry, React, TypeScript and Hedera tooling.',result:'Developed asset registration, fractional ownership and marketplace functionality.',tags:['Solidity','Foundry','React','TypeScript','Hedera'],repo:github+'/rwa-tokenization'}
];
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
if(document.getElementById('cube-stage')) {
const stage=document.getElementById('cube-stage'), cube=document.getElementById('cube'), play=document.getElementById('cube-play');
const placements=[{id:'about',x:0,y:0},{id:'projects',x:0,y:-90},{id:'experience',x:-90,y:0},{id:'skills',x:0,y:90},{id:'education',x:0,y:180},{id:'contact',x:90,y:0}];
/* Quaternion-based drag rotation: trackball axes are relative to the viewer. */
const rad=Math.PI/180;
function mul(a,b){return [a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]]}
function axis(x,y,z,angle){let a=angle*rad/2,s=Math.sin(a);return [Math.cos(a),x*s,y*s,z*s]}
function norm(q){const n=Math.hypot(...q);return q.map(x=>x/n)}
function pose(x,y){return mul(axis(1,0,0,x),axis(0,1,0,y))}
function slerp(a,b,t){let dot=a.reduce((s,v,i)=>s+v*b[i],0);if(dot<0){b=b.map(v=>-v);dot=-dot}if(dot>.9995)return norm(a.map((v,i)=>v+(b[i]-v)*t));let th=Math.acos(Math.min(1,dot)),sn=Math.sin(th);return a.map((v,i)=>v*Math.sin((1-t)*th)/sn+b[i]*Math.sin(t*th)/sn)}
function matrix(q){let [w,x,y,z]=norm(q),xx=x*x,yy=y*y,zz=z*z;return 'matrix3d('+[1-2*(yy+zz),2*(x*y+w*z),2*(x*z-w*y),0,2*(x*y-w*z),1-2*(xx+zz),2*(y*z+w*x),0,2*(x*z+w*y),2*(y*z-w*x),1-2*(xx+yy),0,0,0,0,1].join(',')+')'}
let q=pose(-23,-34),selected=0,rotating=!reduce.matches,pointer=null,isHover=false,animation=null,last=0,dragUntil=0;
function renderCube(){cube.style.transform=matrix(q)}
function syncPlay(){play.textContent=rotating?'Pause':'Play';play.setAttribute('aria-pressed',String(rotating));play.setAttribute('aria-label',rotating?'Pause cube rotation':'Play cube rotation')}
function setSelected(i){selected=(i+placements.length)%placements.length;document.querySelectorAll('[data-face]').forEach(b=>{const on=b.dataset.face===placements[selected].id;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on))})}
function faceTo(i){setSelected(i);rotating=false;syncPlay();const p=placements[selected];animation={from:q,to:pose(p.x,p.y),start:performance.now()};if(reduce.matches){q=animation.to;animation=null;renderCube()}}
function jump(id){if(placements.some(p=>p.id===id))location.href=id+'.html'}
stage.addEventListener('pointerdown',e=>{if(e.button!==0&&e.pointerType==='mouse')return;animation=null;pointer={id:e.pointerId,x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,dragged:false};stage.classList.add('dragging')});
stage.addEventListener('pointermove',e=>{if(!pointer||pointer.id!==e.pointerId)return;const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;pointer.x=e.clientX;pointer.y=e.clientY;if(Math.hypot(e.clientX-pointer.startX,e.clientY-pointer.startY)>5||pointer.dragged){if(!pointer.dragged){pointer.dragged=true;stage.setPointerCapture(e.pointerId)}q=norm(mul(mul(axis(0,1,0,dx*.55),axis(1,0,0,-dy*.55)),q));rotating=false;syncPlay();renderCube()}});
/* Project a screen click through the CSS perspective camera into the rotating cube.
   Some browsers hit the transformed parent rather than the visible face. */
function pickCubeFace(clientX,clientY){
 const rect=stage.getBoundingClientRect(),perspective=parseFloat(getComputedStyle(stage).perspective)||950;
 const dx=clientX-rect.left-rect.width/2,dy=clientY-rect.top-rect.height/2;
 const inv=[q[0],-q[1],-q[2],-q[3]];
 function local(v){return mul(mul(inv,[0,...v]),q).slice(1)}
 const o=local([0,0,perspective]),d=local([dx,dy,-perspective]),half=cube.offsetWidth/2;
 let near=0,far=Infinity,face=null;
 const positive=['projects','contact','about'],negative=['skills','experience','education'];
 for(let i=0;i<3;i++){
   if(Math.abs(d[i])<1e-8){if(Math.abs(o[i])>half)return null;continue}
   let a=(-half-o[i])/d[i],b=(half-o[i])/d[i],f=negative[i];
   if(a>b){[a,b]=[b,a];f=positive[i]}
   if(a>near){near=a;face=f}far=Math.min(far,b);
   if(far<near)return null;
 }
 return near>=0&&far>=near?face:null;
}
function finish(e){if(!pointer||pointer.id!==e.pointerId)return;
 const dragged=pointer.dragged;
 if(dragged)dragUntil=performance.now()+300;
 pointer=null;stage.classList.remove('dragging');
 if(stage.hasPointerCapture(e.pointerId))stage.releasePointerCapture(e.pointerId);
 if(!dragged&&e.type==='pointerup'&&!e.target.closest('.face')){
  const face=pickCubeFace(e.clientX,e.clientY);
  if(face){rotating=false;syncPlay();jump(face)}
 }
}
stage.addEventListener('pointerup',finish);stage.addEventListener('pointercancel',finish);stage.addEventListener('pointerenter',()=>isHover=true);stage.addEventListener('pointerleave',()=>{isHover=false;if(pointer&&!pointer.dragged)pointer=null});
cube.querySelectorAll('.face').forEach(b=>{b.addEventListener('click',e=>{if(e.detail&&performance.now()<dragUntil)return;rotating=false;syncPlay();jump(b.dataset.target)});b.addEventListener('focus',()=>{rotating=false;syncPlay()})});
document.querySelectorAll('[data-face]').forEach(b=>b.addEventListener('click',()=>jump(b.dataset.face)));
document.getElementById('cube-prev').addEventListener('click',()=>faceTo(selected-1));document.getElementById('cube-next').addEventListener('click',()=>faceTo(selected+1));play.addEventListener('click',()=>{rotating=!rotating;animation=null;syncPlay()});reduce.addEventListener('change',()=>{if(reduce.matches){rotating=false;syncPlay()}});
let stageVisible=true;new IntersectionObserver(entries=>{stageVisible=entries[0].isIntersecting},{threshold:0}).observe(stage);
function frame(t){const dt=Math.min(45,t-(last||t));last=t;if(animation){const p=Math.min(1,(t-animation.start)/650),ease=p*p*(3-2*p);q=slerp(animation.from,animation.to,ease);renderCube();if(p===1)animation=null}else if(rotating&&stageVisible&&!pointer&&!isHover&&!document.hidden){q=norm(mul(axis(0,1,0,dt*.013),q));renderCube()}requestAnimationFrame(frame)}
setSelected(0);syncPlay();renderCube();requestAnimationFrame(frame);
}
/* Project list and original technical illustrations; these are illustrative, not actual model outputs. */
if(document.getElementById('project-grid')) {
const grid=document.getElementById('project-grid'),dialog=document.getElementById('project-dialog'),modal=document.getElementById('modal-content');
function makeLink(url,label,cls=''){return url?'<a class="'+cls+'" href="'+url+'" target="_blank" rel="noopener noreferrer">'+label+'</a>':''}
function tags(p){return '<div class="tags">'+p.tags.map(t=>'<span>'+t+'</span>').join('')+'</div>'}
function card(p,i){let el=document.createElement('article');el.className='project-card'+(p.featured?' featured':'');el.dataset.category=p.category;el.dataset.index=i;el.innerHTML='<div class="project-art"><canvas aria-hidden="true" data-art="'+p.art+'"></canvas><span class="art-label">'+p.label+'</span></div><div class="project-body"><div class="project-meta">'+p.type+'</div><h3>'+p.title+'</h3><p>'+p.short+'</p>'+tags(p)+'<div class="project-links"><button class="detail-btn" type="button" data-open="'+i+'">View project details</button>'+makeLink(p.repo,'GitHub')+makeLink(p.demo,'Live demo')+'</div></div>';el.addEventListener('pointermove',e=>{if(reduce.matches||e.pointerType!=='mouse')return;let r=el.getBoundingClientRect();el.style.setProperty('--px',(-(e.clientY-r.top-r.height/2)/r.height*5)+'deg');el.style.setProperty('--py',((e.clientX-r.left-r.width/2)/r.width*6)+'deg')});el.addEventListener('pointerleave',()=>{el.style.removeProperty('--px');el.style.removeProperty('--py')});return el}
projects.forEach((p,i)=>grid.appendChild(card(p,i)));
let origin=null;
function openProject(i){const p=projects[i];origin=document.activeElement;modal.innerHTML='<div class="modal-art project-art"><canvas aria-hidden="true" data-art="'+p.art+'"></canvas><span class="art-label">'+p.label+'</span></div><div class="project-meta">'+p.type+'</div><h2 id="modal-title">'+p.title+'</h2><h3>Problem</h3><p>'+p.problem+'</p><h3>Approach</h3><p>'+p.approach+'</p><h3>Outcome</h3><p>'+p.result+'</p>'+tags(p)+'<div class="actions">'+makeLink(p.repo,'View repository','button secondary')+makeLink(p.demo,'Open live demo','button primary')+'</div>';dialog.showModal();document.body.classList.add('modal-open');watchCanvas(modal.querySelector('canvas'));dialog.querySelector('.modal-close').focus()}
grid.addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(b)openProject(Number(b.dataset.open))});
dialog.querySelector('.modal-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');let c=modal.querySelector('canvas');if(c)unwatchCanvas(c);if(origin)origin.focus()});
document.querySelectorAll('.filter[data-filter]').forEach(button=>button.addEventListener('click',()=>{let f=button.dataset.filter,n=0;document.querySelectorAll('.filter[data-filter]').forEach(b=>{const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});grid.querySelectorAll('.project-card').forEach(card=>{card.hidden=f!=='all'&&card.dataset.category!==f;if(!card.hidden)n++});document.getElementById('project-count').textContent=n+' projects shown'}));
const artEngine=window.TheTechBoyArt.create({reduce,dialog});
function watchCanvas(canvas){artEngine.watch(canvas)}
function unwatchCanvas(canvas){artEngine.unwatch(canvas)}
grid.querySelectorAll('canvas').forEach(watchCanvas);
const toggle=document.getElementById('art-toggle');
function motionState(){const paused=artEngine.isPaused();toggle.textContent=paused?'Play animations':'Pause animations';toggle.setAttribute('aria-pressed',String(paused))}
toggle.addEventListener('click',()=>{artEngine.setPaused(!artEngine.isPaused());motionState()});
reduce.addEventListener('change',()=>{artEngine.setPaused(reduce.matches);motionState()});motionState();
}
const navToggle=document.querySelector('.nav-toggle'),navLinks=document.querySelector('.nav-links');navToggle.addEventListener('click',()=>{const on=navLinks.classList.toggle('open');navToggle.setAttribute('aria-expanded',String(on))});navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{navLinks.classList.remove('open');navToggle.setAttribute('aria-expanded','false')}));
document.getElementById('copy-email')?.addEventListener('click',async e=>{const button=e.currentTarget;try{await navigator.clipboard.writeText('abhisheknsdiitm112024@gmail.com');button.textContent='Copied';document.getElementById('copy-status').textContent='Email copied';setTimeout(()=>button.textContent='Copy',2000)}catch{document.getElementById('copy-status').textContent='Unable to copy. Select the email address manually.';button.textContent='Select email'}});

if(document.body.dataset.page==='home'){
 const legacy=location.hash.slice(1);
 if(['about','projects','experience','skills','education','contact'].includes(legacy))location.replace(legacy+'.html');
}
