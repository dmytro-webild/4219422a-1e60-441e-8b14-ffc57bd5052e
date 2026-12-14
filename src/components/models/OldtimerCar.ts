import * as THREE from "three";

export function createOldtimerCar(): THREE.Group {
  const car = new THREE.Group();
  car.name = "oldtimer-car";

  // Materials
  const paintMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#0c2340"), // Deep Navy Blue
    roughness: 0.2,
    metalness: 0.85,
    name: "paint",
  });

  const chromeMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#e2e8f0"),
    roughness: 0.08,
    metalness: 0.98,
    name: "chrome",
  });

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color("#ffffff"),
    roughness: 0.1,
    metalness: 0.1,
    transmission: 0.9,
    transparent: true,
    opacity: 0.45,
    name: "glass",
  });

  const rubberMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#1a1a1a"),
    roughness: 0.8,
    metalness: 0.05,
    name: "rubber",
  });

  const lightMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#fffbeb"),
    roughness: 0.1,
    metalness: 0.2,
    emissive: new THREE.Color("#fef08a"),
    emissiveIntensity: 0.8,
    name: "light",
  });

  const signalMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#dc2626"),
    roughness: 0.2,
    metalness: 0.5,
    emissive: new THREE.Color("#991b1b"),
    emissiveIntensity: 0.6,
    name: "signal",
  });

  const trimMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#2a2a2a"),
    roughness: 0.5,
    metalness: 0.3,
    name: "trim",
  });

  // Main Body (Long bonnet, cockpit & rounded rear)
  const bodyShape = new THREE.Shape();
  bodyShape.moveTo(-2.1, 0.35);
  bodyShape.lineTo(-1.3, 0.35); // Rear fender bottom
  bodyShape.lineTo(-0.8, 0.32); // Running board level
  bodyShape.lineTo(0.8, 0.32);
  bodyShape.lineTo(1.4, 0.35); // Front fender bottom
  bodyShape.lineTo(2.1, 0.38); // Nose bottom
  bodyShape.lineTo(2.1, 0.72); // Radiator top
  bodyShape.quadraticCurveTo(1.6, 0.78, 0.5, 0.75); // Long hood sloping back
  bodyShape.lineTo(0.4, 0.85); // Windscreen base
  bodyShape.lineTo(-0.6, 0.88); // Cockpit rim
  bodyShape.quadraticCurveTo(-1.5, 0.82, -2.05, 0.65); // Curved classic trunk
  bodyShape.quadraticCurveTo(-2.15, 0.48, -2.1, 0.35);

  const extrudeSettings = {
    steps: 1,
    depth: 1.25,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.08,
    bevelSegments: 4,
  };

  const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, extrudeSettings);
  bodyGeo.center();
  const bodyMesh = new THREE.Mesh(bodyGeo, paintMat);
  bodyMesh.position.y = 0.55;
  car.add(bodyMesh);

  // Radiator Grille (Upright chrome front)
  const grilleGroup = new THREE.Group();
  const grilleBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 0.52, 0.56),
    chromeMat
  );
  grilleGroup.add(grilleBox);

  // Grille Slats
  for (let i = -0.22; i <= 0.22; i += 0.05) {
    const slat = new THREE.Mesh(
      new THREE.BoxGeometry(0.04, 0.48, 0.02),
      trimMat
    );
    slat.position.set(0.05, 0, i);
    grilleGroup.add(slat);
  }
  // Radiator Ornament Cap
  const cap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.03, 0.02, 0.08, 12),
    chromeMat
  );
  cap.position.set(0, 0.28, 0);
  grilleGroup.add(cap);

  grilleGroup.position.set(1.12, 0.56, 0);
  car.add(grilleGroup);

  // Classic Curved Fenders (Left & Right)
  [0.62, -0.62].forEach((sideZ) => {
    // Front Fender
    const fFenderShape = new THREE.Shape();
    fFenderShape.moveTo(1.7, 0.35);
    fFenderShape.quadraticCurveTo(1.3, 0.82, 0.6, 0.75);
    fFenderShape.quadraticCurveTo(0.2, 0.7, -0.1, 0.32);
    fFenderShape.lineTo(0.3, 0.32);
    fFenderShape.quadraticCurveTo(0.7, 0.62, 1.2, 0.55);
    fFenderShape.quadraticCurveTo(1.5, 0.45, 1.7, 0.35);

    const fenderGeo = new THREE.ExtrudeGeometry(fFenderShape, {
      depth: 0.32,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 3,
    });
    fenderGeo.center();

    const fFenderMesh = new THREE.Mesh(fenderGeo, paintMat);
    fFenderMesh.position.set(0.75, 0.52, sideZ + (sideZ > 0 ? 0.06 : -0.06));
    car.add(fFenderMesh);

    // Rear Fender
    const rFenderShape = new THREE.Shape();
    rFenderShape.moveTo(-0.6, 0.32);
    rFenderShape.quadraticCurveTo(-1.1, 0.78, -1.6, 0.72);
    rFenderShape.quadraticCurveTo(-2.0, 0.65, -2.15, 0.35);
    rFenderShape.lineTo(-1.85, 0.35);
    rFenderShape.quadraticCurveTo(-1.5, 0.58, -1.1, 0.58);
    rFenderShape.quadraticCurveTo(-0.8, 0.52, -0.6, 0.32);

    const rFenderGeo = new THREE.ExtrudeGeometry(rFenderShape, {
      depth: 0.34,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 3,
    });
    rFenderGeo.center();

    const rFenderMesh = new THREE.Mesh(rFenderGeo, paintMat);
    rFenderMesh.position.set(-1.15, 0.52, sideZ + (sideZ > 0 ? 0.06 : -0.06));
    car.add(rFenderMesh);

    // Running Boards (Side Steps)
    const step = new THREE.Mesh(
      new THREE.BoxGeometry(1.1, 0.04, 0.28),
      trimMat
    );
    step.position.set(-0.15, 0.32, sideZ + (sideZ > 0 ? 0.08 : -0.08));
    car.add(step);

    // Freestanding Headlights (Round Buckets)
    const lightBucket = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.08, 0.2, 24),
      chromeMat
    );
    lightBucket.rotation.z = -Math.PI / 2;
    lightBucket.position.set(0.98, 0.68, sideZ * 0.72);

    const lightLens = new THREE.Mesh(
      new THREE.CircleGeometry(0.13, 24),
      lightMat
    );
    lightLens.rotation.y = Math.PI / 2;
    lightLens.position.set(0.1, 0, 0);
    lightBucket.add(lightLens);
    car.add(lightBucket);

    // Rear Taillights
    const tailLight = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.06, 0.08, 16),
      signalMat
    );
    tailLight.rotation.z = Math.PI / 2;
    tailLight.position.set(-1.12, 0.64, sideZ * 0.65);
    car.add(tailLight);
  });

  // Windshield Frame & Glass
  const windshieldGroup = new THREE.Group();
  const frameMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.04, 0.38, 1.15),
    chromeMat
  );
  const glassPane = new THREE.Mesh(
    new THREE.PlaneGeometry(1.1, 0.34),
    glassMat
  );
  glassPane.rotation.y = Math.PI / 2;
  windshieldGroup.add(frameMesh);
  windshieldGroup.add(glassPane);
  windshieldGroup.rotation.z = -0.25; // Slight vintage tilt
  windshieldGroup.position.set(0.28, 0.88, 0);
  car.add(windshieldGroup);

  // Bumpers (Front & Rear Chrome Bars)
  const fBumper = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.04, 1.48, 16),
    chromeMat
  );
  fBumper.rotation.x = Math.PI / 2;
  fBumper.position.set(1.15, 0.36, 0);
  car.add(fBumper);

  const rBumper = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.04, 1.48, 16),
    chromeMat
  );
  rBumper.rotation.x = Math.PI / 2;
  rBumper.position.set(-1.18, 0.38, 0);
  car.add(rBumper);

  // Classic Spoke Wheels with Chrome Hubcaps & Whitewall Rubber Tyres
  const wheelRadius = 0.34;
  const wheelWidth = 0.18;
  const wheelPositions = [
    [0.72, wheelRadius, 0.68],
    [0.72, wheelRadius, -0.68],
    [-0.72, wheelRadius, 0.68],
    [-0.72, wheelRadius, -0.68],
  ];

  wheelPositions.forEach(([wx, wy, wz]) => {
    const wheelGroup = new THREE.Group();
    wheelGroup.position.set(wx, wy, wz);

    // Tyre
    const tyreGeo = new THREE.TorusGeometry(
      wheelRadius - 0.08,
      0.08,
      20,
      48
    );
    const tyreMesh = new THREE.Mesh(tyreGeo, rubberMat);

    // Chrome Rim & Hubcap
    const rimGeo = new THREE.CylinderGeometry(
      wheelRadius * 0.72,
      wheelRadius * 0.72,
      wheelWidth,
      32
    );
    rimGeo.rotateX(Math.PI / 2);
    const rimMesh = new THREE.Mesh(rimGeo, chromeMat);

    const hubcapGeo = new THREE.SphereGeometry(
      wheelRadius * 0.35,
      16,
      12
    );
    hubcapGeo.scale(1, 1, 0.3);
    const hubcapMesh = new THREE.Mesh(hubcapGeo, chromeMat);
    hubcapMesh.position.z = Math.sign(wz) * (wheelWidth * 0.55);

    wheelGroup.add(tyreMesh);
    wheelGroup.add(rimMesh);
    wheelGroup.add(hubcapMesh);
    car.add(wheelGroup);
  });

  return car;
}
