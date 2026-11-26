'use strict';
/** Servidor demostrativo local. Sin dependencias externas. NO destinado a producción. */
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const ROOT = path.join(__dirname,'public');
const FILE = process.env.MEDISENIOR_DATA || path.join(__dirname,'data.json');
const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '127.0.0.1';
const sessions = new Map();
const now = ()=>Date.now();
const uid = ()=>crypto.randomUUID();
const hash = (password,salt)=>crypto.pbkdf2Sync(password,salt,180000,32,'sha256').toString('hex');
const makeUser = (id,name,email,role,password)=>{const salt=crypto.randomBytes(16).toString('hex'); return {id,name,email,role,salt,hash:hash(password,salt)};};
function seed(){
 return {users:[makeUser('adult-1','Elena (demo)','elena@demo.cl','adulto','Medi2026!'),makeUser('carer-1','Ana (demo)','ana@demo.cl','cuidador','Medi2026!')], medications:[],appointments:[],connections:[],alerts:[]};
}
function load(){ if(!fs.existsSync(FILE)){const db=seed();save(db);return db;}return JSON.parse(fs.readFileSync(FILE,'utf8')); }
function save(db){fs.mkdirSync(path.dirname(FILE),{recursive:true});const tmp=FILE+'.tmp';fs.writeFileSync(tmp,JSON.stringify(db,null,2));fs.renameSync(tmp,FILE);}
let db=load();
function send(res,code,data){const buf=Buffer.from(JSON.stringify(data));res.writeHead(code,{'Content-Type':'application/json; charset=utf-8','Content-Length':buf.length,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(buf);}
function fail(code,message){const e=new Error(message);e.status=code;throw e;}
function requireUser(req){const token=(req.headers.authorization||'').replace(/^Bearer /,'');const session=sessions.get(token);if(!session)fail(401,'Inicia sesión para continuar.');const u=db.users.find(x=>x.id===session);if(!u)fail(401,'Sesión inválida.');return u;}
function ownRecord(list,id,owner){const x=list.find(x=>x.id===id&&x.owner===owner);if(!x)fail(404,'Registro no encontrado.');return x;}
function requireAdult(u){if(u.role!=='adulto')fail(403,'Solo el adulto mayor puede realizar esta acción.');}
function connection(u,carerId){const x=db.connections.find(c=>c.owner===u.id&&c.carerId===carerId);if(!x)fail(404,'La persona no pertenece a tu red de apoyo.');return x;}
function medication(body){const name=String(body.name||'').trim(),dose=String(body.dose||'').trim();const times=body.times;if(!name||name.length>100)fail(400,'Ingresa un nombre válido (máximo 100 caracteres).');if(!dose||dose.length>100)fail(400,'Ingresa una dosis informativa (máximo 100 caracteres).');if(!Array.isArray(times)||!times.length||times.length>12||times.some(t=>!/^([01]\d|2[0-3]):[0-5]\d$/.test(t)))fail(400,'Indica al menos un horario válido HH:MM.');if(new Set(times).size!==times.length)fail(400,'No se permiten horarios duplicados.');return {name,dose,times:[...times].sort()};}
function appointment(body){
 const title=String(body.title||'').trim(),datetime=String(body.datetime||'');
 if(!title||title.length>120)fail(400,'Ingresa la descripción o especialidad.');
 // datetime-local supplies a wall-clock date/time without a time zone. Validate
 // calendar components against UTC ONLY for canonical validation; do not shift
 // the stored appointment according to the server's time zone.
 if(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(datetime))fail(400,'Fecha u hora inválida.');
 const parsed=new Date(datetime+':00Z');
 if(!Number.isFinite(parsed.valueOf())||parsed.toISOString().slice(0,16)!==datetime)fail(400,'Fecha u hora inválida.');
 return {title,datetime};
}
function permitted(u){return db.connections.filter(c=>c.carerId===u.id).map(c=>({adult:db.users.find(x=>x.id===c.owner)?.name||'Adulto mayor',owner:c.owner,medications:db.medications.filter(m=>m.owner===c.owner&&c.medIds.includes(m.id)),appointments:db.appointments.filter(a=>a.owner===c.owner&&c.appIds.includes(a.id))}));}
function manageAlerts(u){ // Alerta dentro de aplicación cuando el horario coincide, sin suponer servicio push en segundo plano
 const minute=new Date().toTimeString().slice(0,5); const day=new Date().toLocaleDateString('en-CA');
 for(const m of db.medications.filter(m=>m.owner===u.id)) for(const time of m.times){
  if(time!==minute)continue;
  const key=`${m.id}:${day}:${time}`;
  if(!db.alerts.some(a=>a.owner===u.id&&a.key===key))db.alerts.push({id:uid(),owner:u.id,key,title:`Medicamento: ${m.name}`,detail:`Horario ${time}. Consulta las indicaciones de tu profesional.`,createdAt:new Date().toISOString(),type:'medicamento'});
 }
 db.alerts=db.alerts.slice(-1000);save(db);
}
async function api(req,res,url){
 const method=req.method, p=url.pathname;
 if(p==='/api/login'&&method==='POST'){
  const b=await bodyJson(req),email=String(b.email||'').trim().toLowerCase();const u=db.users.find(x=>x.email===email);
  const valid=u&&crypto.timingSafeEqual(Buffer.from(hash(String(b.password||''),u.salt),'hex'),Buffer.from(u.hash,'hex'));
  if(!valid)fail(401,'Correo o contraseña incorrectos.');const token=crypto.randomBytes(32).toString('hex');sessions.set(token,u.id);return send(res,200,{token,user:{id:u.id,name:u.name,email:u.email,role:u.role}});
 }
 const u=requireUser(req);
 if(p==='/api/logout'&&method==='POST'){sessions.delete((req.headers.authorization||'').replace(/^Bearer /,''));return send(res,200,{ok:true});}
 if(p==='/api/me'&&method==='GET')return send(res,200,{id:u.id,name:u.name,role:u.role});
 if(u.role==='cuidador'){
  if(p==='/api/shared'&&method==='GET')return send(res,200,permitted(u));
  fail(403,'El cuidador solo puede consultar datos compartidos.');
 }
 requireAdult(u);
 if(p==='/api/medications'&&method==='GET')return send(res,200,db.medications.filter(m=>m.owner===u.id));
 if(p==='/api/medications'&&method==='POST'){const b=medication(await bodyJson(req));const record={id:uid(),owner:u.id,...b};db.medications.push(record);save(db);return send(res,201,record);}
 let match=p.match(/^\/api\/medications\/([\w-]+)$/);
 if(match){const record=ownRecord(db.medications,match[1],u.id);
  if(method==='PUT'){Object.assign(record,medication(await bodyJson(req)));save(db);return send(res,200,record);}
  if(method==='DELETE'){db.medications=db.medications.filter(x=>x.id!==record.id);for(const c of db.connections)c.medIds=c.medIds.filter(id=>id!==record.id);save(db);return send(res,200,{ok:true});}
 }
 if(p==='/api/appointments'&&method==='GET')return send(res,200,db.appointments.filter(a=>a.owner===u.id).sort((a,b)=>a.datetime.localeCompare(b.datetime)));
 if(p==='/api/appointments'&&method==='POST'){const b=appointment(await bodyJson(req));if(db.appointments.some(a=>a.owner===u.id&&a.title===b.title&&a.datetime===b.datetime))fail(409,'Esta cita ya está registrada.');const record={id:uid(),owner:u.id,...b};db.appointments.push(record);save(db);return send(res,201,record);}
 match=p.match(/^\/api\/appointments\/([\w-]+)$/);
 if(match){const record=ownRecord(db.appointments,match[1],u.id);
  if(method==='PUT'){const b=appointment(await bodyJson(req));if(db.appointments.some(a=>a.owner===u.id&&a.id!==record.id&&a.title===b.title&&a.datetime===b.datetime))fail(409,'Esta cita ya está registrada.');Object.assign(record,b);save(db);return send(res,200,record);}
  if(method==='DELETE'){db.appointments=db.appointments.filter(a=>a.id!==record.id);for(const c of db.connections)c.appIds=c.appIds.filter(id=>id!==record.id);save(db);return send(res,200,{ok:true});}
 }
 if(p==='/api/connections'&&method==='GET')return send(res,200,db.connections.filter(c=>c.owner===u.id).map(c=>({...c,name:db.users.find(x=>x.id===c.carerId)?.name,email:db.users.find(x=>x.id===c.carerId)?.email})));
 if(p==='/api/connections'&&method==='POST'){const b=await bodyJson(req);const caregiver=db.users.find(x=>x.email===String(b.email||'').trim().toLowerCase()&&x.role==='cuidador');if(!caregiver)fail(404,'No existe una cuenta de cuidador con ese correo.');if(db.connections.some(x=>x.owner===u.id&&x.carerId===caregiver.id))fail(409,'Esta persona ya está en la red.');const c={id:uid(),owner:u.id,carerId:caregiver.id,medIds:[],appIds:[]};db.connections.push(c);save(db);return send(res,201,c);}
 match=p.match(/^\/api\/connections\/([\w-]+)$/);
 if(match){const c=db.connections.find(x=>x.id===match[1]&&x.owner===u.id);if(!c)fail(404,'Persona no encontrada.');
  if(method==='PUT'){const b=await bodyJson(req);if(!Array.isArray(b.medIds)||!Array.isArray(b.appIds))fail(400,'Selecciona registros válidos.');if(b.medIds.some(id=>!db.medications.some(m=>m.id===id&&m.owner===u.id))||b.appIds.some(id=>!db.appointments.some(a=>a.id===id&&a.owner===u.id)))fail(400,'Solo puedes compartir tus propios registros.');c.medIds=[...new Set(b.medIds)];c.appIds=[...new Set(b.appIds)];save(db);return send(res,200,c);}
  if(method==='DELETE'){db.connections=db.connections.filter(x=>x.id!==c.id);save(db);return send(res,200,{ok:true});}
 }
 if(p==='/api/alerts'&&method==='GET'){manageAlerts(u);return send(res,200,db.alerts.filter(a=>a.owner===u.id).slice(-40).reverse());}
 fail(404,'Ruta no encontrada.');
}
async function bodyJson(req){let s='';for await(const chunk of req){s+=chunk;if(s.length>20000)fail(413,'Datos demasiado grandes.');}try{return JSON.parse(s||'{}');}catch{fail(400,'JSON inválido.');}}
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.png':'image/png'};
const server=http.createServer(async(req,res)=>{
 try{const url=new URL(req.url,'http://localhost');if(url.pathname.startsWith('/api/'))return await api(req,res,url);
 if(req.method!=='GET')return send(res,405,{error:'Método no permitido.'});
 const pathname=url.pathname==='/'?'/index.html':url.pathname;
 const target=path.resolve(ROOT,'.'+decodeURIComponent(pathname));if(!target.startsWith(ROOT+path.sep))return send(res,403,{error:'Acceso denegado.'});
 const bytes=fs.readFileSync(target);res.writeHead(200,{'Content-Type':mime[path.extname(target)]||'application/octet-stream','X-Content-Type-Options':'nosniff','Cache-Control':target.endsWith('service-worker.js')?'no-cache':'max-age=60'});return res.end(bytes);
 }catch(e){if(e.code==='ENOENT')return send(res,404,{error:'Archivo no encontrado.'});return send(res,e.status||500,{error:e.status?e.message:'Error interno.'});}
});
if(require.main===module){server.listen(PORT,HOST,()=>console.log(`MediSenior ejecutándose en http://${HOST}:${PORT}`));}
module.exports={server,hash,seed,medication,appointment};
