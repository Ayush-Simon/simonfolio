import * as THREE from "three";
import { createController } from "./flx4";

export function mountDeck(canvas: HTMLCanvasElement) {
  const compact = canvas.clientWidth < 650 || matchMedia("(pointer: coarse)").matches;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: !compact, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, compact ? 1.25 : 1.6));
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-32,32,20,-20,.1,300);
  camera.position.set(0,69,42);
  camera.lookAt(0,0,0);
  const deck = createController();
  scene.add(deck, new THREE.HemisphereLight(0xfef6df,0x787e91,2.2));
  const key = new THREE.DirectionalLight(0xfff2d8,3);
  key.position.set(-16,34,12);
  const rim = new THREE.DirectionalLight(0xacbeff,2.6);
  rim.position.set(25,18,-20);
  scene.add(key,rim);
  const controls = canvas.parentElement!.querySelector<HTMLElement>(".deck-surface")!;
  const point = new THREE.Vector3();
  const bounds = new THREE.Box3().setFromObject(deck);
  const viewBounds = new THREE.Box3();
  const viewMatrix = new THREE.Matrix4();
  camera.updateMatrixWorld();
  function project(x: number, z: number) {
    point.set(x, 1, z).applyMatrix4(deck.matrixWorld).project(camera);
    return [(point.x + 1) * width / 2, (1 - point.y) * height / 2];
  }
  let width=0,height=0;
  return {
    draw(progress: number) {
      const w=canvas.clientWidth,h=canvas.clientHeight;
      if (!w || !h) return;
      if(w!==width || h!==height){
        width=w; height=h;
        renderer.setSize(w,h,false);
      }
      deck.rotation.set(.04+.12*Math.sin(progress*Math.PI), (progress-.5)*.46, .03-progress*.06);
      deck.position.x = (progress - .5) * (w < 650 ? 1 : 7);
      deck.updateMatrixWorld();
      viewMatrix.multiplyMatrices(camera.matrixWorldInverse, deck.matrixWorld);
      viewBounds.copy(bounds).applyMatrix4(viewMatrix);
      const halfHeight = Math.max(-viewBounds.min.y, viewBounds.max.y) + 1;
      const halfWidth = Math.max(w < 650 ? 25 : 27, halfHeight * w / h,
        -viewBounds.min.x + 1, viewBounds.max.x + 1);
      camera.left = -halfWidth;
      camera.right = halfWidth;
      camera.top = halfWidth * h / w;
      camera.bottom = -camera.top;
      camera.updateProjectionMatrix();
      renderer.render(scene,camera);
      // Orthographic projection maps the entire control plane to one affine transform.
      const [x,y] = project(0,0);
      const [rightX,rightY] = project(1,0);
      const [downX,downY] = project(0,1);
      controls.style.transform = `matrix(${(rightX-x)/20},${(rightY-y)/20},${(downX-x)/20},${(downY-y)/20},${x},${y})`;
    },
    dispose() {
      deck.traverse(object=>{
        if(object instanceof THREE.Mesh){
          object.geometry.dispose();
          object.material.map?.dispose();
          object.material.dispose();
        }
      });
      renderer.dispose();
    }
  };
}
