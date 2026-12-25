// A small full-screen GPU pass. The same noise seed is used for the stills.
export function renderSky(canvas, source) {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, depth: false, powerPreference: "low-power" });
  if (!gl) return null;
  const program = gl.createProgram();
  function shader(type, code) {
    const part = gl.createShader(type);
    gl.shaderSource(part, code);
    gl.compileShader(part);
    if (!gl.getShaderParameter(part, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(part));
    }
    gl.attachShader(program, part);
    gl.deleteShader(part);
  }
  shader(gl.VERTEX_SHADER, "attribute vec2 xy;void main(){gl_Position=vec4(xy,0.,1.);}");
  shader(gl.FRAGMENT_SHADER, source);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const mesh = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, mesh);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), gl.STATIC_DRAW);
  const xy = gl.getAttribLocation(program, "xy");
  gl.vertexAttribPointer(xy, 2, gl.FLOAT, false, 0, 0);
  gl.enableVertexAttribArray(xy);

  const noise = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, noise);
  let seed = 23;
  const pixels = new Uint8Array(256 * 256 * 4);
  for (let i=0; i<pixels.length; i++) {
    seed = (Math.imul(1664525,seed)+1013904223) >>> 0;
    pixels[i] = seed >>> 24;
  }
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 256, 256, 0, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  const uniform = name => gl.getUniformLocation(program, name);
  const resolution = uniform("resolution"), time = uniform("time");
  const scene = uniform("scene"), pointer = uniform("pointer");
  const blend = uniform("blend");
  return {
    draw(index, seconds, x, y, progress = 1) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(resolution, canvas.width, canvas.height);
      gl.uniform1f(time, seconds);
      gl.uniform1i(scene, index);
      gl.uniform1f(blend, progress);
      gl.uniform2f(pointer, x, y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose() {
      gl.deleteBuffer(mesh);
      gl.deleteTexture(noise);
      gl.deleteProgram(program);
    }
  };
}
