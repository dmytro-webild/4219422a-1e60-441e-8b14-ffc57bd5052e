import * as THREE from "three";

export function createModernCar(): THREE.Group {
  const car = new THREE.Group();
  car.name = "modern-sports-car";

  // --- High-Quality Materials ---
  const paintMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#0c2856"), // Deep Royal Navy Metallic
    roughness: 0.12,
    metalness: 0.9,
    name: "paint",
  });

  const carbonMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#18181b"), // Carbon Dark Charcoal
    roughness: 0.45,
    metalness: 0.35,
    name: "trim",
  });

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color("#0f172a"),
    roughness: 0.05,
    metalness: 0.2,
    transmission: 0.85,
    transparent: true,
    opacity: 0.7,
    name: "glass",
  });

  const alloyMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#f1f5f9"), // Polished Alloy
    roughness: 0.12,
    metalness: 0.95,
    name: "alloy",
  });

  const brakeMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#dc2626"), // Racing Red Caliper
    roughness: 0.2,
    metalness: 0.5,
  });

  const discMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#94a3b8"), // Steel Rotor
    roughness: 0.3,
    metalness: 0.85,
  });

  const rubberMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#111827"),
    roughness: 0.75,
    metalness: 0.08,
    name: "rubber",
  });

  const lightMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#f0f9ff"),
    roughness: 0.05,
    metalness: 0.3,
    emissive: new THREE.Color("#38bdf8"), // Modern Ice Blue Glow
    emissiveIntensity: 1.2,
    name: "light",
  });

  const taillightMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#ef4444"),
    roughness: 0.1,
    metalness: 0.4,
    emissive: new THREE.Color("#dc2626"), // Bright LED Red Glow
    emissiveIntensity: 1.1,
    name: "signal",
  });

  const chromeMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#f8fafc"),
    roughness: 0.05,
    metalness: 0.98,
    name: "chrome",
  });

  // --- Aerodynamic Main Body Silhouette ---
  const bodyShape = new THREE.Shape();
  bodyShape.moveTo(-2.3, 0.28); // Rear bottom diffuser start
  bodyShape.lineTo(-1.5, 0.28);
  bodyShape.lineTo(-1.1, 0.26); // Rear wheel arch dip
  bodyShape.lineTo(0.9, 0.26);  // Side sill
  bodyShape.lineTo(1.4, 0.28);  // Front wheel arch dip
  bodyShape.lineTo(2.25, 0.30); // Front splitter lip
  bodyShape.quadraticCurveTo(2.38, 0.38, 2.32, 0.52); // Low aggressive front nose
  bodyShape.quadraticCurveTo(2.1, 0.72, 1.45, 0.78);  // Sleek hood contour
  bodyShape.lineTo(0.55, 0.84); // Windshield cowl
  bodyShape.quadraticCurveTo(-0.25, 1.24, -1.05, 1.18); // Low fastback roof arc
  bodyShape.quadraticCurveTo(-1.85, 1.05, -2.25, 0.72); // Sculpted rear ducktail
  bodyShape.quadraticCurveTo(-2.38, 0.50, -2.3, 0.28); // Back bumper edge

  const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
    steps: 2,
    depth: 1.55,
    bevelEnabled: true,
    bevelThickness: 0.1,
    bevelSize: 0.09,
    bevelSegments: 5,
  });
  bodyGeo.center();

  const bodyMesh = new THREE.Mesh(bodyGeo, paintMat);
  bodyMesh.position.y = 0.58;
  car.add(bodyMesh);

  // --- Greenhouse Cabin / Windows (Roof & Glass) ---
  const glassShape = new THREE.Shape();
  glassShape.moveTo(0.52, 0.84);
  glassShape.quadraticCurveTo(-0.22, 1.22, -1.02, 1.16);
  glassShape.quadraticCurveTo(-1.72, 1.03, -2.12, 0.75);
  glassShape.lineTo(-0.8, 0.86);
  glassShape.closePath();

  const glassGeo = new THREE.ExtrudeGeometry(glassShape, {
    depth: 1.42,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.04,
    bevelSegments: 3,
  });
  glassGeo.center();
  const glassMesh = new THREE.Mesh(glassGeo, glassMat);
  glassMesh.position.set(-0.2, 0.64, 0);
  car.add(glassMesh);

  // --- Front Grille & Air Inlets ---
  const frontGrilleGroup = new THREE.Group();
  const mainGrille = new THREE.Mesh(
    new THREE.BoxGeometry(0.1, 0.38, 1.3),
    carbonMat
  );
  frontGrilleGroup.add(mainGrille);

  // Grille Mesh Pattern / Slat Lines
  for (let z = -0.55; z <= 0.55; z += 0.18) {
    const fin = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 0.34, 0.03),
      paintMat
    );
    fin.position.set(0.01, 0, z);
    frontGrilleGroup.add(fin);
  }
  frontGrilleGroup.position.set(2.31, 0.48, 0);
  car.add(frontGrilleGroup);

  // Carbon Front Splitter
  const splitter = new THREE.Mesh(
    new THREE.BoxGeometry(0.35, 0.05, 1.62),
    carbonMat
  );
  splitter.position.set(2.26, 0.29, 0);
  car.add(splitter);

  // --- Sleek Modern Headlight Assemblies (Left & Right) ---
  [0.62, -0.62].forEach((sideZ) => {
    const headlightGroup = new THREE.Group();
    // Angular Housing
    const housing = new THREE.Mesh(
      new THREE.BoxGeometry(0.35, 0.12, 0.32),
      carbonMat
    );
    housing.rotation.y = sideZ > 0 ? -0.15 : 0.15;
    housing.rotation.z = -0.2;

    // LED DRL Strip
    const ledStrip = new THREE.Mesh(
      new THREE.BoxGeometry(0.36, 0.03, 0.28),
      lightMat
    );
    ledStrip.position.set(0.01, 0.03, 0);
    housing.add(ledStrip);

    headlightGroup.add(housing);
    headlightGroup.position.set(2.14, 0.64, sideZ);
    car.add(headlightGroup);
  });

  // --- Continuous Rear LED Lightbar & Diffuser ---
  const taillightBar = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.07, 1.52),
    taillightMat
  );
  taillightBar.position.set(-2.34, 0.72, 0);
  car.add(taillightBar);

  // Rear Carbon Diffuser & Quad Exhausts
  const diffuser = new THREE.Mesh(
    new THREE.BoxGeometry(0.3, 0.16, 1.45),
    carbonMat
  );
  diffuser.position.set(-2.22, 0.34, 0);
  car.add(diffuser);

  // Twin Quad Exhaust Pipes
  [-0.52, -0.42, 0.42, 0.52].forEach((xPos) => {
    const exhaust = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.04, 0.18, 16),
      chromeMat
    );
    exhaust.rotation.z = Math.PI / 2;
    exhaust.position.set(-2.34, 0.32, xPos);
    car.add(exhaust);
  });

  // Carbon Side Skirts (Left & Right)
  [0.82, -0.82].forEach((sideZ) => {
    const skirt = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 0.06, 0.12),
      carbonMat
    );
    skirt.position.set(-0.05, 0.28, sideZ);
    car.add(skirt);

    // Aerodynamic Side Mirrors with LED Turn Signals
    const mirrorStem = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.12, 0.16),
      carbonMat
    );
    const mirrorHousing = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.1, 0.22),
      paintMat
    );
    mirrorHousing.position.set(-0.04, 0.06, sideZ > 0 ? 0.08 : -0.08);

    const mirrorSignal = new THREE.Mesh(
      new THREE.BoxGeometry(0.19, 0.02, 0.18),
      lightMat
    );
    mirrorSignal.position.set(-0.04, 0.06, sideZ > 0 ? 0.09 : -0.09);

    const mirrorGroup = new THREE.Group();
    mirrorGroup.add(mirrorStem);
    mirrorGroup.add(mirrorHousing);
    mirrorGroup.add(mirrorSignal);
    mirrorGroup.position.set(0.48, 0.88, sideZ * 0.92);
    car.add(mirrorGroup);
  });

  // --- Modern 5-Spoke Alloy Wheels with Performance Brakes ---
  const wheelRadius = 0.38;
  const wheelWidth = 0.24;
  const trackWidth = 0.82;
  const wheelXPositions = [1.32, -1.28];

  wheelXPositions.forEach((wx) => {
    [trackWidth, -trackWidth].forEach((wz) => {
      const wheelGroup = new THREE.Group();
      wheelGroup.position.set(wx, wheelRadius + 0.02, wz);

      // Tire (Wide Performance Rubber)
      const tyreGeo = new THREE.TorusGeometry(
        wheelRadius - 0.09,
        0.09,
        24,
        60
      );
      const tyreMesh = new THREE.Mesh(tyreGeo, rubberMat);

      // Central Rim Barrel
      const rimBarrel = new THREE.Mesh(
        new THREE.CylinderGeometry(
          wheelRadius * 0.76,
          wheelRadius * 0.76,
          wheelWidth,
          32
        ),
        alloyMat
      );
      rimBarrel.rotateX(Math.PI / 2);

      // 5 Twin-Spokes
      const spokesGroup = new THREE.Group();
      for (let i = 0; i < 5; i++) {
        const angle = (i * Math.PI * 2) / 5;
        const spoke = new THREE.Mesh(
          new THREE.BoxGeometry(0.05, wheelRadius * 1.35, 0.04),
          alloyMat
        );
        spoke.rotation.z = angle;
        spokesGroup.add(spoke);
      }
      spokesGroup.position.z = Math.sign(wz) * (wheelWidth * 0.45);

      // Brake Rotor (Drilled Disc)
      const brakeDisc = new THREE.Mesh(
        new THREE.CylinderGeometry(
          wheelRadius * 0.65,
          wheelRadius * 0.65,
          0.02,
          32
        ),
        discMat
      );
      brakeDisc.rotateX(Math.PI / 2);
      brakeDisc.position.z = Math.sign(wz) * (wheelWidth * 0.2);

      // Red Brake Caliper
      const caliper = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 0.18, 0.06),
        brakeMat
      );
      caliper.position.set(0, wheelRadius * 0.32, Math.sign(wz) * (wheelWidth * 0.22));

      wheelGroup.add(tyreMesh);
      wheelGroup.add(rimBarrel);
      wheelGroup.add(spokesGroup);
      wheelGroup.add(brakeDisc);
      wheelGroup.add(caliper);

      car.add(wheelGroup);
    });
  });

  return car;
}
