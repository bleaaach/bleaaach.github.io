import T from './lib/three-runtime.js';
const $ = id => document.getElementById(id);
const { groups } = window.J501_ASSEMBLY;
const params = new URLSearchParams(location.search);
const embedMode = params.get('embed') === '1';
const words = {
  light: ['浅色', 'Light'],
  dark: ['深色', 'Dark'],
  toLight: ['切换到浅色背景', 'Switch to light background'],
  toDark: ['切换到深色背景', 'Switch to dark background'],
  toEnglish: ['切换到英语', 'Switch to English'],
  toChinese: ['切换到中文', 'Switch to Chinese'],
  switch: ['切换形态', 'Switch view'],
  assembled: ['整机', 'Assembled'],
  exploded: ['爆炸图', 'Exploded'],
  cooler: ['散热盖', 'Cooling assembly'],
  compute: ['计算模组', 'Compute module'],
  carrier: ['载板', 'Carrier board'],
  base: ['底外壳', 'Base enclosure'],
  performance: ['模组性能', 'Module performance'],
  ai: ['AI 算力', 'AI performance'],
  memory: ['内存', 'Memory'],
  gpu: ['2048 核 NVIDIA Ampere · 1.3 GHz', '2048-core NVIDIA Ampere · 1.3 GHz'],
  cpu: ['12 核 Arm Cortex-A78AE · 2.2 GHz', '12-core Arm Cortex-A78AE · 2.2 GHz'],
  interfaces: ['载板核心接口', 'Core carrier interfaces'],
  ethernet: ['以太网 RJ45', 'RJ45 Ethernet'],
  db9: ['DB9 串口', 'DB9 serial'],
  power: ['直流电源', 'DC power'],
  ssdInterface: ['NVMe SSD · 2 × M.2 Key M', 'NVMe SSD · 2 × M.2 Key M'],
  modemInterface: ['4G/5G · M.2 Key B（模组选配）', '4G/5G · M.2 Key B (optional module)'],
  selector: ['查看完整产品选型 ↗', 'Explore all products ↗'],
  wiki: ['查看官方规格 ↗', 'Official specifications ↗'],
  model: ['J5012 交互式三维模型', 'J5012 interactive 3D model'],
  loading: ['正在载入 3D 模型…', 'Loading 3D model…'],
  fail: ['3D 模型载入失败，请刷新重试。', 'Unable to load the 3D model. Refresh to retry.']
};
let language = 0, dark = false, dirty = true, failed = false, target = 1;
try {
  language = localStorage.getItem('j5012-overview-language') === 'en' ? 1 : 0;
  dark = localStorage.getItem('j5012-overview-theme') === 'dark';
} catch {}
const query = params.get('lang');
if (query === 'en') language = 1; else if (query === 'zh') language = 0;
// The embed sits on the compare page's light stage, so it never inherits a dark preference.
if (embedMode) dark = false;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const mobile = matchMedia('(max-width: 760px)');
const t = key => words[key][language];
function localize() {
  document.documentElement.lang = language ? 'en' : 'zh-CN';
  document.querySelectorAll('[data-copy]').forEach(el => el.textContent = t(el.dataset.copy));
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  $('theme').textContent = t(dark ? 'light' : 'dark');
  $('theme').setAttribute('aria-label', t(dark ? 'toLight' : 'toDark'));
  $('language').textContent = language ? 'ZH' : 'EN';
  $('language').lang = language ? 'zh-CN' : 'en';
  $('language').title = t(language ? 'toChinese' : 'toEnglish');
  $('stage').setAttribute('aria-label', t('model'));
  $('viewport').querySelector('canvas')?.setAttribute('aria-label', t('model'));
  $('switch').textContent = t('switch');
  $('shape').textContent = t(target ? 'exploded' : 'assembled');
  $('toExploded').setAttribute('aria-pressed', String(!!target));
  $('toAssembled').setAttribute('aria-pressed', String(!target));
  $('message').textContent = t(failed ? 'fail' : 'loading');
  dirty = true;
}
$('theme').onclick = () => {
  dark = !dark;
  try { localStorage.setItem('j5012-overview-theme', dark ? 'dark' : 'light'); } catch {}
  localize();
};
$('language').onclick = () => {
  language = 1 - language;
  try { localStorage.setItem('j5012-overview-language', language ? 'en' : 'zh-CN'); } catch {}
  localize();
};
localize();
// The compare page owns the site language switch, so the embed takes its language
// from the host instead of its own toggle.
if (embedMode) window.addEventListener('message', event => {
  if (event.origin !== location.origin || event.data?.type !== 'j5012:lang') return;
  const next = event.data.lang === 'zh' ? 0 : 1;
  if (next === language) return;
  language = next;
  localize();
});

// A broad reflection and two narrower edge reflections give the common J6015 finishes visible curvature.
function studioEnvironment(renderer){
  const room=new T.Scene();room.background=new T.Color().setRGB(.21,.225,.24);
  const image=document.createElement('canvas');image.width=image.height=96;
  const ctx=image.getContext('2d'),gradient=ctx.createRadialGradient(48,48,3,48,48,48);
  gradient.addColorStop(0,'white');gradient.addColorStop(.55,'#f4f4f4');gradient.addColorStop(1,'black');
  ctx.fillStyle=gradient;ctx.fillRect(0,0,96,96);
  const texture=new T.Texture(image);texture.needsUpdate=true;
  const cards=[
    [[-3,3,2],[4.8,3.6],[6.4,6.55,6.8]],
    [[-.7,2.9,-3],[5.2,2.3],[4.7,4.8,5.1]],
    [[.7,-.9,3.4],[3.7,1.45],[2.9,2.85,2.74]],
    [[2.4,1.7,-2.8],[1.1,5.2],[4.3,5.0,6.4]],
    [[2.5,0,3.6],[1.5,5],[2.4,2.25,2.05]],
    [[-.5,-2,-3],[5,2],[.65,.75,.92]]
  ];
  for(const [position,size,rgb] of cards){
    const mat=new T.Basic({map:texture,toneMapped:false});mat.color.setRGB(...rgb);
    const card=new T.Mesh(new T.Plane(...size),mat);card.position.set(...position);card.lookAt(0,0,0);room.add(card);
  }
  const generator=new T.PMREM(renderer),env=generator.fromScene(room,.035);
  for(const card of room.children){card.geometry.dispose();card.material.dispose()}
  texture.dispose();generator.dispose();return env;
}

// Mipmapped object-space grain changes roughness only; the two shells retain their reference base colors.
function makeFinishGrain(){
  const tile=document.createElement('canvas');tile.width=tile.height=128;
  const ctx=tile.getContext('2d'),pixels=ctx.createImageData(128,128);let seed=6871;
  for(let i=0;i<pixels.data.length;i+=4){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    pixels.data[i]=pixels.data[i+1]=pixels.data[i+2]=seed>>>24;pixels.data[i+3]=255;
  }
  ctx.putImageData(pixels,0,0);const texture=new T.Texture(tile);
  texture.wrapS=texture.wrapT=1000;texture.needsUpdate=true;return texture;
}
function applyShellFinish(material,grain){
  if(!['Fine bead-blasted silver aluminium','Black anodized aluminium'].includes(material.name))return;
  material.onBeforeCompile=shader=>{
    shader.uniforms.finishGrain={value:grain};
    shader.vertexShader='varying vec3 finishPosition; varying vec3 finishNormal;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfinishPosition=position; finishNormal=normal;');
    shader.fragmentShader='varying vec3 finishPosition; varying vec3 finishNormal; uniform sampler2D finishGrain;\n'+shader.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
      vec3 w=pow(abs(normalize(finishNormal)),vec3(4.0)); w/=max(dot(w,vec3(1.0)),.001);
      vec3 uvw=finishPosition*30.0;
      float grain=dot(w,vec3(texture2D(finishGrain,uvw.yz).r,texture2D(finishGrain,uvw.xz).r,texture2D(finishGrain,uvw.xy).r));
      roughnessFactor=clamp(roughnessFactor+(grain-.5)*.12,.10,.9);`);
  };
}

async function initialize(){
  const host=$('viewport'),scene=new T.Scene();
  const renderer=new T.Renderer({alpha:true,antialias:true,powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(devicePixelRatio,embedMode?2:1.6));renderer.toneMapping=T.ACES;
  renderer.toneMappingExposure=1.03;
  const canvas=renderer.domElement;host.append(canvas);canvas.tabIndex=0;
  canvas.addEventListener('webglcontextlost',()=>{failed=true;$('message').hidden=false;localize();});
  const env=studioEnvironment(renderer);scene.environment=env.texture;scene.environmentIntensity=.95;
  const key=new T.Light(0xfffaf3,2.45),fill=new T.Light(0xd6e6ff,.86),rim=new T.Light(0xc7defc,1.45);
  key.position.set(-.35,.64,.38);fill.position.set(.5,.24,.28);rim.position.set(.2,.34,-.48);scene.add(key,fill,rim);
  renderer.shadowMap.enabled=true;key.castShadow=true;key.shadow.mapSize.set(1024,1024);
  Object.assign(key.shadow.camera,{left:-.34,right:.34,top:.34,bottom:-.34,near:.08,far:1.4});
  key.shadow.camera.updateProjectionMatrix();key.shadow.normalBias=.00065;key.shadow.bias=-.00018;key.shadow.intensity=.30;
  const decoder=new T.Draco();decoder.setDecoderConfig({type:'js'});decoder.setWorkerLimit(2);
  decoder.setDecoderPath(new URL('./lib/',location.href).href);
  const embedded=window.J501_EMBED;
  if(embedded)decoder._loadLibrary=()=>Promise.resolve(embedded.decoder);
  const loader=new T.GLTF();loader.setDRACOLoader(decoder);
  const camera=new T.Camera(26,1,.005,5);
  const orbit=new T.Orbit(camera,canvas);orbit.enablePan=false;orbit.enableDamping=!reduced.matches;
  orbit.dampingFactor=.14;orbit.minDistance=.065;orbit.maxDistance=2.6;
  orbit.addEventListener('change',()=>{dirty=true;});
  const response=await fetch(embedded?.model||'assets/robotics-j501.glb');
  if(!response.ok)throw Error('GLB '+response.status);
  const gltf=await loader.parseAsync(await response.arrayBuffer(),'');
  const roots=new Map(gltf.scene.children.map(node=>[node.userData.partId,node]));
  if(roots.size!==groups.length)throw Error('Assembly group count mismatch');
  const grain=makeFinishGrain();
  for(const g of groups){
    g.model=roots.get(g.id);
    if(!g.model)throw Error('Missing '+g.id);
    g.origin=g.model.position.clone();
    g.box=new T.Box().setFromObject(g.model);
    const cache=new Map();
    g.model.traverse(m=>{
      if(!m.isMesh)return;
      m.castShadow=true;m.receiveShadow=true;m.geometry.computeBoundingBox();
      if(!cache.has(m.material)){
        const finish=m.material.clone();
        applyShellFinish(finish,grain);
        if(finish.name==='M.2 modem satin shield'){
          const boardTop=m.geometry.boundingBox.min.y+.00072;
          finish.onBeforeCompile=shader=>{
            shader.uniforms.modemBoardTop={value:boardTop};
            shader.vertexShader='varying float modemY;\n'+shader.vertexShader.replace(
              '#include <begin_vertex>','#include <begin_vertex>\nmodemY=position.y;');
            shader.fragmentShader='varying float modemY; uniform float modemBoardTop;\n'+shader.fragmentShader
              .replace('#include <color_fragment>',`#include <color_fragment>
                float pcb=1.0-smoothstep(modemBoardTop-.0001,modemBoardTop+.0001,modemY);
                diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.009,.057,.030),pcb);`)
              .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor*=1.0-pcb;');
          };
        }
        cache.set(m.material,finish);
      }
      m.material=cache.get(m.material);
    });
    scene.add(g.model);
  }
  // Reproduce the printed wordmark on the exposed face of the transfer plate.
  const printCanvas=document.createElement('canvas');
  printCanvas.width=1408;printCanvas.height=256;
  const ink=printCanvas.getContext('2d');
  ink.fillStyle='#c1c4c4';ink.setTransform(21,0,0,21,8,-40);
  ink.fill(new Path2D('m1.6652 7.2641s1.4466-2.1344 4.3351-2.3551v-0.77442c-3.1993 0.25694-5.9698 2.9666-5.9698 2.9666s1.5691 4.5362 5.9698 4.9515v-0.82308c-3.2295-0.40633-4.3351-3.9655-4.3351-3.9655zm4.3351 2.3285v0.75378c-2.4407-0.43513-3.1182-2.9723-3.1182-2.9723s1.1719-1.2982 3.1182-1.5087v0.82713c-1e-3 0-3e-3 -4.5e-4 -4e-3 -4.5e-4 -1.0215-0.12259-1.8195 0.83163-1.8195 0.83163s0.44722 1.6066 1.8233 2.0689m0-6.5926v1.1346c0.0939-0.0073 0.18783-0.01331 0.28227-0.01652 3.6373-0.12259 6.0072 2.9831 6.0072 2.9831s-2.7219 3.3098-5.5577 3.3098c-0.25989 0-0.50321-0.02411-0.73173-0.06454v0.88319c0.19542 0.02481 0.39804 0.03941 0.60947 0.03941 2.6389 0 4.5473-1.3477 6.3951-2.9428 0.30638 0.24537 1.5607 0.84224 1.8185 1.1036-1.757 1.471-5.8518 2.6568-8.1732 2.6568-0.22377 0-0.43867-0.01356-0.6499-0.03394v0.9473h10v-10zm0 2.8654v-0.95647c0.093-0.0065 0.18661-0.01151 0.28227-0.01453 2.6156-0.08215 4.3316 2.2477 4.3316 2.2477s-1.8534 2.5741-3.8407 2.5741c-0.286 0-0.54243-0.04596-0.7732-0.12355v-2.9001c1.0182 0.12304 1.2232 0.57283 1.8354 1.5933l1.3615-1.1481s-0.99388-1.3035-2.6693-1.3035c-0.18224 0-0.35651 0.01279-0.52757 0.03111'));
  ink.setTransform(1,0,0,1,380,32);ink.scale(1024/630.2,192/118.2);ink.translate(-316.2,-33.8);ink.fillStyle='#c1c4c4';
  ink.fill(new Path2D('M578.2 34v118h33.3V34h-33.3zm-262-.2v118.1h33.6V60.2l26.2.1c8.6 0 14.6 2.1 18.7 6.5 5.3 5.6 7.4 14.7 7.4 31.2v53.9h32.6V86.7c0-46.6-29.7-52.9-58.7-52.9h-59.8zm315.7.2v118h54c28.8 0 38.2-4.8 48.3-15.5 7.2-7.5 11.8-24.1 11.8-42.2 0-16.6-3.9-31.4-10.8-40.6C723 37.2 705.2 34 678.6 34h-46.7zm33 25.6h14.3c20.8 0 34.2 9.3 34.2 33.5s-13.4 33.6-34.2 33.6h-14.3V59.6zM530.2 34l-27.8 93.5L475.8 34h-36l38 118h48l38.4-118h-34zm231.4 118h33.3V34h-33.3v118zM855 34l-46.5 117.9h32.8l7.4-20.9h55l7 20.8h35.7L899.5 34H855zm21.6 21.5l20.2 55.2h-41l20.8-55.2z'));
  const logoMap=new T.Texture(printCanvas);logoMap.needsUpdate=true;
  const logo=new T.Mesh(new T.Plane(.046,.046*256/1408),new T.Basic({map:logoMap,transparent:true,depthWrite:false,toneMapped:false}));
  logo.rotation.x=-Math.PI/2;
  const plate=groups.find(g=>g.id==='compute').model.children.find(n=>n.userData.occurrence===82);
  const plateBox=new T.Box().setFromObject(plate);
  logo.position.copy(plateBox.getCenter(new T.Vec()));logo.position.y=plateBox.max.y+.00004;
  plate.worldToLocal(logo.position);plate.add(logo);
  // At separation the interface pad follows the underside of the cooler.
  const compute=groups.find(g=>g.id==='compute'),cooler=groups.find(g=>g.id==='cooler');
  cooler.model.attach(compute.model.children.find(n=>n.userData.occurrence===226));
  // A soft footprint stays immediately under the base. The key light supplies actual inter-part shadows.
  const baseGroup=groups.find(g=>g.id==='base'),baseSize=baseGroup.box.getSize(new T.Vec());
  const mask=document.createElement('canvas');mask.width=256;mask.height=256;
  const brush=mask.getContext('2d');brush.filter='blur(11px)';brush.fillStyle='white';
  brush.fillRect(38,38,180,180);
  const texture=new T.Texture(mask);texture.needsUpdate=true;
  const floorMaterial=new T.Basic({map:texture,color:0x192016,transparent:true,opacity:.18,depthWrite:false,toneMapped:false});
  const floor=new T.Mesh(new T.Plane(baseSize.x*1.27,baseSize.z*1.27),floorMaterial);
  floor.rotation.x=-Math.PI/2;baseGroup.box.getCenter(floor.position);scene.add(floor);
  // Parts travel as four assemblies. Each original transform is preserved at zero separation.
  const layers = {
    cooler: { ids: ['cover','cooler'], travel: .214 },
    compute: { ids: ['compute'], travel: .105 },
    carrier: { ids: ['carrier','gmsl','ssd','modem'], travel: 0 },
    base: { ids: ['base','left','right'], travel: -.115 }
  };
  const up = new T.Vec(0,1,0);
  const svg = $('leaders');
  renderer.shadowMap.autoUpdate = false;
  let amount = 1, transition = null, ready = false;
  for (const layer of Object.values(layers)) {
    layer.members = layer.ids.map(id => groups.find(group => group.id === id));
    layer.box = new T.Box();
    for (const group of layer.members) layer.box.union(group.box);
  }
  if (Object.values(layers).flatMap(layer => layer.ids).length !== groups.length) {
    throw Error('Incomplete assembly');
  }
  function place() {
    for (const layer of Object.values(layers)) {
      for (const group of layer.members) {
        group.model.position.copy(group.origin);
        group.model.position.y += amount * layer.travel;
      }
    }
    floor.position.y = baseGroup.box.min.y + amount * layers.base.travel - .0003;
    renderer.shadowMap.needsUpdate = !transition;
    dirty = true;
  }
  function fittedView(direction, separation) {
    const right = new T.Vec().crossVectors(up,direction).normalize();
    const vertical = new T.Vec().crossVectors(direction,right);
    const fit = new T.Box();
    for (const { box, travel } of Object.values(layers)) {
      for (const x of [box.min.x,box.max.x]) for (const y of [box.min.y,box.max.y]) for (const z of [box.min.z,box.max.z]) {
        const p = new T.Vec(x,y + separation * travel,z);
        fit.expandByPoint(new T.Vec(p.dot(right),p.dot(vertical),p.dot(direction)));
      }
    }
    const size = fit.getSize(new T.Vec());
    const center = fit.getCenter(new T.Vec());
    const height = Math.max(size.y / .88,size.x / (camera.aspect * (mobile.matches ? .74 : .77)));
    return {
      center: right.multiplyScalar(center.x - height * camera.aspect * .06 * separation)
        .addScaledVector(vertical,center.y).addScaledVector(direction,center.z),
      distance: height / (2 * Math.tan(camera.fov * Math.PI / 360))
    };
  }
  function applyView(center, direction, distance) {
    orbit.target.copy(center);
    camera.position.copy(center).addScaledVector(direction,distance);
    camera.lookAt(center);
  }
  const openedDirection = new T.Vec(.22,.27,1).normalize();
  const closedDirection = new T.Vec(.56,.41,1).normalize();
  const yaw = v => Math.atan2(v.x,v.z);
  const pitch = v => Math.atan2(v.y,Math.hypot(v.x,v.z));

  function overlay() {
    const visible = !transition && amount === 1;
    $('layers').hidden = !visible;
    svg.replaceChildren();
    if (!visible) return;
    const stage = host.getBoundingClientRect();
    const layout = svg.getBoundingClientRect();
    for (const [id,layer] of Object.entries(layers)) {
      const point = layer.box.getCenter(new T.Vec());
      point.y += amount * layer.travel;
      const label = document.querySelector('[data-layer="' + id + '"]');
      const projected = point.clone().project(camera);
      const y = (1 - projected.y) * stage.height / 2;
      label.hidden = y < 12 || y > stage.height - 12;
      label.style.top = y + 'px';
      if (mobile.matches || !['compute','carrier'].includes(id) || label.hidden) continue;
      const heading = $(id + '-heading').getBoundingClientRect();
      // The narrow embed drops the spec column, so there is nothing to point at.
      if (!heading.width) continue;
      const right = new T.Vec().crossVectors(up,camera.position.clone().sub(orbit.target).normalize()).normalize();
      const width = layer.box.getSize(new T.Vec());
      point.addScaledVector(right,(Math.abs(right.x)*width.x + Math.abs(right.z)*width.z)*.43);
      const edge = point.project(camera);
      if (Math.abs(edge.x) > 1 || Math.abs(edge.y) > 1) continue;
      const x = (edge.x + 1)*stage.width/2 + stage.left - layout.left;
      const startY = (1-edge.y)*stage.height/2 + stage.top - layout.top;
      const endX = heading.left - layout.left - 8;
      const endY = heading.top - layout.top + heading.height/2;
      const path = document.createElementNS('http://www.w3.org/2000/svg','path');
      path.setAttribute('d',`M${x} ${startY} H${endX-30} L${endX-10} ${endY} H${endX}`);
      const dot = document.createElementNS(path.namespaceURI,'circle');
      dot.setAttribute('cx',x); dot.setAttribute('cy',startY); dot.setAttribute('r',3);
      svg.append(path,dot);
    }
  }
  function resize() {
    renderer.setSize(host.clientWidth,host.clientHeight,false);
    camera.aspect = host.clientWidth / host.clientHeight;
    camera.updateProjectionMatrix();
    if (transition) {
      transition.end = fittedView(transition.direction,target);
    } else {
      const direction = ready ? camera.position.clone().sub(orbit.target).normalize() : openedDirection;
      const view = fittedView(direction,amount);
      applyView(view.center,direction,view.distance);
    }
    dirty = true;
  }
  function go(next) {
    if (next === target) return;
    target = next;
    const center = orbit.target.clone();
    const offset = camera.position.clone().sub(center);
    const distance = offset.length();
    const from = offset.normalize();
    const direction = target ? openedDirection : closedDirection;
    const turn = yaw(direction) - yaw(from);
    // Clear the inertia left by dragging before the scripted move takes control.
    orbit.enableDamping = false;
    orbit.update();
    orbit.enabled = false;
    applyView(center,from,distance);
    transition = {
      lastFrame: null, elapsed: 0,
      amount, center, distance, direction,
      end: fittedView(direction,target),
      yaw: yaw(from),
      turn: Math.atan2(Math.sin(turn),Math.cos(turn)),
      pitch: pitch(from),
      tilt: pitch(direction) - pitch(from)
    };
    localize();
  }
  $('switch').onclick = () => go(1 - target);
  $('toExploded').onclick = () => go(1);
  $('toAssembled').onclick = () => go(0);
  resize();
  place();
  ready = true;
  new ResizeObserver(resize).observe(host);
  new ResizeObserver(() => { dirty = true; }).observe(document.querySelector('aside'));
  $('message').hidden = true;
  $('switch').disabled = false;
  $('toExploded').disabled = false;
  $('toAssembled').disabled = false;
  localize();
  // The compare page fades the iframe in only once the first frame is composed.
  if (embedMode) try { parent.postMessage({ type: 'j5012:ready' }, location.origin); } catch {}

  function draw(now) {
    if (transition) {
      const move = transition;
      // Limit the distance advanced after a delayed frame so it cannot skip a large part of the move.
      move.elapsed += move.lastFrame === null ? 0 : Math.min(now - move.lastFrame,120);
      move.lastFrame = now;
      const progress = reduced.matches ? 1 : Math.min(move.elapsed/1450,1);
      const eased = progress ** 3 * (10 + progress * (-15 + 6 * progress));
      amount = progress === 1 ? target : move.amount + (target - move.amount) * eased;
      const angle = move.yaw + move.turn * eased;
      const elevation = move.pitch + move.tilt * eased;
      const direction = new T.Vec(Math.sin(angle)*Math.cos(elevation), Math.sin(elevation), Math.cos(angle)*Math.cos(elevation));
      const center = move.center.clone().lerp(move.end.center,eased);
      applyView(center,direction,move.distance + (move.end.distance - move.distance) * eased);
      // Reuse the settled shadow map during travel and soften it as the parts lift away.
      key.shadow.intensity = .30 * (1 - Math.sin(Math.PI * eased) ** .5);
      if (progress === 1) {
        transition = null;
        orbit.enabled = true;
        orbit.enableDamping = !reduced.matches;
        key.shadow.intensity = .30;
      }
      place();
    } else {
      orbit.update();
    }
    if (dirty) {
      dirty = false;
      renderer.render(scene,camera);
      overlay();
      canvas.dataset.amount = amount;
      canvas.dataset.layers = Object.keys(layers).length;
    }
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}
initialize().catch(error => {
  console.error(error);
  failed = true;
  $('message').hidden = false;
  localize();
  if (embedMode) try { parent.postMessage({ type: 'j5012:error' }, location.origin); } catch {}
});
