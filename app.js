'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const external=(label,url,classes='')=>'<a class="'+classes+'" href="'+url+'" target="_blank" rel="noopener">'+label+'</a>';
const norm=s=>s.toLocaleLowerCase('fr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
const menu=$('#menu'),nav=$('#nav');
function toggleMenu(show){
  menu.setAttribute('aria-expanded',String(show));
  menu.setAttribute('aria-label',show?'Fermer le menu':'Ouvrir le menu');
  nav.classList.toggle('open',show);
}
menu.onclick=()=>toggleMenu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggleMenu(false)});
document.addEventListener('focusin',e=>{if(!e.target.closest('.bar'))toggleMenu(false)});
const sections=$$('main section'), links=$$('nav a');
function highlight(){
 const v=sections.filter(s=>s.getBoundingClientRect().top<=innerHeight*.42).at(-1)||sections[0];
 links.forEach(l=>{if(l.hash==='#'+v.id)l.setAttribute('aria-current','location');else l.removeAttribute('aria-current')});
}
addEventListener('scroll',highlight,{passive:true});addEventListener('resize',highlight);highlight();

function drawWave(){
 const canvas=$('#wave'),ctx=canvas.getContext('2d');
 if(!ctx)return;
 const w=canvas.clientWidth,h=canvas.clientHeight,r=Math.min(2,devicePixelRatio);
 canvas.width=Math.round(w*r);canvas.height=Math.round(h*r);ctx.scale(r,r);
 function point(x,y){
  const s=x*2*Math.PI;
  const z=.635-Math.cos(s*1.63+.06+y*1.25)*.21-Math.sin(s*3.1+y*.54)*.054+(.31+.12*Math.cos(s*3.26))*(y-.5)-.16*Math.cos(s+.58);
  return [x*w,z*h];
 }
 ctx.lineWidth=.85;
 for(let j=0;j<=38;j++){
  const t=j/38;
  ctx.beginPath();
  for(let i=0;i<=280;i++)ctx.lineTo(...point(i/280,t));
  ctx.strokeStyle='rgba(255,98,38,'+(.115+.41*(1-t)**2)+')';
  ctx.stroke();
 }
 for(let i=0;i<180;i++){
  ctx.beginPath();
  for(let j=0;j<=24;j++)ctx.lineTo(...point(i/180,j/24));
  ctx.strokeStyle='rgba(255,100,45,.118)';ctx.stroke();
 }
}
drawWave();
if('ResizeObserver'in window)new ResizeObserver(drawWave).observe($('.mesh'));

const catalogue=$('#catalogue'),toggle=$('#switch'),search=$('#q'), pdfFilter='PDF illustrés';
let filter='Tous';
$('#options').innerHTML=['Tous','Personnel','Entreprise','Homelab','BTS SIO','Bac pro',pdfFilter].map(v=>'<button>'+v+'</button>').join('');
const choices=$$('#options button');
function render(){
 const terms=norm(search.value).split(/\s+/);
 const items=projects.filter(p=>{
  const hay=norm([p.title,p.desc,p.id,p.tech,p.cat,p.tech.includes('Debian')?'Linux':'',p.pages?'pdf procédure':''].join(' '));
  return (filter==='Tous'||filter===p.cat||(filter===pdfFilter&&p.pages))&&terms.every(t=>hay.includes(t));
 });
 choices.forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===filter)));
 $('#count').textContent=items.length?items.length+(items.length===1?' projet':' projets'):'Aucun résultat. Essaie un autre mot-clé ou change de filtre.';
 $('#results').innerHTML=items.map(p=>'<button data-id="'+p.id+'"><span class="label">'+p.cat+'</span><span><strong>'+p.title+'</strong><small>'+p.tech+'</small></span><em>'+(p.pages?'PDF · '+p.pages+' pages':(p.links.length?'Lien externe':''))+'</em>'+icon('plus')+'</button>').join('');
}
function showCatalogue(show,query='',choice='Tous'){
 catalogue.hidden=!show;$('#featured').hidden=show;
 toggle.setAttribute('aria-expanded',String(show));
 toggle.innerHTML=icon(show?'close':'grid')+(show?'Voir la sélection':'Tous les projets ('+projects.length+')');
 $('#projets h2').innerHTML=(show?'Tous les projets':'Projets à la une')+'<span>.</span>';
 if(show){filter=choice;search.value=query;render()}
}
function go(id){if(location.hash!=='#'+id)location.hash=id;else document.getElementById(id).scrollIntoView()}
toggle.onclick=()=>showCatalogue(catalogue.hidden);
choices.forEach(b=>b.onclick=()=>{filter=b.textContent;render()});
search.oninput=render;
$$('[data-tech]').forEach(b=>{
 b.title='Voir les projets '+b.dataset.tech;
 b.setAttribute('aria-label',b.title);
 b.onclick=()=>{showCatalogue(true,b.dataset.tech);go('projets')};
});
$('#show-guides').onclick=()=>{showCatalogue(true,'',pdfFilter);go('projets')};
if(location.hash==='#guides')$('#show-guides').click();
if(location.search==='?catalogue')showCatalogue(true);
const project=$('#project');
function showProject(id){
 const p=projects.find(p=>p.id===id);
 if(!p)return;
 const pdf='procedures/procedure-'+id+'.pdf', sheet='guides/'+id+'.png';
 const buttons=p.links.map(([label,url],i)=>external(label,url,i===0&&!p.pages?'btn primary':'btn'));
 const files=p.files.map(name=>[name.split('/').pop(),name]);
 if(p.pages){
  buttons.unshift(external(icon('file')+'PDF illustré · '+p.pages+' pages',pdf,'btn primary'));
  buttons.push('<button id="sheets" class="btn" aria-expanded="false" aria-controls="sheet">Écrans commentés</button>');
  files.unshift(['Télécharger le PDF',pdf]);
 }
 if(id==='projet-2-pods')files.push(['Schéma Excalidraw','schemas/pods.excalidraw']);
 const picture=(src,alt)=>external('<img alt="'+alt+'" src="'+src+'">',src);
 $('#detail').innerHTML='<span class="label">'+p.cat+'</span><h2 id="titre">'+p.title+'<span>.</span></h2><p>'+p.desc+'</p><span class="tech">'+p.tech+'</span>'+
 (buttons.length?'<div class="actions">'+buttons.join('')+'</div>':'')+
 (p.pages?'<figure hidden id="sheet">'+picture(sheet,'Agrandir la fiche de contrôle')+'</figure>':'')+
 (p.image?'<figure id="cover">'+picture(p.image,'Agrandir le visuel du projet')+'</figure>':'')+
 (files.length?'<div class="files">'+files.map(([name,url])=>'<a download href="'+url+'">'+icon('download')+name+'</a>').join('')+'</div>':'');
 if(p.pages)$('#sheets').onclick=()=>{
  const show=$('#sheet').hidden;
  $('#sheet').hidden=!show;
  if($('#cover'))$('#cover').hidden=show;
  $('#sheets').textContent=show?'Visuel du projet':'Écrans commentés';
  $('#sheets').setAttribute('aria-expanded',String(show));
 };
 project.showModal();project.scrollTop=0;
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b)showProject(b.dataset.id)});
$$('dialog').forEach(d=>{d.querySelector('.close').onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()}});

const machines=[
 ['pfSense','pfSense CE','Le pare-feu sépare les deux VLAN et relaie les demandes DHCP des postes vers DC01.','pfsense'],
 ['DC01','Windows Server','Le contrôleur de domaine gère les comptes, la résolution DNS et l’attribution des adresses IP.','active-directory'],
 ['GLPI','Debian','L’agent d’inventaire remonte les équipements à GLPI. Le portail utilise les comptes du domaine pour le suivi des tickets.','glpi'],
 ['Supervision','Debian 12','Zabbix collecte les mesures des machines et déclenche les alertes. Grafana rassemble les indicateurs sur un tableau de bord.','zabbix-grafana'],
 ['Mon-Client-Debian','Debian 12','Un agent Zabbix sur cette machine fournit les mesures de mémoire, de processeur, de disque et de réseau.','zabbix-grafana'],
 ['PC-01','Windows','Ce poste joint au domaine me sert à vérifier les accès depuis le VLAN des utilisateurs et le filtrage vers les serveurs.','pfsense']
];
const topics=[
 ['Chaque semaine, je lis les avis du CERT-FR. Quand une faille concerne un équipement du parc, je vérifie les versions touchées.',[['Alertes du CERT-FR','https://cert.cyber.gouv.fr/alerte/'],['ANSSI','https://cyber.gouv.fr/'],['Cybermalveillance','https://www.cybermalveillance.gouv.fr/']]],
 ['Le deuxième mardi du mois, je passe en revue les correctifs Microsoft pour les postes et les serveurs. Je repère les mises à jour prioritaires et les redémarrages à planifier.',[['Microsoft MSRC','https://msrc.microsoft.com/update-guide'],['IT-Connect','https://www.it-connect.fr/']]],
 ['Je suis les évolutions de Proxmox et de Debian. Quand une nouveauté me paraît utile, je l’essaie sur mon lab après avoir pris un snapshot.',[['Debian','https://www.debian.org/News/'],['LeMagIT','https://www.lemagit.fr/'],['IT-Connect','https://www.it-connect.fr/']]]
];
function select(selector,callback){
 const buttons=$$(selector);
 buttons.forEach((b,i)=>b.onclick=()=>{
  buttons.forEach(v=>v.setAttribute('aria-pressed',String(v===b)));callback(i);
 });
 buttons[0].onclick();
}
select('[data-node]',i=>{
 const [name,os,desc,id]=machines[i];
 $('#machine').innerHTML='<div class="between"><strong>'+name+'</strong><span class="micro">'+os+'</span></div><p>'+desc+'</p><button class="link" data-id="'+id+'">'+icon('file')+'Voir la procédure</button>';
});
select('[data-topic]',i=>{
 const [text,sources]=topics[i];
 $('#topic').innerHTML='<p>'+text+'</p><div class="outlinks">'+sources.map(([name,url])=>external(name,url)).join('')+'</div>';
});
const email=$('.email a').textContent;
$('#copier').onclick=async()=>{
 try{await navigator.clipboard.writeText(email);$('#status').textContent='Adresse copiée.'}
 catch{const range=document.createRange(),s=getSelection();range.selectNodeContents($('.email a'));s.removeAllRanges();s.addRange(range);$('#status').textContent='Adresse sélectionnée. Utilise la commande Copier.'}
 setTimeout(()=>$('#status').textContent='',4000);
};

// Terminal local de navigation. Seules les commandes ci-dessous sont interprétées.
const terminal=$('#console'),command=$('#command'),output=$('#history'),commands=[];
let cursor=0;
function log(t,link=false){
 const l=document.createElement('div');
 if(link)l.innerHTML=t;else l.textContent=t;
 output.append(l);output.scrollTop=output.scrollHeight;
}
function help(){log('Tape une commande ou choisis un raccourci.\n\nwhoami      Mon profil\nprojets     Catalogue, ex. projets docker\nguides      Procédures illustrées\nlab         Machines du homelab\nparcours    Expérience et formation\nveille      Mes sources techniques\ncv          Consulter le PDF\ncontact     Mon adresse e-mail\nclear       Vider le terminal\nexit        Fermer')}
function openTerm(){toggleMenu(false);if(!output.childNodes.length)help();terminal.showModal();command.focus()}
function run(raw){
 if(!raw.trim())return;
 commands.push(raw);cursor=commands.length;command.value='';log('enzo@portfolio:~$ '+raw);
 const [cmd,...args]=norm(raw).split(/\s+/);
 if(['projets','guides','lab','homelab','veille','parcours','accueil'].includes(cmd)){
  if(cmd==='projets'||cmd==='guides')showCatalogue(true,args.join(' '),cmd==='guides'?pdfFilter:'Tous');
  terminal.close();go(cmd==='lab'?'homelab':cmd==='guides'?'projets':cmd);log('Section ouverte.');return;
 }
 if(cmd==='exit')terminal.close();
 else if(cmd==='clear')output.replaceChildren();
 else if(['aide','help'].includes(cmd))help();
 else if(cmd==='cv')log(external('Ouvrir mon CV (PDF)','CV_Enzo_MARECHAL.pdf'),true);
 else if(cmd==='contact')log('<a href="mailto:'+email+'">'+email+'</a>',true);
 else if(cmd==='whoami')log('Enzo Marechal · Caen, France\nTechnicien systèmes et réseaux chez Attineos.');
 else log('Commande inconnue. Tape « aide » pour afficher la liste.');
 if(terminal.open)command.focus();
}
$('#term').onclick=openTerm;
$('form').onsubmit=e=>{e.preventDefault();run(command.value)};
$$('.shortcuts button').forEach(b=>b.onclick=()=>run(b.textContent));
command.onkeydown=e=>{
 if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();cursor=Math.max(0,Math.min(commands.length,cursor+(e.key==='ArrowUp'?-1:1)));command.value=commands[cursor]||''}
};
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!project.open){e.preventDefault();if(terminal.open)terminal.close();else openTerm()}
 if(e.key==='Escape'&&nav.classList.contains('open')){toggleMenu(false);menu.focus()}
});
