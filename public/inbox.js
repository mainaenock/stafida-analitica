const $=id=>document.getElementById(id);
const view=$('view');
let token='', state, inbox, offset=0, section='overview', tab='tiers', dirty=false, busy=false;
const sections={
 overview:['Overview','M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'],
 pages:['Pages','M5 3h10l4 4v14H5zM9 11h6m-6 5h6M14 3v5h5'],
 people:['Team','M4 21v-3a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v3M10 3a4 4 0 1 0 .01 8A4 4 0 0 0 10 3M17 6a3 3 0 0 1 0 5m1 3q4 1 4 6'],
 pricing:['Pricing','M3 3h9l10 10-9 9L3 12ZM8 7a1 1 0 1 0 0 2 1 1 0 1 0 0-2'],
 reports:['Publications','M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14'],
 inbox:['Enquiries','M3 5h18v14H3zM3 6l9 7 9-7'],
 settings:['Site details','M3 7h6m4 0h8M3 17h10m4 0h4M9 5h4v4H9zM13 15h4v4h-4z']
};
const groups={
 people:['Team member','team'],reports:['Publication','insights'],tiers:['Ward package','packages'],
 regions:['Regional package','packages'],discounts:['Discount','packages'],extras:['Add-on','packages']
};
const fields={
 people:['name','role','group','bio','image'],
 reports:['title','category','date','summary','body','url','image'],
 tiers:['name','headline','summary','price','details','deliverables','featured'],
 regions:['name','summary','rates'],discounts:['name','discount','price'],extras:['name','price'],
 settings:['email','projects','phone','alternate','whatsapp','location','tagline','facebook','twitter','linkedin','instagram','youtube','tiktok']
};
const labels={name:'Name',title:'Title',role:'Job title',group:'Team section',bio:'Biography',image:'Image',category:'Category',date:'Publication date',summary:'Summary',body:'Article text',url:'Report link or PDF',headline:'Package headline',price:'Price including currency',details:'Package features',deliverables:'Deliverables',featured:'Recommended package',rates:'Rates',discount:'Discount',published:'Show on the website',email:'General email',projects:'Projects email',phone:'Main phone',alternate:'Other phone',whatsapp:'WhatsApp number',location:'Office location',tagline:'Footer description',facebook:'Facebook link',twitter:'X / Twitter link',linkedin:'LinkedIn link',instagram:'Instagram link',youtube:'YouTube link',tiktok:'TikTok link'};
const help={details:'One feature per line.',deliverables:'One deliverable per line.',rates:'One rate per line, for example Bronze County | KSh 600K',whatsapp:'Include the country code. Use digits only.',url:'Enter an HTTPS address or upload a PDF up to 1.5 MB. Leave the link and article blank to offer this report by request.',image:'Choose a JPEG, PNG or WebP image up to 1.5 MB.'};
function el(tag,parent,text,cls){
 const node=document.createElement(tag);
 if(text!==undefined)node.textContent=text;
 if(cls)node.className=cls;
 if(parent)parent.append(node);
 return node;
}
function button(parent,text,action,cls='quiet'){
 const b=el('button',parent,text,cls);b.type='button';b.onclick=action;return b;
}
function link(parent,text,path){
 const a=el('a',parent,text+' ↗','action quiet');a.href=path;a.target='_blank';a.rel='noopener';
}
function title(key){return ({index:'Home',about:'About Us',team:'Our Team'})[key] || key.replaceAll('-',' ').replace(/\b\w/g,c=>c.toUpperCase());}
function notice(text='',bad=false){
 $('message').textContent=text;$('message').classList.toggle('bad',bad);
 if(bad)$('message').scrollIntoView({block:'center'});
}
function signOut(){
 token='';state=inbox=null;dirty=busy=false;offset=0;view.replaceChildren();$('tools').replaceChildren();
 $('dashboard').hidden=true;$('gate').hidden=false;$('error').textContent='';notice();
}
async function api(path,method='GET',data){
 const file=data instanceof File;
 const response=await fetch('/api/'+path,{method,cache:'no-store',headers:{Authorization:'Bearer '+token,'Content-Type':file?data.type:'application/json'},body:file?data:JSON.stringify(data)});
 const result=await response.json();
 if(!response.ok)throw Error(result.message||'Please check your access key and connection.');
 return result;
}
async function task(work){
 if(busy)return;
 busy=true;notice('Working…');$('dashboard').inert=true;
 try{await work()}catch(error){notice(error.message,true)}
 finally{busy=false;$('dashboard').inert=false}
}
async function save(data,after){
 await task(async()=>{
  const result=await api('content','PUT',{version:state.version,data});
  state={...result,data};dirty=false;
  after();notice('Saved. The website is up to date.');
 });
}
function clear(title){
 view.replaceChildren();$('tools').replaceChildren();notice();$('heading').textContent=title;window.scrollTo(0,0);
}
function leave(){return !dirty || confirm('Discard unsaved changes?')}
function go(key){
 if(!leave())return;
 dirty=false;section=key;clear(sections[key][0]);
 for(const b of $('nav').children)b.toggleAttribute('aria-current',b.dataset.key===key);
 if(key==='overview')overview();
 else if(key==='inbox')loadInbox(0);
 else if(key==='pages')pages();
 else if(key==='settings')edit('settings');
 else listing(key==='pricing'?tab:key);
}
for(const [key,[label,d]] of Object.entries(sections)){
 const b=button($('nav'),'',()=>go(key),'');b.dataset.key=key;
 b.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+d+'"/></svg>';
 b.append(label);
}
function overview(){
 const data=state.data;
 const grid=el('div',view,undefined,'tiles');
 for(const [key,count,label] of [
 ['pages',Object.keys(data.pages).length,'Website pages'],['people',data.people.filter(i=>i.published).length,'Team members'],
 ['pricing',data.tiers.concat(data.regions).filter(i=>i.published).length,'Packages'],['reports',data.reports.filter(i=>i.published).length,'Publications']]){
 const b=button(grid,label+' ↗',()=>go(key),'tile');el('b',b,count)}
 const cols=el('div',view,undefined,'columns'),recent=el('div',cols,undefined,'box');
 el('h2',recent,'Latest enquiries');
 if(!inbox.items.length)el('p',recent,'New website enquiries will appear here.');
 for(const item of inbox.items.slice(0,4)){
 const row=el('div',recent,undefined,'line');el('strong',row,item.name);el('p',row,item.service||item.pkg||item.email);el('small',row,item.received.slice(0,10)+' · '+item.status);
 }
 button(recent,'Open inbox',()=>go('inbox'));
 const stats=el('div',cols,undefined,'box');
 el('h2',stats,'Page views');el('p',stats,'Last 30 days');
 if(!inbox.stats.length)el('p',stats,'No visits recorded yet.');
 for(const row of inbox.stats.slice(0,7))el('div',stats,title(row.page.slice(1,-5))+' · '+row.views,'line');
 el('small',view,state.updated?'Last saved '+state.updated+' UTC':'Using original site content');
}
function search(parent,paint){
 const input=el('input',parent);input.id='search';input.type='search';input.placeholder='Search '+sections[section][0].toLowerCase();input.setAttribute('aria-label',input.placeholder);
 const rows=el('div',parent);
 input.oninput=()=>{rows.replaceChildren();paint(rows,input.value.trim().toLowerCase());if(!rows.childElementCount)el('p',rows,'No matching entries.')};
 input.oninput();
}
function pages(){
 search(view,(list,q)=>{
  const names=Object.keys(state.data.pages).sort((a,b)=>a==='index'?-1:b==='index'?1:a.localeCompare(b));
  for(const key of names){
   if(!title(key).toLowerCase().includes(q))continue;
   const r=el('div',list,undefined,'row');const info=el('div',r,undefined,'info');el('h3',info,title(key));el('small',info,key+'.html');
   const buttons=el('div',r,undefined,'actions');link(buttons,'View',key+'.html');button(buttons,'Edit',()=>edit('pages',key));
  }
 });
}
function listing(key){
 if(section==='pricing'){
 const tabs=el('div',view,undefined,'tabs');
 for(const [k,v] of Object.entries({tiers:'Single ward',regions:'County & national',discounts:'Discounts',extras:'Add-ons'}))
 button(tabs,v,()=>{tab=k;go('pricing')},key===k?'active':'');
 }
 link($('tools'),'View page',groups[key][1]+'.html');
 button($('tools'),'Add '+groups[key][0].toLowerCase(),()=>edit(key),'');
 const data=state.data[key];
 search(view,(list,q)=>data.forEach((item,index)=>{
  if(!Object.values(item).join(' ').toLowerCase().includes(q))return;
  const row=el('div',list,undefined,'row');
  if(item.image&&item.published){const img=el('img',row);img.src=item.image;img.alt=''}
  else el('span',row,(item.name||item.title)[0],'avatar');
  const info=el('div',row,undefined,'info');el('h3',info,item.name||item.title);
  el('p',info,[item.role,item.group,item.date,item.category,item.headline,item.discount,item.price].filter(Boolean).join(' · '));
  el('span',row,item.published?'Published':'Draft','tag'+(item.published?'':' draft'));
  const actions=el('div',row,undefined,'actions');
  for(const delta of [-1,1]){
   const target=index+delta;
   const move=button(actions,delta===-1?'↑':'↓',()=>{
    const next=structuredClone(state.data);const arr=next[key];
    [arr[index],arr[target]]=[arr[target],arr[index]];
    save(next,()=>go(section));
   });
   move.setAttribute('aria-label',delta<0?'Move up':'Move down');move.disabled=!data[target]||!!q;
  }
  button(actions,'Edit',()=>edit(key,index));
 }));
}
function field(parent, obj, key, label=labels[key], type='text', required=false){
 const wrap=el('label',parent,label,type==='area'?'wide':'');
 const input=el(type==='area'?'textarea':type==='select'?'select':'input',wrap);
 if(type==='select')for(const group of ['Leadership','Consultants'])input.add(new Option(group,group));
 if(type==='area')input.rows=Math.min(14,Math.max(3,Math.ceil((obj[key]||'').length/70)));
 if(input.tagName==='INPUT')input.type=type;
 input.name=key;input.required=required;
 if(type==='checkbox'){input.checked=obj[key]===true;wrap.prepend(input)}
 else input.value=obj[key]??'';
 input.oninput=()=>{obj[key]=type==='checkbox'?input.checked:input.value;dirty=true};
 if(help[key])el('small',wrap,help[key]);
 return input;
}
function upload(parent,item,key){
 const area=el('div',parent,undefined,'wide');
 const input=field(area,item,key);input.parentNode.htmlFor='asset-'+key;input.id='asset-'+key;
 if(key==='image')input.readOnly=true;
 const file=el('input',area);file.type='file';file.accept=key==='image'?'image/jpeg,image/png,image/webp':'application/pdf';
 file.setAttribute('aria-label',key==='image'?'Upload image':'Upload PDF');
 const preview=el('div',area);
 function show(){
   preview.replaceChildren();
   if(!item[key])return;
   if(key==='image'&&!item[key].startsWith('/api/'))el('img',preview).src=item[key];
   else if(key==='image'){
    fetch(item[key],{headers:{Authorization:'Bearer '+token}}).then(r=>r.blob()).then(blob=>{
      if(item[key]&&preview.isConnected){const image=el('img',preview);image.src=URL.createObjectURL(blob);image.onload=()=>URL.revokeObjectURL(image.src)}
    }).catch(()=>notice('Could not load image.',true));
   }
   button(preview,'Remove '+(key==='image'?'image':'link'),()=>{file.value='';input.value='';input.oninput();show()});
 }
 show();
 file.onchange=()=>{
  const chosen=file.files[0];if(!chosen)return;
  if(chosen.size>1500000||!file.accept.split(',').includes(chosen.type)){file.value='';notice('Check the file type and 1.5 MB size limit.',true);return}
  task(async()=>{const data=await api('media','POST',chosen);input.value=data.path;input.oninput();show();notice('File ready. Save to apply the change.')});
 };
}
function edit(key,index){
 const data=structuredClone(state.data);
 const creating=groups[key]&&index===undefined;
 clear(key==='pages'?title(index):key==='settings'?'Site details':(creating?'Add ':'Edit ')+groups[key][0].toLowerCase());
 button($('tools'),'Back',()=>go(key==='settings'?'overview':section));
 const form=el('form',view,undefined,'box editor');
 const grid=el('div',form,undefined,'fields');
 let item;
 if(key==='pages'){
  item=data.pages[index];
  field(grid,item,'title','Page title','text',true).maxLength=250;
  field(grid,item,'description','Search description','area',true).maxLength=600;
  el('h2',grid,'Page content','wide');
  let fieldIndex = 0;
  if (item.sections?.length) {
    for (const [index, entry] of item.sections.entries()) {
      const details = el('details', grid, undefined, 'wide page-editor-section');
      details.open = index === 0;
      el('summary', details, entry.title);
      const sectionFields = el('div', details, undefined, 'fields');
      item.fields.slice(fieldIndex, fieldIndex + entry.count).forEach((fieldData, i) => {
        field(sectionFields,fieldData,'value',fieldData.label+' '+(i+1),
          fieldData.value.length>65||fieldData.label==='Paragraph'?'area':'text',true);
      });
      fieldIndex += entry.count;
    }
    form.addEventListener('invalid', event => {
      const group = event.target.closest('details');
      if (group) group.open = true;
    }, true);
  } else {
    item.fields.forEach((fieldData,i)=>{
      field(grid,fieldData,'value',fieldData.label+' '+(i+1),
        fieldData.value.length>65||fieldData.label==='Paragraph'?'area':'text',true);
    });
  }
  if (item.previousHomeEdits?.length) {
    const previous = el('details', grid, undefined, 'wide');
    el('summary', previous, 'Earlier edits to replaced homepage sections');
    item.previousHomeEdits.forEach(field => el('p', previous, field.label + ' · ' + field.value));
  }
  link($('tools'),'View page',index+'.html');
 }else{
  if(key==='settings')item=data.settings;
  else if(creating){
   item=Object.fromEntries(fields[key].map(k=>[k,'']));
   Object.assign(item,{id:crypto.randomUUID(),published:false});
   if(key==='reports')item.date=new Date().toISOString().slice(0,10);
   if(key==='people')item.group='Leadership';
   if(key==='tiers')item.featured=false;
   if(key==='reports')data[key].unshift(item);else data[key].push(item);
  }else item=data[key][index];
  for(const k of fields[key]){
   if(k==='url'||k==='image'){upload(grid,item,k);continue}
   const type=({group:'select',bio:'area',date:'date',summary:'area',body:'area',details:'area',deliverables:'area',featured:'checkbox',rates:'area',email:'email',projects:'email'})[k]||'text';
   const input=field(grid,item,k,labels[k],type,key==='settings'||['name','title','price','date','category','role','rates','headline','discount'].includes(k));
   if(k==='body')input.rows=12;
   if(["facebook","twitter","linkedin","instagram","youtube","tiktok"].includes(k)){input.type='url';input.pattern='https://.+';}
   if(k==='whatsapp')input.pattern='[0-9]{8,15}';
   if(k==='rates')el('small',input.parentNode,'Separate the name and price with a vertical bar.');
  }
  if(groups[key])field(grid,item,'published',labels.published,'checkbox');
 }
 const actions=el('div',form,undefined,'actions save');
 el('button',actions,'Save changes').type='submit';
 button(actions,'Cancel',()=>go(key==='settings'?'overview':section));
 if(groups[key]&&!creating)button(actions,'Delete',()=>{
   if(!confirm('Delete '+(item.name||item.title)+' from this website?'))return;
   const next=structuredClone(state.data);next[key].splice(index,1);save(next,()=>go(section));
 },'danger quiet');
 form.onsubmit=e=>{
  e.preventDefault();
  if(item.url&&!/^(https:\/\/|\/api\/media\/)/.test(item.url))return notice('Enter a link starting with https:// or upload a PDF.',true);
  if(item.rates&&!item.rates.split('\n').filter(Boolean).every(line=>line.split('|').length===2))return notice('Use a vertical bar between each region and price.',true);
  save(data,()=>go(section));
 };
}

function loadInbox(start){
 task(async()=>{
  const result=await api('inbox?offset='+start);if(!start)inbox=result;
  offset=start;clear('Enquiries');
  button($('tools'),'Refresh',()=>loadInbox(offset));
  if(!result.items.length)el('p',view,'No enquiries yet.');
  for(const item of result.items){
    const card=el('article',view,undefined,'box');
    el('small',card,item.received+' UTC · '+item.id.slice(0,8).toUpperCase());
    el('h3',card,item.name);
    el('p',card,[item.org,item.email,item.phone].filter(Boolean).join(' · '));
    el('strong',card,[item.service,item.pkg].filter(Boolean).join(' · '));
    el('p',card,item.msg);
    const select=el('select',el('label',card,'Status'));
    for(const value of ['New','In progress','Closed'])select.add(new Option(value,value));
    select.value=item.status;
    select.onchange=()=>task(async()=>{
      try{await api('inbox','PATCH',{id:item.id,status:select.value});item.status=select.value;notice('Status updated.')}
      catch(err){select.value=item.status;throw err}
    });
  }
  if(offset)button(view,'Previous',()=>loadInbox(offset-50));
  if(result.more)button(view,'Next',()=>loadInbox(offset+50));
 });
}
$('login').onsubmit=async event=>{
 event.preventDefault();if(busy)return;
 busy=true;token=event.target.elements.key.value.trim();event.target.reset();
 $('error').textContent='Signing in…';
 try{
  [state,inbox]=await Promise.all([api('content'),api('inbox')]);
  $('gate').hidden=true;$('dashboard').hidden=false;go('overview');
 }catch{signOut();$('error').textContent='Could not sign in. Check the access key and site connection.'}
 finally{busy=false}
};
$('logout').onclick=()=>{if(leave())signOut()};
window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=true}});
window.addEventListener('pagehide',signOut);
