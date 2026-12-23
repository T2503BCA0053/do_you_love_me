"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const {response}=require("../app.js");
test("yes gives a celebration",()=>{assert.equal(response("yes").celebrate,true)});
test("no remains a valid and respectful response",()=>{assert.deepEqual(response("no"),{message:"That's okay!",detail:"Your answer is yours. Thanks for being honest.",celebrate:false})});
