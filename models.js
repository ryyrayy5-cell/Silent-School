/* ===== PEMBINA MODEL DARI SPESIFIKASI JSON (models-data.js) ===== */
const MODEL_MATS={};
function specMat(key,pal,shine){
  if(key==='eye')return new THREE.MeshBasicMaterial({color:0x101010});
  const hex=(typeof key==='number')?key:(pal[key]!==undefined?pal[key]:0x808080);
  return P(hex,{shininess:shine});
}
function buildSpec(spec,pal,s){
  const root=new THREE.Group(),named={};
  const shine=spec.shine||14;
  const make=(node,parent)=>{
    let obj;
    if(node.type==='ell'){
      obj=new THREE.Mesh(new THREE.SphereGeometry(1,16,12),specMat(node.color,pal,shine));
      obj.scale.set(node.r[0]*s,node.r[1]*s,node.r[2]*s);
    }else if(node.type==='lathe'){
      const pts=node.points.map(([x,y])=>new THREE.Vector2(x*s,y*s));
      obj=new THREE.Mesh(new THREE.LatheGeometry(pts,24),specMat(node.color,pal,shine));
    }else{
      obj=new THREE.Group();
    }
    if(node.p)obj.position.set(node.p[0]*s,node.p[1]*s,node.p[2]*s);
    if(node.id)named[node.id]=obj;
    obj.castShadow=true;
    parent.add(obj);
    (node.children||[]).forEach(c=>make(c,obj));
    return obj;
  };
  spec.parts.forEach(p=>make(p,root));
  root.traverse(o=>{if(o.isMesh)o.castShadow=true;});
  return {root,named};
}
// makeFolk: Joe & Maryana (adegan keluar) — bina dari models/folk.json
function makeFolk(scale,hair){
  const pal={body:hair?0x3a2a22:0x2a2a30,head:0xd8c4a8,arm:0x2a2a30};
  const {root,named}=buildSpec(MODEL_SPECS.folk,pal,scale);
  root.userData.arm=named.arm;
  return root;
}

const PUPC=[0x050505,0x3a0a0a,0x2c3034,0x3a2a1a];
const SKN={
 puppet:[{n:'Klasik',p:0,c:0x050505,t:'Asal. Tiada kesan.'},{n:'Darah',p:30,c:0x3a0a0a,t:'Kesan visual sahaja.'},{n:'Kabus',p:40,c:0x2c3034,t:'Kesan visual sahaja.'},{n:'Kayu',p:50,c:0x3a2a1a,t:'Kesan visual sahaja.'}],
 player:[
  {n:'Klasik',p:0,pal:{shirt:0x3a4a5a,pants:0x222a33,hair:0x1a1410,skin:0xd8b89a},light:0xffd9a0,tr:'',t:'Asal. Tiada ciri khas.'},
  {n:'Pelajar Hantu',p:25,pal:{shirt:0xdfe6ea,pants:0x3b4a66,hair:0x111111,skin:0xe2c4a8},light:0xa8e8ff,tr:'quiet',t:'Langkah lebih senyap (bunyi langkah 50%).'},
  {n:'Penjaga Malam',p:40,pal:{shirt:0x5a3a1e,pants:0x1d1a16,hair:0x2a1a10,skin:0xc89a72},light:0xffb070,tr:'stam',t:'Stamina susut 25% lebih perlahan semasa lari.'},
  {n:'Pemburu Kabus',p:60,pal:{shirt:0x2e4a3a,pants:0x222222,hair:0x6b5a3a,skin:0xb98a64},light:0xe8ffd0,tr:'both',t:'Langkah senyap dan stamina lebih tahan.'}]};
let skinSel={puppet:0,player:0};
// makeHuman: model pemain (pratonton skin) — bina dari models/player.json
function makeHuman(sc,pal){
  const {root,named}=buildSpec(MODEL_SPECS.player,pal,sc);
  root.userData.arms=[
    {p:named.armL,el:named.elbowL,side:-1},
    {p:named.armR,el:named.elbowR,side:1}];
  root.userData.head=named.head;
  return root;
}
