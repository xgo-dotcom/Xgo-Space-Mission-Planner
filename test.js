"use strict";
/* Xgo Space Mission Planner v1000.0 tests — plain Node, no network, no deps.
   Run: node test.js */
const fs = require("fs"), path = require("path"), vm = require("vm");
const dir = __dirname;
let pass = 0, fail = 0;
function ok(cond, name) { if (cond) { pass++; } else { fail++; console.log("FAIL:", name); } }
function near(a, b, tol, name) { ok(typeof a === "number" && Math.abs(a - b) <= tol, name + " (got " + a + ", want ~" + b + ")"); }
const html = fs.readFileSync(path.join(dir, "index.html"), "utf8");
const readme = fs.readFileSync(path.join(dir, "README.md"), "utf8");

// ---- File set: exactly the 8 standard files ----
const FILES = ["index.html", "README.md", "LICENSE", "CODEOWNERS", "CONTRIBUTING.md",
  "BRANCH-PROTECTION.md", "CODE_OF_CONDUCT.md", "test.js","icon.webp"];
FILES.forEach(f => ok(fs.existsSync(path.join(dir, f)), "exists " + f));
ok(fs.readdirSync(dir).filter(f => !f.startsWith(".")).length === 9, "exactly 9 files in project");
const lic = fs.readFileSync(path.join(dir, "LICENSE"), "utf8");
ok(/All Rights Reserved/.test(lic) && /Joel Garland/.test(lic) && /Xgo/.test(lic) && /2026/.test(lic), "licence ARR Joel Garland/Xgo 2026");
ok(!/MIT License|Apache License|GNU GENERAL PUBLIC/.test(lic), "licence not permissive");
ok(fs.readFileSync(path.join(dir, "CODEOWNERS"), "utf8").includes("* @mrj101-dotcom"), "codeowners Joel");
const contrib = fs.readFileSync(path.join(dir, "CONTRIBUTING.md"), "utf8");
ok(/ask first/i.test(contrib) && /pull request only/i.test(contrib), "contributing ask-first PR-only");
ok(/moelzy merges/i.test(contrib) && /Joel merges only/i.test(contrib), "contributing moelzy merges");
ok(/Space Mission Planner/.test(contrib), "contributing named for this project");
const branch = fs.readFileSync(path.join(dir, "BRANCH-PROTECTION.md"), "utf8");
ok(/Require review from Code Owners/.test(branch) && /Do not allow bypassing/.test(branch), "branch protection steps");
ok(/Be kind/.test(fs.readFileSync(path.join(dir, "CODE_OF_CONDUCT.md"), "utf8")), "code of conduct present");

// ---- Safety: no network / eval / external resources ----
["fetch(", "XMLHttpRequest", "WebSocket", "eval(", "http://", "<script src", "<link rel=\"stylesheet\""]
  .forEach(s => ok(!html.includes(s), "no " + s));
ok(!html.replace(/href="https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^"]+"/g, 'href=""').includes("https://"), "no https:// except Stripe/PayPal subscription links");
ok(!/type\s*=\s*"password"/.test(html), "no password field");
ok(html.trimStart().startsWith("<!DOCTYPE html>"), "doctype");
ok(html.trimEnd().endsWith("</html>"), "closing html");

// ---- Honest limits: educational toy, not flight software, no real data ----
["educational toy", "not real flight software", "no real launch data",
 "not a real ephemeris", "not real launch windows", "illustrative",
 "Never use this to size a real vehicle", "does not track real rockets",
 "localStorage", "data stays on this device", "no network calls"]
  .forEach(s => ok(html.toLowerCase().includes(s.toLowerCase()), "honest: " + s));
ok(readme.includes("A$20/month") && readme.includes("All Rights Reserved"), "readme price+licence");
ok(/educational toy/i.test(readme) && /not real flight software/i.test(readme), "readme toy warning");
ok(/no real launch data/i.test(readme), "readme no real launch data");
ok(readme.includes("## New specifications v1000.0"), "spec README section");
ok(readme.includes("guide.png") && readme.includes("promo.mp4"), "spec README guide+promo");
ok(readme.includes("moelzy merges"), "spec README permission rules");
ok(/local preview before live/i.test(readme) && /local preview before live/i.test(html), "local preview before live labelled");

// ---- Layout: left scrolling icon rail, phone-first dark terminal ----
const PAGES = ["home", "timeline", "windows", "deltav", "phases", "export", "help"];
PAGES.forEach(p => {
  ok(html.includes('id="page-' + p + '"'), "page " + p);
  ok(html.includes('data-page="' + p + '"'), "rail " + p);
});
ok(html.includes('class="rail"') && /overflow-y:auto/.test(html), "left scrolling rail");
ok(html.includes("position:fixed") && html.includes("width:64px"), "rail fixed 64px");
ok(html.includes("padding-left:64px"), "body offset for rail");
ok(html.includes('name="viewport"') && html.includes("width=device-width"), "viewport meta");
ok(/max-width:480px/.test(html), "phone media query");
ok(html.includes("overflow-x:hidden") && html.includes("max-width:100%"), "no-overflow guard");
ok(html.includes(":focus-visible"), "focus visible");
ok(html.includes("prefers-reduced-motion"), "reduced motion");
ok(html.includes("aria-current"), "aria-current rail");
ok(html.includes("@media print"), "print CSS");
ok(/#050a12/i.test(html) && /--acc:#38e1ff/i.test(html), "dark terminal palette");
ok(html.includes("© 2026 Joel Garland / Xgo"), "copyright footer");
ok(html.includes("v1000.0") && readme.includes("v1000.0"), "version v1000.0");
ok(html.includes("A$20/month"), "suggested price in app");

// ---- Controls present ----
["missionName", "destination", "startDate", "destInfo", "statDest", "statBudget",
 "statProgress", "statMilestones", "timelineList", "msName", "msDay", "msNote",
 "msAdd", "msPreset", "winTarget", "winStart", "winCount", "winRun", "winOut",
 "dvPreset", "dvIsp", "dvWet", "dvDry", "dvTarget", "dvRun", "dvOut", "dvRatio",
 "dvProp", "dvFrac", "dvVerdict", "phaseList", "phaseScore", "phaseReset",
 "exportBtn", "copyBtn", "refreshBtn", "exportText", "resetAll"]
  .forEach(id => ok(html.includes('id="' + id + '"'), "control #" + id));
ok((html.match(/addEventListener/g) || []).length >= 15, "event listeners wired");
ok(html.includes("URL.createObjectURL") && html.includes("xgo-space-mission-plan.json"), "JSON download wired");
ok(html.includes("navigator.clipboard"), "copy JSON wired");

// ---- Extract and run pure logic ----
const script = html.split("<script>")[1].split("</script>")[0];
const sandbox = { console };
const logic = script.split("/* ===== App state")[0];
vm.runInNewContext(logic + "\nthis.__={G0,VERSION,DISCLAIMER,DESTINATIONS,ENGINES,PRESET_MILESTONES,PHASES," +
  "deltaV,massRatio,propellantMass,propellantFraction,requiredWetMass,validateCalc," +
  "parseISODate,addDaysISO,daysBetweenISO,toyWindows,sortMilestones,validateMilestone," +
  "totalPhaseItems,scoreChecklist,destinationById,buildExport};", sandbox);
const L = sandbox.__;

ok(L.VERSION === "v1000.0", "logic version");
ok(L.G0 === 9.80665, "g0 constant");
ok(/Educational toy only/.test(L.DISCLAIMER) && /Not real flight software/.test(L.DISCLAIMER), "disclaimer wording");
ok(L.DESTINATIONS.length === 5, "5 destination presets");
L.DESTINATIONS.forEach(d => ok(d.budgetKmS > 0 && d.cycleDays > 0 && d.windowDays > 0 && !!d.note, "destination sane " + d.id));
ok(L.destinationById("mars").cycleDays === 780, "mars toy cycle");
ok(L.destinationById("nope").id === "leo", "unknown destination falls back");
ok(L.ENGINES.length === 5, "5 engine presets");
L.ENGINES.forEach(e => ok(e.isp > 0 && /illustrative|Custom/.test(e.name), "engine labelled " + e.id));
ok(L.PRESET_MILESTONES.length === 9, "9 preset milestones");
ok(L.PRESET_MILESTONES.some(m => m.day === 0), "preset has T-0");
ok(L.PHASES.length === 5, "5 mission phases");
ok(L.totalPhaseItems() === 19, "19 checklist steps");

// Rocket equation: dv = Isp*g0*ln(m0/mf)
near(L.deltaV(300, 1000, 400), 300 * 9.80665 * Math.log(2.5), 0.001, "rocket equation exact");
near(L.deltaV(300, 1000, 400) / 1000, 2.696, 0.01, "rocket equation ~2.70 km/s");
ok(L.deltaV(450, 1000, 400) > L.deltaV(300, 1000, 400), "higher Isp gives more dv");
ok(L.deltaV(300, 2000, 400) > L.deltaV(300, 1000, 400), "more propellant gives more dv");
ok(L.deltaV(300, 2000, 400) < 2 * L.deltaV(300, 1000, 400), "log bite: doubling wet mass does not double dv");
ok(isNaN(L.deltaV(300, 400, 400)), "dry==wet rejected");
ok(isNaN(L.deltaV(300, 300, 400)), "dry>wet rejected");
ok(isNaN(L.deltaV(0, 1000, 400)) && isNaN(L.deltaV(300, 0, 400)) && isNaN(L.deltaV(300, 1000, -1)), "non-positive rejected");
ok(isNaN(L.deltaV("x", 1000, 400)), "non-number rejected");
near(L.massRatio(1000, 400), 2.5, 1e-9, "mass ratio");
ok(L.propellantMass(1000, 400) === 600, "propellant mass");
near(L.propellantFraction(1000, 400), 0.6, 1e-9, "propellant fraction");
near(L.requiredWetMass(400, 300, L.deltaV(300, 1000, 400)), 1000, 0.01, "inverse round-trips");
ok(L.requiredWetMass(400, 300, 0) === 400, "zero dv needs no propellant");
ok(isNaN(L.requiredWetMass(400, 300, -5)), "negative target rejected");
ok(L.validateCalc(300, 1000, 400, 3).length === 0, "valid calc passes");
ok(L.validateCalc(0, 1000, 400, 3).length >= 1, "bad Isp flagged");
ok(L.validateCalc(300, 400, 400, 3).some(e => /less than wet/.test(e)), "dry>=wet flagged in words");
ok(L.validateCalc(20000, 1000, 400, 3).some(e => /toy limit/.test(e)), "absurd Isp flagged");
ok(L.validateCalc(300, 1000, 400, -1).length >= 1, "negative target flagged");

// Dates + toy windows
ok(L.addDaysISO("2027-01-15", 0) === "2027-01-15", "add 0 days");
ok(L.addDaysISO("2027-01-15", -30) === "2026-12-16", "add negative days");
ok(L.addDaysISO("2028-02-28", 1) === "2028-02-29", "leap year handled");
ok(L.addDaysISO("2027-02-28", 1) === "2027-03-01", "non-leap year handled");
ok(L.addDaysISO("not-a-date", 1) === null, "bad date rejected");
ok(L.parseISODate("2027-02-30") === null, "impossible date rejected");
ok(L.daysBetweenISO("2027-01-01", "2027-01-31") === 30, "days between");
const wins = L.toyWindows("2027-01-15", 780, 30, 3);
ok(wins.length === 3, "3 toy windows");
ok(wins[0].opens === "2027-01-15" && wins[0].closes === "2027-02-13", "first window span");
ok(L.daysBetweenISO(wins[0].opens, wins[1].opens) === 780, "window cycle repeats");
ok(L.toyWindows("2027-01-15", 29.5, 3, 99).length === 12, "window count capped at 12");
ok(L.toyWindows("bad", 30, 3, 3).length === 0, "bad window start rejected");
ok(L.toyWindows("2027-01-15", 0, 3, 3).length === 0, "bad cycle rejected");

// Timeline + checklist
const sorted = L.sortMilestones([{ day: 3, name: "c" }, { day: -7, name: "a" }, { day: 0, name: "b" }]);
ok(sorted.map(m => m.name).join("") === "abc", "milestones sorted by day");
ok(L.validateMilestone("Launch", 0).length === 0, "valid milestone passes");
ok(L.validateMilestone("", 0).length >= 1, "unnamed milestone flagged");
ok(L.validateMilestone("X", 1.5).length >= 1, "fractional day flagged");
ok(L.validateMilestone("X", 99999).length >= 1, "far-future milestone flagged");
ok(L.scoreChecklist(0, 19) === 0 && L.scoreChecklist(19, 19) === 100, "score ends");
ok(L.scoreChecklist(1, 0) === 0, "score zero-total safe");
ok(L.scoreChecklist(99, 19) === 100, "score clamped");

// Export JSON shape
const exp = L.buildExport({
  name: "Test Mission", destination: "moon", startDate: "2027-01-15",
  milestones: [{ day: 0, name: "Launch", note: "" }, { day: -7, name: "Rehearsal", note: "practice" }],
  checked: ["p0", "p1"], calc: { isp: 300, wet: 1000, dry: 400, targetKmS: 3 }
});
ok(exp.app === "Xgo Space Mission Planner" && exp.version === "v1000.0", "export app+version");
ok(exp.kind === "educational-toy-mission-plan", "export kind labelled toy");
ok(/Not real flight software/.test(exp.disclaimer), "export carries disclaimer");
ok(exp.mission.name === "Test Mission" && exp.mission.destinationPreset === "moon", "export mission fields");
ok(exp.timeline.length === 2 && exp.timeline[0].name === "Rehearsal" && exp.timeline[0].date === "2027-01-08", "export timeline sorted+dated");
ok(exp.phases.doneCount === 2 && exp.phases.totalCount === 19 && exp.phases.percentDone === 11, "export phase score");
ok(exp.deltaVToy.isp === 300, "export calc inputs");
ok(JSON.parse(JSON.stringify(exp)).mission.pretendLaunchDate === "2027-01-15", "export is valid JSON");


// ---- Xgo 3D spec: pop rail, animated hero, zoom ----
ok(/perspective:700px/.test(html) && /transform-style:preserve-3d/.test(html), "3d rail perspective preserve-3d");
ok(html.includes("translateZ(20px)") && html.includes("linear-gradient(160deg,#16324d"), "3d rail gradient face icon depth");
ok(html.includes("@keyframes railPop") && html.includes("nth-child(7)") && html.includes("animation-delay"), "rail staggered pop-in");
ok(html.includes("@media (hover:hover) and (pointer:fine)"), "rail hover lift fine pointers only");
ok(/button:active\{transform:translateZ\(2px\) scale\(\.94\)/.test(html), "rail press compress");
ok(/button\.active[^{]*\{[^}]*translateZ\(16px\)/.test(html), "rail selected stays raised");
ok(html.includes("min-height:52px") && html.includes("min-width:48px"), "rail tap targets >=48px");
ok(html.includes('id="heroCanvas"') && html.includes('class="hero3d"'), "hero canvas present");
ok(html.includes("touch-action:none") && html.includes("pointer-events:none"), "hero touch zoom + caption passthrough");
ok(html.includes('data-zoom="in"') && html.includes('data-zoom="out"') && html.includes('data-zoom="reset"'), "zoom +/- reset buttons");
ok(html.includes('aria-label="Zoom in hero visual"') && html.includes('aria-label="Reset hero zoom"'), "zoom buttons labelled");
ok(html.includes('"wheel"') && html.includes("{passive:false}"), "wheel zoom");
ok(html.includes("pointerdown") && html.includes("pointermove") && html.includes("pinchDist"), "pinch + drag pan pointers");
ok(html.includes("panViewBy") && html.includes("zoomViewAt") && html.includes("clampZoomPan"), "zoom pan clamp helpers");
ok(html.includes("* 0.18") && html.includes("smooth zoom/pan"), "smooth zoom lerp");
ok(html.includes("Math.min(window.devicePixelRatio || 1, 2)"), "hero DPR cap 2");
ok(html.includes("ts - last < 33") && html.includes("document.hidden") && html.includes("visibilitychange"), "hero ~30fps cap + pause hidden");
ok(html.includes('matchMedia("(prefers-reduced-motion: reduce)")'), "hero reduced-motion static frame");
ok(/prefers-reduced-motion:reduce\)\{[^}]*nav\.rail button/.test(html), "reduced-motion kills rail transforms");
const zoomSrc = html.split("/*ZOOM-PURE-START*/")[1].split("/*ZOOM-PURE-END*/")[0];
const zsandbox = {};
vm.runInNewContext(zoomSrc + "\nthis.__={clampZoomScale,clampZoomPan,zoomViewAt,panViewBy};", zsandbox);
const Z = zsandbox.__;
ok(Z.clampZoomScale(0.5) === 1 && Z.clampZoomScale(9) === 3 && Z.clampZoomScale(2) === 2, "zoom scale clamped 1-3");
const zv = Z.zoomViewAt({scale:1,x:0,y:0}, 2, 150, 100, 300, 200);
ok(zv.scale === 2 && zv.x === -150 && zv.y === -100, "zoom at point keeps point fixed");
ok(Z.zoomViewAt({scale:3,x:-600,y:-400}, 5, 0, 0, 300, 200).scale === 3, "zoom in stops at max");
ok(Z.zoomViewAt({scale:1,x:0,y:0}, 0.1, 150, 100, 300, 200).scale === 1, "zoom out stops at 1x");
const zp = Z.panViewBy({scale:2,x:-100,y:-50}, -9999, 9999, 300, 200);
ok(zp.x === -300 && zp.y === 0, "pan clamped to scene edges");
ok(Z.panViewBy({scale:1,x:0,y:0}, 80, 80, 300, 200).x === 0, "no pan at 1x");

ok(/stylised simulation/i.test(html) && html.includes("Earth–Moon trajectory"), "hero labelled stylised Earth-Moon");
ok(html.includes("drawSpaceHero") && html.includes("heroBezier") && html.includes("EARTH") && html.includes("MOON"), "hero rocket Earth Moon scene");
ok(html.includes("HERO_STARS") && html.includes("lineDashOffset"), "hero parallax stars + flowing trajectory");
ok(!/https?:\/\//.test(html.replace(/href="https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^"]+"/g, 'href=""')) && !/<img[^>]+src="https?:/.test(html), "hero no external assets except Stripe/PayPal subscription links");

/* Xgo style + picture guide */
;(()=>{const _h=require("fs").readFileSync(__dirname+"/index.html","utf8");const _ok=(c,m)=>{if(!c){console.error("FAIL style: "+m);process.exitCode=1;throw new Error(m);}};
_ok(_h.includes("xgo-watermark"),"watermark");_ok(_h.includes("data:image/webp;base64,"),"embedded icon");_ok(_h.includes("xgo-diagram"),"diagram");_ok(_h.includes("How it works — picture guide"),"picture guide");_ok(_h.includes("Pick destination")&&_h.includes("Fly phases"),"diagram steps");_ok(_h.includes("font-size:15.5px"),"smaller clearer font");})();
console.log("\n" + pass + "/" + (pass + fail) + " tests pass");
process.exit(fail ? 1 : 0);
