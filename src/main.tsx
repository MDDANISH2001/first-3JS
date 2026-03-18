import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/orbitControls.js";

//initialize the scene
const scene = new THREE.Scene();

const sphereGeometry = new THREE.SphereGeometry(1, 32, 32); // single geometry for all the planets
// texture loader
const textureLoader = new THREE.TextureLoader();
const cubeTextureLoader = new THREE.CubeTextureLoader()
cubeTextureLoader.setPath('src/static/textures/cubeMap/')
const backgroundCubeMap = cubeTextureLoader.load( [
    'px.png', 'nx.png',
    'py.png', 'ny.png',
    'pz.png', 'nz.png'
  ]); //set the background of the scene

scene.background = backgroundCubeMap;
  //adding textures
// const sunTexture = textureLoader.load("src/static/textures/2k_sun.jpg");
const sunVideoElement = document.getElementById("sun-texture") as HTMLVideoElement;
console.log('sunVideoElement :', sunVideoElement);
let sunVideoTexture = new THREE.VideoTexture(sunVideoElement);

// sunVideoTexture.minFilter = THREE.LinearFilter;
// sunVideoTexture.magFilter = THREE.LinearFilter;

// const sunTexture = textureLoader.load("src/static/textures/sun.webp");
const mercuryTexture = textureLoader.load("src/static/textures/2k_mercury.jpg");
const venusTexture = textureLoader.load(
  "src/static/textures/2k_venus_surface.jpg"
);
const earthTexture = textureLoader.load(
  "src/static/textures/2k_earth_daymap.jpg"
);
const marsTexture = textureLoader.load("src/static/textures/2k_mars.jpg");
const jupiterTexture = textureLoader.load("src/static/textures/jupiter.jpg");
const moonTexture = textureLoader.load("src/static/textures/2k_moon.jpg");
//add materials

const mercuryMaterial = new THREE.MeshStandardMaterial({ map: mercuryTexture });
const venusMaterial = new THREE.MeshStandardMaterial({ map: venusTexture });
const earthMaterial = new THREE.MeshStandardMaterial({ map: earthTexture });
const marsMaterial = new THREE.MeshStandardMaterial({ map: marsTexture });
const moonMaterial = new THREE.MeshStandardMaterial({ map: moonTexture });
const jupiterMaterial = new THREE.MeshStandardMaterial({ map: jupiterTexture });

// sun
const sunMaterial = new THREE.MeshBasicMaterial({ map: sunVideoTexture });
const sun = new THREE.Mesh(sphereGeometry, sunMaterial);
sun.scale.setScalar(6);
scene.add(sun);

// planets array
const planets = [
  {
    name: "Mercury",
    radius: 0.5,
    distance: 8,
    speed: 0.02,
    material: mercuryMaterial,
    moons: [],
  },
  {
    name: "Venus",
    radius: 0.8,
    distance: 12,
    speed: 0.015,
    material: venusMaterial,
    moons: [],
  },
  {
    name: "Earth",
    radius: 2,
    distance: 20,
    speed: 0.005,
    material: earthMaterial,
    moons: [
      {
        name: "Moon",
        radius: 0.4,
        distance: 2,
        speed: 0.01,
        material: moonMaterial,
      },
    ],
  },
  {
    name: "Mars",
    radius: 1,
    distance: 30,
    speed: 0.003,
    material: marsMaterial,
    moons: [
      {
        name: "Phobos",
        radius: 0.3,
        distance: 2,
        speed: 0.021,
        material: moonMaterial,
      },
      {
        name: "Deimos",
        radius: 0.5,
        distance: 3.5,
        speed: 0.02,
        material: moonMaterial,
      },
    ],
  },
  {
    name: "Jupiter",
    radius: 3,
    distance: 40  ,
    speed: 0.001,
    material: jupiterMaterial,
    moons: [
      {
        name: "Io",
        radius: 0.5,
        distance: 2,
        speed: 0.01,
        material: moonMaterial,
      },
    ],
  },
];

const createPlanet = (planet: any) => {
  // create the mesh and add it to the scene
  const planetMesh = new THREE.Mesh(sphereGeometry, planet.material);

  //set the scale of the planet
  planetMesh.scale.setScalar(planet.radius);
  planetMesh.position.x = planet.distance; //set the position of the planet
  return planetMesh;
};

const createMoon = (moon: any) => {
  //create the moon mesh
  const moonMesh = new THREE.Mesh(sphereGeometry, moon.material);
  moonMesh.scale.setScalar(moon.radius); //set the scale of the moon
  moonMesh.position.x = moon.distance; //set the position of the moon
  return moonMesh;
};

//create planets and add them to the scene
const planetMeshes = planets.map((planet) => {
  //creaet the mesh
  const planetMesh = createPlanet(planet);
  //add it our scene
  scene.add(planetMesh);

  //loop through each moon and create it
  planet.moons.forEach((moon) => {
    const moonMesh = createMoon(moon);
    planetMesh.add(moonMesh); //add the moon to the planet mesh
  });
  // add the moon to the planet
  return planetMesh;
});

//add Lights
const ambientLight = new THREE.AmbientLight(0xffffff, 0.05); //white light
scene.add(ambientLight); //add the light to the scene

const pointLight = new THREE.PointLight('#FFF7A2', 1000); //white light
pointLight.position.set(0, 0, 0); //set the position of the light
scene.add(pointLight); //add the light to the scene

//intialize the camera
const camera = new THREE.PerspectiveCamera(
  35,
  window.innerWidth / window.innerHeight,
  0.1,
  400
); //field of view, aspect ratio, near, far
camera.position.z = 100;
camera.position.y = 0;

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
controls.maxDistance = 200;
controls.minDistance = 20;

//add resize listener
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight; //update the camera aspect ratio
  camera.updateProjectionMatrix(); //update the camera
  renderer.setSize(window.innerWidth, window.innerHeight); //set the size of the renderer
});

//redner the scene
const renderLoop = () => {
  planetMeshes.forEach((planet, idx1) => {
    planet.rotation.y += planets[idx1].speed
    
    planet.position.x = Math.sin(planet.rotation.y) * planets[idx1].distance; //rotate the moon around the earth
    planet.position.z = Math.cos(planet.rotation.y) * planets[idx1].distance; //rotate the moon around the earth
    
    planet.children.forEach((moon, idx2) => {
      moon.rotation.y += planets[idx1].moons[idx2].speed;

      moon.position.x = Math.sin(moon.rotation.y) * planets[idx1].moons[idx2].distance; //rotate the moon around the earth
      moon.position.z = Math.cos(moon.rotation.y) * planets[idx1].moons[idx2].distance; //rotate the moon around the earth
    })
  });
  
  

  renderer.setSize(window.innerWidth, window.innerHeight); //set the size of the renderer
  renderer.render(scene, camera); //render the scene
  window.requestAnimationFrame(renderLoop);
};
renderLoop();

scene.add(camera);
