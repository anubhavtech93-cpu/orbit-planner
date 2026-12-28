"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const html=fs.readFileSync(require("node:path").join(__dirname,"index.html"),"utf8");
const source=html.match(/<script id="orbit-core">([\s\S]*?)<\/script>/)[1];
vm.runInThisContext(source);
const core=globalThis.OrbitCore;
const near=(actual,expected,tolerance=1e-6)=>assert.ok(Math.abs(actual-expected)<=tolerance,`${actual} not close to ${expected}`);
const tests={
"J2000 mean sidereal angle":()=>near(core.localSidereal(new Date("2000-01-01T12:00:00Z"),0),280.46061837),
"east longitude increases sidereal angle":()=>near(core.localSidereal(new Date("2000-01-01T12:00:00Z"),30),310.46061837),
"equatorial meridian target reaches zenith":()=>{const p=core.position(0,0,0,0);near(p.altitude,90);assert.equal(p.azimuth,null);},
"equatorial east horizon":()=>{const p=core.position(6,0,0,0);near(p.altitude,0);near(p.azimuth,90);},
"equatorial west horizon":()=>{const p=core.position(18,0,0,0);near(p.altitude,0);near(p.azimuth,270);},
"north celestial pole altitude matches latitude":()=>{const p=core.position(0,90,35,120);near(p.altitude,35);near(p.azimuth,0);},
"site boundaries":()=>{assert.ok(core.validateSite(-90,180));assert.ok(core.validateSite(90,-180));assert.equal(core.validateSite(90.1,0),false);assert.equal(core.validateSite(0,181),false);assert.equal(core.validateSite(NaN,0),false);},
"UTC dates validate":()=>{assert.equal(core.parseUtc("2024-02-29","15:00").toISOString(),"2024-02-29T15:00:00.000Z");assert.throws(()=>core.parseUtc("2025-02-29","15:00"));assert.throws(()=>core.parseUtc("2024-02-29","25:00"));},
"altitude classes and clock wrap":()=>{assert.equal(core.status(25),"good");assert.equal(core.status(0),"low");assert.equal(core.status(-0.1),"below");assert.equal(core.clockLabel(359.99),"00:00");},
"catalog finite sorted":()=>{const result=core.evaluateTargets(new Date("2026-12-29T02:00:00Z"),28.6,77.2);assert.equal(result.targets.length,9);for(let i=0;i<result.targets.length;i++){const p=result.targets[i];assert.ok(p.altitude>=-90&&p.altitude<=90);assert.ok(p.azimuth===null||p.azimuth>=0&&p.azimuth<360);if(i>0)assert.ok(result.targets[i-1].altitude>=p.altitude);}}
};
let pass=0;for(const [name,test] of Object.entries(tests)){try{test();pass++;console.log("PASS",name);}catch(e){console.error("FAIL",name,e.message);process.exitCode=1;}}
console.log(`${pass}/${Object.keys(tests).length} tests passed`);
