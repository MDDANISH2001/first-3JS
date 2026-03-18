import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/orbitControls.js";
const scene = new THREE.Scene();

// const lightMapTexture = new THREE.TextureLoader().load(image);

// const vertices = new Float32Array([
//     0,0,0,
//     0,2,0,
//     2,0,0,
// ]);

// const bufferAttribute = new THREE.BufferAttribute(vertices, 3);

// const geometry = new THREE.BufferGeometry();
// geometry.setAttribute("position", bufferAttribute);

//initial the loader
const textureLoader = new THREE.TextureLoader();

//************Grass Texture**************************
// it is a shading and rendering technique that we use to add more depth in realism to the scene.(basically adds the shadow where needed)
const grassAlbedo = textureLoader.load("src/static/textures/whispy-grass-meadow-bl/wispy-grass-meadow_albedo.png");
const grassAo = textureLoader.load("src/static/textures/whispy-grass-meadow-bl/wispy-grass-meadow_ao.png"); 
// it is used to physically displacing the vertices of the mesh.
const grassHeight = textureLoader.load("src/static/textures/whispy-grass-meadow-bl/wispy-grass-meadow_height.png"); 
const grassMetallic = textureLoader.load("src/static/textures/whispy-grass-meadow-bl/wispy-grass-meadow_metallic.png");
// it tels threejs that how to fake the way light bounces of of different materials
const grassNormal = textureLoader.load("src/static/textures/whispy-grass-meadow-bl/wispy-grass-meadow_normal-ogl.png"); 
const grassRoughness = textureLoader.load("src/static/textures/whispy-grass-meadow-bl/wispy-grass-meadow_roughness.png");


// **************Space Texture*****************************
const spaceAlbedo = textureLoader.load("src/static/textures/space-cruiser-panels2-bl/space-cruiser-panels2_albedo.png");
const spaceAo = textureLoader.load("src/static/textures/space-cruiser-panels2-bl/space-cruiser-panels2_ao.png"); 
// it is used to physically displacing the vertices of the mesh.
const spaceHeight = textureLoader.load("src/static/textures/space-cruiser-panels2-bl/space-cruiser-panels2_height.png"); 
const spaceMetallic = textureLoader.load("src/static/textures/space-cruiser-panels2-bl/space-cruiser-panels2_metallic.png");
// it tels threejs that how to fake the way light bounces of of different materials
const spaceNormal = textureLoader.load("src/static/textures/space-cruiser-panels2-bl/space-cruiser-panels2_normal-ogl.png"); 
const spaceRoughness = textureLoader.load("src/static/textures/space-cruiser-panels2-bl/space-cruiser-panels2_roughness.png");

// **************Boulder Texture*****************************

const boulderAlbedo = textureLoader.load("src/static/textures/badlands-boulders-bl/badlands-boulders_albedo.png");
const boulderAo = textureLoader.load("src/static/textures/badlands-boulders-bl/badlands-boulders_ao.png"); 
// it is used to physically displacing the vertices of the mesh.
const boulderHeight = textureLoader.load("src/static/textures/badlands-boulders-bl/badlands-boulders_height.png"); 
const boulderMetallic = textureLoader.load("src/static/textures/badlands-boulders-bl/badlands-boulders_metallic.png");
// it tels threejs that how to fake the way light bounces of of different materials
const boulderNormal = textureLoader.load("src/static/textures/badlands-boulders-bl/badlands-boulders_normal-ogl.png"); 
const boulderRoughness = textureLoader.load("src/static/textures/badlands-boulders-bl/badlands-boulders_roughness.png");

// const grassAlbedo = textureLoader.load('src/static/textures/space-cruiser-panels2-bl/space-cruiser-panels2_albedo.png');
// grassAlbedo.repeat.set(10, 10);
// grassAlbedo.wrapS = THREE.RepeatWrapping; //repeat the texture in the x direction
// grassAlbedo.wrapT = THREE.RepeatWrapping; //repeat the texture in the y direction

// grassAlbedo.wrapS = THREE.MirroredRepeatWrapping; //repeat the texture in the x direction
// grassAlbedo.wrapT = THREE.MirroredRepeatWrapping; //repeat the texture in the y direction

// grassAlbedo.offset.x = 0.5; //offset the texture in the x direction
const grassMaterial = new THREE.MeshStandardMaterial();
const spaceMaterial = new THREE.MeshStandardMaterial();
const boulderMaterial = new THREE.MeshStandardMaterial();

const grassSphereGeometry = new THREE.SphereGeometry(1, 32, 32); //radius, width segments, height segments
const uv2GrassSphere = new THREE.BufferAttribute(
  grassSphereGeometry.attributes.uv.array,
  2
); //create a new uv attribute for the sphere mesh
grassSphereGeometry.setAttribute("uv2", uv2GrassSphere); //set the uv2 attribute for the sphere mesh
grassMaterial.map = grassAlbedo; //set the texture to the grassMaterial
grassMaterial.roughnessMap = grassRoughness;
grassMaterial.roughness = 0.1;

grassMaterial.metalnessMap = grassMetallic; //set the metallic texture to the grassMaterial
grassMaterial.metalness = 0.5; //set the metallic value to the grassMaterial

grassMaterial.normalMap = grassNormal; //set the normal texture to the grassMaterial

grassMaterial.displacementMap = grassHeight; //set the displacement texture to the grassMaterial
grassMaterial.displacementScale = 0.5; //set the displacement scale to the grassMaterial

grassMaterial.aoMap = grassAo; //set the ao texture to the grassMaterial
grassMaterial.aoMapIntensity = 1

const boulderSphereGeometry = new THREE.SphereGeometry(1, 32, 32); //radius, width segments, height segments
const uv2BoulderSphere = new THREE.BufferAttribute(
  boulderSphereGeometry.attributes.uv.array,
  2
); //create a new uv attribute for the sphere mesh
boulderSphereGeometry.setAttribute("uv2", uv2BoulderSphere); //set the uv2 attribute for the sphere mesh

boulderMaterial.map = boulderAlbedo; //set the texture to the boulderMaterial
boulderMaterial.roughnessMap = boulderRoughness;
boulderMaterial.roughness = 0.1;

boulderMaterial.metalnessMap = boulderMetallic; //set the metallic texture to the boulderMaterial
boulderMaterial.metalness = 0.5; //set the metallic value to the boulderMaterial

boulderMaterial.normalMap = boulderNormal; //set the normal texture to the boulderMaterial

boulderMaterial.displacementMap = boulderHeight; //set the displacement texture to the boulderMaterial
boulderMaterial.displacementScale = 0.5; //set the displacement scale to the boulderMaterial

boulderMaterial.aoMap = boulderAo; //set the ao texture to the boulderMaterial
boulderMaterial.aoMapIntensity = 1

const spaceSphereGeometry = new THREE.SphereGeometry(1, 32, 32); //radius, width segments, height segments
const uv2SpaceSphere = new THREE.BufferAttribute(
  spaceSphereGeometry.attributes.uv.array,
  2
); //create a new uv attribute for the sphere mesh
spaceSphereGeometry.setAttribute("uv2", uv2SpaceSphere); //set the uv2 attribute for the sphere mesh
spaceMaterial.map = spaceAlbedo; //set the texture to the spaceMaterial
spaceMaterial.roughnessMap = spaceRoughness;
spaceMaterial.roughness = 0.1;

spaceMaterial.metalnessMap = spaceMetallic; //set the metallic texture to the spaceMaterial
spaceMaterial.metalness = 0.5; //set the metallic value to the spaceMaterial

spaceMaterial.normalMap = spaceNormal; //set the normal texture to the spaceMaterial

spaceMaterial.displacementMap = spaceHeight; //set the displacement texture to the spaceMaterial
spaceMaterial.displacementScale = 0.5; //set the displacement scale to the spaceMaterial

spaceMaterial.aoMap = spaceAo; //set the ao texture to the spaceMaterial
spaceMaterial.aoMapIntensity = 1

// const planeGeometry = new THREE.PlaneGeometry(5, 5); //width, height


// material.color = new THREE.Color('red'); //set the color of the material

//initialize the texture

// const cubeMesh = new THREE.Mesh(geometry, cubeMaterial);

const grassSphere = new THREE.Mesh();
grassSphere.geometry = grassSphereGeometry;
grassSphere.material = grassMaterial; //using the same material as the cube
grassSphere.position.x = 0; //position of the sphere

const boulderSphere = new THREE.Mesh();
boulderSphere.geometry = boulderSphereGeometry;
boulderSphere.material = boulderMaterial; //using the same material as the cube
boulderSphere.position.x = 3; //position of the sphere

const spaceSphere = new THREE.Mesh();
spaceSphere.geometry = spaceSphereGeometry;
spaceSphere.material = spaceMaterial; //using the same material as the cube
spaceSphere.position.x = -3; //position of the sphere

scene.add(grassSphere, boulderSphere, spaceSphere); //add the sphere to the scene

scene.background = new THREE.Color(0x000000); //set the background color of the scene

//initialize the light
const light = new THREE.AmbientLight(0xffffff, 0.5); //color, intensity
scene.add(light);

const pointLight = new THREE.PointLight("white", 100); //color, intensity
pointLight.position.set(5, 5, 5); //position of the light
scene.add(pointLight); //add the light to the scene

const axisHelper = new THREE.AxesHelper(5); //size of the axes
scene.add(axisHelper); //add the axes helper to the scene
//creating adding camera
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  2000
); //field of view, aspect ratio, near, far

camera.position.z = 5;
camera.position.y = 2;
camera.position.x = 1;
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
// controls.enableDamping = true;
// controls.autoRotate = true;

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight; //update the camera aspect ratio
  camera.updateProjectionMatrix(); //update the camera
  renderer.setSize(window.innerWidth, window.innerHeight); //set the size of the renderer
});

//intialize the clock
// const clock = new THREE.Clock();
// let previousTime = 0;

//redner the scene
const renderLoop = () => {
  // to rotate any mesh object in the scene
  // scene.children.forEach((child) => {
  //   if (child instanceof THREE.Mesh) {
  //     child.rotation.y += 0.1; //rotate the cube
  //   }
  // });
  // cubeMesh.rotation.y += 0.01; //rotate the sphere

  //   const currentTime = clock.getElapsedTime();
  //   const delta = currentTime - previousTime;

  //   previousTime = currentTime;
  renderer.setSize(window.innerWidth, window.innerHeight); //set the size of the renderer
  // controls.update(); //update the controls
  renderer.render(scene, camera); //render the scene
  window.requestAnimationFrame(renderLoop);
};
renderLoop();
