import * as THREE from 'three';

export function addDuckBody(root: THREE.Group, size: number, length: number, height: number) {
  const feathers = new THREE.MeshStandardMaterial({ color: 0xfff7e5, roughness: 0.75 });
  const wingFeathers = new THREE.MeshStandardMaterial({ color: 0xe9dcc4, roughness: 0.8 });
  const bill = new THREE.MeshStandardMaterial({ color: 0xffa629, roughness: 0.52 });
  const feet = new THREE.MeshStandardMaterial({ color: 0xe58223, roughness: 0.72 });
  const eyes = new THREE.MeshStandardMaterial({ color: 0x222334, roughness: 0.24 });
  const geometry = new THREE.SphereGeometry(1, 16, 12);

  function oval(parent: THREE.Group, material: THREE.Material, x: number, y: number, z: number, width: number, tall: number, depth: number) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x * size, y * size, z * size);
    mesh.scale.set(width * size, tall * size, depth * size);
    parent.add(mesh);
    return mesh;
  }

  const headHeight = height / size + 0.32;
  const bodyHeight = headHeight * 0.48;
  oval(root, feathers, 0, bodyHeight, -0.035, 0.21, 0.16, 0.19 + length / 3);
  oval(root, feathers, 0, bodyHeight + 0.075, -0.25, 0.115, 0.075, 0.16).rotation.x = 0.43;
  oval(root, feathers, 0, headHeight - 0.16, 0.135, 0.113, 0.22, 0.115).rotation.x = 0.34;
  for (const side of [-1, 1]) {
    oval(root, wingFeathers, side * 0.17, bodyHeight + 0.025, -0.075, 0.075, 0.105, 0.19);
    oval(root, feet, side * 0.10, 0.13, 0.05, 0.033, 0.075, 0.036);
    oval(root, feet, side * 0.10, 0.09, 0.13, 0.075, 0.027, 0.115).rotation.y = side * 0.22;
  }

  const head = new THREE.Group();
  head.position.set(0, headHeight * size, 0.21 * size);
  root.add(head);
  oval(head, feathers, 0, 0, 0, 0.15, 0.155, 0.145);
  oval(head, feet, 0, -0.062, 0.161, 0.103, 0.024, 0.093);
  oval(head, bill, 0, -0.039, 0.171, 0.112, 0.033, 0.108);
  for (const side of [-1, 1]) {
    oval(head, eyes, side * 0.108, 0.035, 0.095, 0.032, 0.034, 0.031);
    oval(head, feathers, side * 0.113, 0.047, 0.117, 0.010, 0.010, 0.011);
  }
  return { head };
}
