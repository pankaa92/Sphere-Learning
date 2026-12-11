import * as THREE from 'three';

export function detectWebGLStatus(): { available: boolean; isSoftwareGl: boolean } {
  if (typeof document === 'undefined') {
    return { available: false, isSoftwareGl: true };
  }
  try {
    const canvas = document.createElement('canvas');
    const gl =
      (canvas.getContext('webgl2') as WebGL2RenderingContext | null) ||
      (canvas.getContext('webgl') as WebGLRenderingContext | null);
    if (!gl) return { available: false, isSoftwareGl: true };

    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();

    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return { available: true, isSoftwareGl };
  } catch {
    return { available: false, isSoftwareGl: true };
  }
}

export function createEarthCanvasTexture(nightLights = false): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  // Deep ocean gradient
  const ocean = ctx.createLinearGradient(0, 0, 0, 256);
  ocean.addColorStop(0, '#0f3057');
  ocean.addColorStop(0.5, '#0b4f8a');
  ocean.addColorStop(1, '#0f3057');
  ctx.fillStyle = ocean;
  ctx.fillRect(0, 0, 512, 256);

  // Stylized procedural continents
  const continents = [
    // North America
    { x: 115, y: 72, rx: 46, ry: 34, rot: -0.3 },
    { x: 140, y: 118, rx: 18, ry: 22, rot: 0.4 },
    // South America
    { x: 168, y: 170, rx: 24, ry: 40, rot: 0.15 },
    // Europe / Africa
    { x: 268, y: 74, rx: 26, ry: 20, rot: 0.1 },
    { x: 274, y: 138, rx: 32, ry: 44, rot: -0.1 },
    // Asia
    { x: 356, y: 82, rx: 64, ry: 36, rot: 0.08 },
    { x: 382, y: 128, rx: 26, ry: 22, rot: 0.3 },
    // Australia
    { x: 416, y: 182, rx: 24, ry: 18, rot: -0.2 },
  ];

  continents.forEach((c) => {
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.rotate(c.rot);
    ctx.beginPath();
    ctx.ellipse(0, 0, c.rx, c.ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#2a7b62';
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(-c.rx * 0.15, -c.ry * 0.15, c.rx * 0.65, c.ry * 0.55, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#3c9a73';
    ctx.fill();
    ctx.restore();
  });

  // Polar ice caps
  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(0, 0, 512, 16);
  ctx.fillRect(0, 240, 512, 16);

  // Subtle lat/lon grid lines for technical educational clarity
  ctx.strokeStyle = 'rgba(34, 211, 238, 0.18)';
  ctx.lineWidth = 1;
  for (let x = 0; x < 512; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 256);
    ctx.stroke();
  }
  for (let y = 32; y < 256; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  if (nightLights) {
    ctx.fillStyle = 'rgba(253, 224, 71, 0.75)';
    [
      [118, 76], [134, 82], [170, 158], [266, 74], [282, 128],
      [345, 86], [372, 92], [392, 118], [418, 182],
    ].forEach(([cx, cy]) => {
      for (let i = 0; i < 6; i++) {
        const px = cx + Math.sin(i * 2.1) * 10;
        const py = cy + Math.cos(i * 1.7) * 7;
        ctx.beginPath();
        ctx.arc(px, py, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
    });
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

export function createCloudCanvasTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 512, 256);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
  for (let i = 0; i < 42; i++) {
    const x = (i * 97) % 512;
    const y = 30 + ((i * 53) % 196);
    const rx = 18 + (i % 5) * 8;
    const ry = 6 + (i % 3) * 4;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0.2, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}
