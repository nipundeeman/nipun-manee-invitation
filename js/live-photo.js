/* Brings one still picture to life: moving water, swaying palms and veil, flickering
   lanterns. Positions come from hero.motion in config.js. If the browser cannot run
   it, the normal still picture stays on screen. */
(function () {
  "use strict";
  const MAX = 8;
  const VS = "attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}";
  const FS = `precision highp float;
    varying vec2 v; uniform sampler2D img; uniform float t, aspect; uniform vec2 sea; uniform vec4 power;
    uniform vec4 sway[${MAX}]; uniform float kind[${MAX}]; uniform vec3 lamp[${MAX}];
    float blob(vec4 a){ vec2 d=(v-a.xy)/max(a.zw,vec2(.001)); return smoothstep(1.,.15,length(d)); }
    // Sea colours only (more green and blue than red), so people and drapes stay still.
    float isSea(vec2 u){ vec3 c=texture2D(img,u).rgb; return smoothstep(.05,.14,min(c.g,c.b)-c.r)*smoothstep(.25,.4,c.g); }
    void main(){
      vec2 u=v;
      for(int i=0;i<${MAX};i++){
        if(sway[i].z<=0.) continue;
        float w=blob(sway[i]), f=float(i);
        if(kind[i]<.5){ // palm leaves
          u.x+=w*power.y*(.0065*sin(t*1.05+f*1.7+v.y*5.)+.0022*sin(t*2.6+v.x*26.));
          u.y+=w*power.y*.0042*sin(t*1.3+f+v.x*11.);
        } else {        // veil and drapes
          u.x+=w*power.z*(.0050*sin(t*1.25-v.y*12.+f)+.0018*sin(t*2.3-v.y*25.));
        }
      }
      float band=smoothstep(sea.x-.005,sea.x+.02,v.y)*(1.-smoothstep(sea.y-.03,sea.y,v.y));
      float glint=0.;
      if(band>0.){
        float m=band*isSea(v), near=mix(.45,1.4,clamp((v.y-sea.x)/max(sea.y-sea.x,.001),0.,1.));
        vec2 r=vec2(.0050*sin(v.y*170.-t*1.9)+.0028*sin(v.y*83.+v.x*18.+t*1.2), .0042*sin(v.x*24.+v.y*70.-t*1.5))*near*power.x;
        m*=isSea(u+r); u+=r*m;
        float s=sin(v.x*aspect*95.+sin(v.y*60.+t)*2.4+t*.7)*sin(v.y*330.-t*2.1);
        glint=smoothstep(.80,1.,s)*m*(.5+.5*sin(t*1.7+v.x*38.))*.26*power.x;
      }
      vec3 c=texture2D(img,clamp(u,.001,.999)).rgb+vec3(1.,.98,.9)*glint;
      for(int i=0;i<${MAX};i++){
        if(lamp[i].z<=0.) continue;
        float f=float(i), d=length((v-lamp[i].xy)*vec2(aspect,1.))/lamp[i].z;
        float k=.62+.22*sin(t*6.3+f*2.1)+.16*sin(t*10.7+f*4.3);
        c+=vec3(1.,.68,.28)*exp(-d*d*3.2)*k*.36*power.w;
      }
      gl_FragColor=vec4(c,1.);
    }`;

  window.livePhoto = function (box, m) {
    const img = box.querySelector("img"), cv = document.createElement("canvas");
    m = m || {};
    const begin = () => {
      const gl = cv.getContext("webgl", { alpha: false, antialias: false });
      if (!gl) return;
      const scale = Math.min(1, 1280 / img.naturalWidth);
      cv.width = Math.round(img.naturalWidth * scale); cv.height = Math.round(img.naturalHeight * scale);
      const pr = gl.createProgram();
      for (const [type, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) {
        const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return; }
        gl.attachShader(pr, s);
      }
      gl.linkProgram(pr);
      if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
      gl.useProgram(pr);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const at = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      for (const [k, val] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, val);
      // Draw at canvas size first: very large photos can exceed a phone's texture limit.
      const tmp = document.createElement("canvas"); tmp.width = cv.width; tmp.height = cv.height;
      tmp.getContext("2d").drawImage(img, 0, 0, tmp.width, tmp.height);
      try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, tmp); }
      catch (e) { console.warn("Photo movement needs a web address; it cannot run from a double-clicked file."); return; }

      const U = (n) => gl.getUniformLocation(pr, n), pct = (n) => (Number(n) || 0) / 100;
      const areas = [...(m.palms || []).map((a) => [a, 0]), ...(m.fabric || []).map((a) => [a, 1])].slice(0, MAX);
      const sway = new Float32Array(MAX * 4), kind = new Float32Array(MAX), lamp = new Float32Array(MAX * 3);
      areas.forEach(([a, k], i) => { sway.set([pct(a.x), pct(a.y), pct(a.width) / 2, pct(a.height) / 2], i * 4); kind[i] = k; });
      (m.lanterns || []).slice(0, MAX).forEach((a, i) => lamp.set([pct(a.x), pct(a.y), pct(a.size)], i * 3));
      const s = m.strength || {}, val = (k) => (s[k] == null ? 1 : +s[k]);
      gl.uniform4fv(U("sway"), sway); gl.uniform1fv(U("kind"), kind); gl.uniform3fv(U("lamp"), lamp);
      gl.uniform2f(U("sea"), m.water ? pct(m.water.top) : 2, m.water ? pct(m.water.bottom) : 3);
      gl.uniform4f(U("power"), val("water"), val("palms"), val("fabric"), val("lanterns"));
      gl.uniform1f(U("aspect"), cv.width / cv.height);
      gl.viewport(0, 0, cv.width, cv.height);

      let raf = 0, last = 0, lost = false;
      const uT = U("t"), t0 = performance.now();
      const draw = (now) => {
        raf = requestAnimationFrame(draw);
        if (now - last < 30) return; // about 30 frames a second saves battery
        last = now;
        gl.uniform1f(uT, (now - t0) / 1000); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      };
      cv.addEventListener("webglcontextlost", () => { lost = true; cancelAnimationFrame(raf); cv.remove(); });
      gl.uniform1f(uT, 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      cv.setAttribute("aria-hidden", "true"); box.append(cv);
      new IntersectionObserver((e) => {
        cancelAnimationFrame(raf);
        if (e[e.length - 1].isIntersecting && !lost) raf = requestAnimationFrame(draw);
      }).observe(box);

      // Add ?guide to the address to see the areas while setting positions.
      if (new URLSearchParams(location.search).has("guide")) {
        const add = (n, x, y, w, h, c, round) => box.insertAdjacentHTML("beforeend", `<i class="guide" style="left:${x - w / 2}%;top:${y - h / 2}%;width:${w}%;height:${h}%;border-color:${c};border-radius:${round ? "50%" : 0}">${n}</i>`);
        if (m.water) add("water", 50, (+m.water.top + +m.water.bottom) / 2, 100, m.water.bottom - m.water.top, "#00a", false);
        (m.palms || []).forEach((a, i) => add("palm " + (i + 1), a.x, a.y, a.width, a.height, "#080", true));
        (m.fabric || []).forEach((a, i) => add("fabric " + (i + 1), a.x, a.y, a.width, a.height, "#c0c", true));
        (m.lanterns || []).forEach((a, i) => add("lamp " + (i + 1), a.x, a.y, a.size, a.size, "#e60", true));
      }
    };
    if (img.complete && img.naturalWidth) begin(); else img.addEventListener("load", begin, { once: true });
  };
})();
