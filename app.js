"use strict";
const response = (choice) => choice === "yes"
  ? { message: "You made my day! ♥", detail: "Thank you for the sweet answer.", celebrate: true }
  : { message: "That's okay!", detail: "Your answer is yours. Thanks for being honest.", celebrate: false };
if (typeof module !== "undefined") module.exports = { response };
if (typeof document !== "undefined") {
  const question = document.getElementById("question"), result = document.getElementById("result");
  const message = document.getElementById("message"), detail = document.getElementById("result-detail");
  const video = document.getElementById("result-video"), celebration = document.getElementById("celebration");
  const canvas = document.getElementById("heart-particles"), motion = document.getElementById("motion");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let paused = reduced.matches, raf = 0, w=0,h=0,dpr=1;
  const ctx = canvas.getContext("2d");
  const points = [];
  // Fixed deterministic points on a classic parametric heart, projected in perspective.
  for (let i=0; i<480; i++) {
    const t = Math.PI * 2 * i / 480;
    const x=16*Math.sin(t)**3, y=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);
    const ring = .86 + .16 * ((i*37 % 53)/52);
    points.push({x:x*ring,y:y*ring,z:((i*29%61)/60-.5)*4,r:.6+((i*17)%7)/6});
  }
  function resize() {
    const bounds=canvas.getBoundingClientRect(); w=bounds.width;h=bounds.height;dpr=Math.min(window.devicePixelRatio||1,2);
    canvas.width=Math.max(1,Math.round(w*dpr));canvas.height=Math.max(1,Math.round(h*dpr));
    if (ctx) ctx.setTransform(dpr,0,0,dpr,0,0);
    draw(0);
  }
  function draw(time) {
    if (!ctx) return;
    const zoom=Math.min(w/40,h/44,22), spin=Math.sin(time*.00042)*.33;
    ctx.clearRect(0,0,w,h);ctx.fillStyle="#c4477860";
    for (const p of points) {
      const x=p.x*Math.cos(spin)+p.z*Math.sin(spin), z=-p.x*Math.sin(spin)+p.z*Math.cos(spin);
      const perspective=70/(70-z), px=w/2+x*zoom*perspective, py=h*.47-p.y*zoom*perspective;
      ctx.beginPath();ctx.arc(px,py,p.r*perspective,0,Math.PI*2);ctx.fill();
    }
  }
  function loop(time){raf=0;draw(time);if (!paused&&!document.hidden&&!reduced.matches&&ctx) raf=requestAnimationFrame(loop);}
  function sync(){
    if (raf) cancelAnimationFrame(raf); raf=0;
    document.querySelector(".scene").classList.toggle("paused", paused||reduced.matches);
    motion.hidden=(!ctx||reduced.matches);
    motion.setAttribute("aria-pressed",String(paused));
    motion.textContent=paused?"Resume animation":"Pause animation";
    if (!paused&&!reduced.matches&&!document.hidden&&ctx) raf=requestAnimationFrame(loop); else draw(0);
  }
  motion.addEventListener("click",()=>{paused=!paused;sync();});
  document.addEventListener("visibilitychange",sync);
  if (reduced.addEventListener) reduced.addEventListener("change",sync);
  window.addEventListener("resize",resize);
  function answer(choice) {
    const value=response(choice);
    question.hidden=true; result.hidden=false; celebration.hidden=!value.celebrate;
    message.textContent=value.message;detail.textContent=value.detail;
    // The bundled video does not control the experience; user can play it manually.
    video.pause(); if (value.celebrate) video.currentTime=0;
    message.focus();
  }
  document.getElementById("yes").addEventListener("click",()=>answer("yes"));
  document.getElementById("no").addEventListener("click",()=>answer("no"));
  document.getElementById("again").addEventListener("click",()=>{video.pause();result.hidden=true;question.hidden=false;document.getElementById("yes").focus();});
  resize();sync();
}
