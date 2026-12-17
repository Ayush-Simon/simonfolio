import { channelKnobs, masterKnobs } from "./deck-controls";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

// Model space follows the faceplate in centimetres, with Y pointing upward.
export function createController() {
  const group = new THREE.Group();
  const batches = new Map<string, THREE.BufferGeometry[]>();
  const face = document.createElement("canvas");
  face.width = 2048;
  face.height = 1136;
  const ink = face.getContext("2d")!;
  ink.scale(face.width / 48, face.height / 26.6);
  ink.translate(24, 13.3);
  ink.fillStyle = "#282a2c";
  ink.fillRect(-24, -13.3, 48, 26.6);

  function print(text: string, x: number, z: number, size = .34, color = "#d3d4d1") {
    ink.fillStyle = color;
    ink.textAlign = "center";
    ink.font = `600 ${size}px Arial, sans-serif`;
    ink.fillText(text, x, z);
  }
  function add(geometry: THREE.BufferGeometry, x: number, y: number, z: number, color: string) {
    geometry.translate(x, y, z);
    const batch = batches.get(color) ?? [];
    batch.push(geometry);
    batches.set(color, batch);
  }
  function box(x: number, z: number, w: number, d: number, h: number, color: string, base = 0) {
    add(new THREE.BoxGeometry(w, h, d).toNonIndexed(), x, base + h/2, z, color);
  }
  function disc(x: number, z: number, radius: number, h: number, color: string, base = 0, segments = 32) {
    add(new THREE.CylinderGeometry(radius, radius * 1.025, h, segments).toNonIndexed(), x, base + h/2, z, color);
  }
  function knob(x: number, z: number, label: string) {
    print(label, x, z - .98);
    disc(x,z,.63,.17,"#94968e");
    disc(x,z,.52,.87,"#151719",.17,16);

  }
  function fader(x: number, z: number, horizontal = false) {
    box(x,z,horizontal?6:.2,horizontal?.2:4.7,.05,"#090909");
    for (let i=-2;i<=2;i++) {
      box(x+(horizontal?i*1.32:.45),z+(horizontal?.45:i),horizontal?.05:.32,horizontal?.3:.05,.025,"#999b96");
    }
  }
  const body = new RoundedBoxGeometry(48.2, 3.15, 27.25, 3, .55);
  add(body,0,-1.59,0,"#202225");
  for (const side of [-1,1]) {
    const x = side*15;
    const z = -2.8;
    disc(x,z,5.84,.32,"#101214",0,96);
    disc(x,z,5.62,.65,"#707378",.32,96);
    disc(x,z,5.44,.27,"#242629",.97,96);
    for (let i=0;i<72;i++) {
      const a=i*Math.PI/36;
      const tooth=new THREE.BoxGeometry(.12,.36,.24).toNonIndexed();
      tooth.rotateY(-a);
      add(tooth,x+5.58*Math.cos(a),.69,z+5.58*Math.sin(a),"#333639");
    }
    disc(x,z,4.95,.08,"#4c4f51",1.24,96);
    disc(x,z,4.85,.09,"#242628",1.32,96);
    disc(x,z,2.32,.04,"#2e3134",1.41,80);

    for(let i=0;i<4;i++){
      const px=x-3.15+i*2.1;
      print(["HOT CUE","PAD FX","BEAT JUMP","SAMPLER"][i],px,4.35);
      box(px,5.02,1.65,.52,.18,"#9c9f98");
      for(const pz of [7.10,9.44]){
        box(px,pz,1.91,1.88,.22,"#101214");
        box(px,pz,1.70,1.63,.18,i===0&&pz===7.10?"#ee9954":"#acaaa1",.22);
      }
      const loopX=x-3.7+i*2.05;
      print(["IN","OUT","4 BEAT","SYNC"][i],loopX,-11.45);
      box(loopX,-10.55,1.3,.66,.21,i<2?"#e79643":"#9fa29c");
    }
    for (const [pz,label,color] of [[6.7,"CUE","#f2a356"],[9.65,"▶","#99cda6"]] as const){
      const px=x-6.25;
      disc(px,pz,1.01,.2,color);
      disc(px,pz,.84,.17,"#25272b",.2);
      print(label,px,pz-1.27);
    }
    fader(x+6.0,7.5);
    print("TEMPO",x+6,4.5);
    const mx=side*2.25;
    for(const [i,label] of channelKnobs.entries())knob(mx,-9.45+i*2.62,label.toUpperCase());
    box(mx,3.42,1.3,.65,.22,"#d0984c");
    fader(mx,6.76);
    for(let i=0;i<9;i++)box(side*.27,4+i*.38,.24,.23,.04,i<2?"#e6a351":"#97b993");
  }
  for (const {name,x,z} of masterKnobs) knob(x,z,name.toUpperCase());
  for (const x of [-3.5,3.5]) {
    print("LOAD",x,-12.35);
    box(x,-11.72,1.4,.55,.18,"#71746e");
  }
  for (const [z,label] of [[-8.2,"BEAT FX"],[-6.7,"FX SELECT"],[-5.2,"BEAT"]] as const) {
    print(label,6.55,z-.5,.25);
    box(6.55,z,1.08,.48,.18,"#737671");
  }
  disc(6.55,-.74,.54,.16,"#e59649");
  print("ON / OFF",6.55,.38,.24);
  for (const [z,label] of [[-.5,"SMART CFX"],[2.0,"SMART FADER"]] as const) {
    print(label,-6.55,z-.55,.25);
    box(-6.55,z,1.2,.55,.18,"#92968b");
  }
  fader(0,11.12,true);
  print("Pioneer DJ",16,12.13,1.02);
  print("DDJ-FLX4",-18.4,12.04,.62);
  print("SMART FADER",0,9.72,.24);
  for(const x of [-5.3,5.3]){
    ink.fillStyle="#686b67"; ink.fillRect(x,-12,.035,24);
  }
  for(const [x,z] of [[-22,-11.8],[22,-11.8],[-22,11.8],[22,11.8]]){
    disc(x,z,.19,.045,"#141616");box(x,z,.21,.04,.02,"#686a66",.045);
  }
  for(const [color,geometries] of batches){
    const mesh=new THREE.Mesh(mergeGeometries(geometries),new THREE.MeshStandardMaterial({color,roughness:.52,metalness:.20}));
    group.add(mesh);
    geometries.forEach(g=>g.dispose());
  }
  const texture=new THREE.CanvasTexture(face);
  texture.colorSpace=THREE.SRGBColorSpace;
  const panel=new THREE.Mesh(new THREE.PlaneGeometry(47.55,26.42),new THREE.MeshStandardMaterial({map:texture,roughness:.76}));
  panel.rotation.x=-Math.PI/2;
  panel.position.y=.009;
  group.add(panel);
  return group;
}
