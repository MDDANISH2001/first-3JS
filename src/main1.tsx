import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/orbitControls.js";
// import image from "../../../../Softwares/wallpapers/thanos_4k_hd_avengers_endgame-3840x2160.jpg";
const scene = new THREE.Scene();

// const lightMapTexture = new THREE.TextureLoader().load(image);
const cubeGeometry = new THREE.BoxGeometry(3, 3, 3);
const cubeMaterial = new THREE.MeshBasicMaterial({
  color: "blue",
  wireframe: true,

  // lightMap: lightMapTexture,
  // lightMapIntensity: 0.8,
});
const cubeMesh = new THREE.Mesh(cubeGeometry, cubeMaterial);
// cubeMesh.position.y = -3;
// cubeMesh.scale.setScalar(0.5)

// const cubeMesh2 = new THREE.Mesh(cubeGeometry, cubeMaterial);
// cubeMesh2.position.x = 5;
// const cubeMesh3 = new THREE.Mesh(cubeGeometry, cubeMaterial);
// cubeMesh3.position.x = -5;

// // creating a group of mesh
// const group = new THREE.Group();
// group.add(cubeMesh);
// group.add(cubeMesh2);
// group.add(cubeMesh3);

//scalling & positioning the group
// group.scale.x = 0.5;
// group.position.y = 2;

// scene.add(group);

// setting the position of the cube
// const tempVector = new THREE.Vector3(1,0,0);
// cubeMesh.position.copy(tempVector);

// to show the x, y, z axis on the screen.
const axisHelper = new THREE.AxesHelper(10);
scene.add(axisHelper);
scene.add(cubeMesh);

cubeMesh.rotation.y = THREE.MathUtils.degToRad(45);
//creating adding camera
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  30
); //field of view, aspect ratio, near, far

camera.position.z = 5;
camera.position.y = 5;
camera.position.x = 5;

console.log("distance between the camera and the object: ", cubeMesh.position.distanceTo(camera.position));
scene.add(camera);

//initialize the renderer
const canvas = document.querySelector("canvas.threejs") as HTMLCanvasElement;
const renderer = new THREE.WebGLRenderer({ 
  canvas: canvas,
  antialias: true,
});

const maxPixelRatio = Math.max(window.devicePixelRatio, 2);
renderer.setPixelRatio(maxPixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);

// initialize the orbit controls
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.autoRotate = true;

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight; //update the camera aspect ratio
  camera.updateProjectionMatrix(); //update the camera
  renderer.setSize(window.innerWidth, window.innerHeight); //set the size of the renderer
});

//intialize the clock 
const clock = new THREE.Clock();
let previousTime = 0;

//redner the scene
const renderLoop = () => {
  // camera.aspect = window.innerWidth / window.innerHeight; //update the camera aspect ratio
  // camera.updateProjectionMatrix(); //update the camera
  // controls.update(); //update the controls
  
  const currentTime = clock.getElapsedTime();
  const delta = currentTime - previousTime;
  
  cubeMesh.rotation.y += THREE.MathUtils.degToRad(1) * delta * 20; //rotate the cube

  // cubeMesh.position.x += 1 * delta;

  cubeMesh.scale.x = Math.sin(currentTime) + 2;

  previousTime = currentTime;
  renderer.setSize(window.innerWidth, window.innerHeight); //set the size of the renderer
  renderer.render(scene, camera); //render the scene
  window.requestAnimationFrame(renderLoop);
};
renderLoop();
