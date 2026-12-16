const VERTEX_SHADER = `
attribute vec2 aPos;
varying vec2 vPos;
void main() {
  vPos = aPos;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

// Each pixel of the disc is turned back into a latitude/longitude on the map, using the inverse of
// the rotation ToolGlobe applies to its icons, so the planet and its orbiting tools turn together
const FRAGMENT_SHADER = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform sampler2D uMap;
uniform vec2 uRotation; // x = tilt, y = spin
uniform float uEdge;
varying vec2 vPos;
const float PI = 3.14159265;

void main() {
  vec2 s = vec2(vPos.x, -vPos.y); // screen space, y pointing down like the icon layout
  float r2 = dot(s, s);
  if (r2 > 1.0) discard;
  float sz = sqrt(1.0 - r2);

  float cx = cos(uRotation.x), sx = sin(uRotation.x);
  float cy = cos(uRotation.y), sy = sin(uRotation.y);
  float py = cx * s.y + sx * sz;
  float z1 = -sx * s.y + cx * sz;
  float px = cy * s.x - sy * z1;
  float pz = sy * s.x + cy * z1;

  float lon = atan(px, pz);
  float lat = asin(clamp(-py, -1.0, 1.0));
  vec3 base = texture2D(uMap, vec2(lon / (2.0 * PI) + 0.5, 0.5 - lat / PI)).rgb;
  // Lift the dark satellite oceans toward the page's bright look
  base = pow(base, vec3(0.75)) * 1.15;

  vec3 n = vec3(s.x, -s.y, sz);
  vec3 light = normalize(vec3(-0.5, 0.6, 0.65));
  float diffuse = max(dot(n, light), 0.0);
  vec3 color = base * (0.45 + 0.75 * diffuse);
  color += vec3(0.22) * pow(max(dot(n, normalize(light + vec3(0.0, 0.0, 1.0))), 0.0), 40.0);
  // Blue atmosphere around the rim
  color = mix(color, vec3(0.55, 0.82, 1.0), pow(1.0 - sz, 2.5) * 0.7);

  float alpha = 1.0 - smoothstep(1.0 - uEdge, 1.0, sqrt(r2));
  gl_FragColor = vec4(color * alpha, alpha);
}`;

export interface EarthRenderer {
  draw: (tilt: number, spin: number) => void;
  dispose: () => void;
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
}

/** Draws a lit, rotatable Earth from an equirectangular map. Returns null when WebGL isn't available. */
export function createEarthRenderer(canvas: HTMLCanvasElement, map: HTMLImageElement): EarthRenderer | null {
  const gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: true });
  if (!gl) return null;

  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  const program = gl.createProgram();
  if (!vertex || !fragment || !program) return null;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  // One quad covering the canvas; the shader cuts the disc out of it
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(program, 'aPos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  // No mipmaps: the longitude wrap would show a seam line through them
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, map);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

  const uRotation = gl.getUniformLocation(program, 'uRotation');
  const uEdge = gl.getUniformLocation(program, 'uEdge');
  gl.clearColor(0, 0, 0, 0);

  return {
    draw(tilt, spin) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uRotation, tilt, spin);
      gl.uniform1f(uEdge, 3 / Math.max(canvas.width, 1)); // ~1.5px soft edge
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
    dispose() {
      gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
    },
  };
}
