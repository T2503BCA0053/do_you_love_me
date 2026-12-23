const test=require("node:test"),assert=require("node:assert/strict");
const {createUI}=require("./dom-harness.cjs");
const root=require("node:path").join(__dirname,"..");
test("both answers and restart work without GPU or Canvas",()=>{
 const {el,ctx}=createUI(root,"do_you_love_me.html","app.js",{reduced:true});
 assert.equal(el("question").hidden,false); assert.equal(el("result").hidden,true);
 el("no").dispatch("click");assert.equal(el("question").hidden,true);assert.equal(el("message").textContent,"That's okay!");assert.equal(el("celebration").hidden,true);assert.equal(ctx.focused,el("message"));
 el("again").dispatch("click");assert.equal(el("question").hidden,false);assert.equal(ctx.focused,el("yes"));
 el("yes").dispatch("click");assert.equal(el("celebration").hidden,false);assert.equal(el("result").hidden,false);assert.match(el("message").textContent,/day/);
});
test("particle mode supports playback toggle",()=>{
 const canvas={setTransform(){},clearRect(){},beginPath(){},arc(){},fill(){}};const {el}=createUI(root,"do_you_love_me.html","app.js",{canvas});
 assert.equal(el("motion").hidden,false);el("motion").dispatch("click");assert.equal(el("motion").getAttribute("aria-pressed"),"true");el("motion").dispatch("click");assert.equal(el("motion").getAttribute("aria-pressed"),"false");
});
