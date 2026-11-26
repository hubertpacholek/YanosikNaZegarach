// SPDX-License-Identifier: GPL-3.0-or-later
'use strict';
/* The cluster map's zoom out (carplay_patch.js RES_DEFAULT): the plan for --panel high advertises the 1088x480 map
 * area as 414x183 mm, 3 times its glass, so the phone draws the map farther out; a carplay an earlier release
 * patched at 138x61 mm still reads as this tool's patch, and the build's stock geometry as stock. On the synthetic
 * carplay (synthetic_carplay.js), no unit's binary needed.
 *   node native/waze-on-cluster/patch/test/zoom_test.js */
var assert = require('assert');
var fs = require('fs');
var path = require('path');
var cp = require('child_process');
var env = require('./head_unit_env.js');
var tmp = require('./tmp.js');
var synthetic = require('./synthetic_carplay.js');
var patcher = require('../carplay_patch.js');
var locator = require('../carplay_locate.js');

var PATCHER = path.join(__dirname, '..', 'carplay_patch.js');
var dir = tmp.dir();
var bin = path.join(dir, 'carplay'), plan = path.join(dir, 'plan');
var built = synthetic.build({});
fs.writeFileSync(bin, built.buf || built);
env.coding && env.coding(7);

function status(file) {
    return cp.execFileSync(process.execPath, [PATCHER, 'status', '--target', file], { encoding: 'utf8' });
}

/* the stock synthetic build: its own geometry, read as stock */
assert.ok(/res:\s+ORIGINAL \(IC_HIGH advertises 1600x800\)/.test(status(bin)), status(bin));

/* the plan: 1088x480 at 179x79 mm */
var r = cp.spawnSync(process.execPath, [PATCHER, 'plan', '--target', bin, '--panel', 'high', '--unproven', '--out', plan], { encoding: 'utf8' });
assert.strictEqual(r.status, 0, r.stdout + r.stderr);
var patched = patcher.overlay(fs.readFileSync(bin), fs.readFileSync(plan, 'utf8'));
assert.ok(!patched.err, patched.err);
var pfile = path.join(dir, 'carplay.patched');
fs.writeFileSync(pfile, patched.buf || patched.out || patched);
var s = status(pfile);
assert.ok(/res:\s+PATCHED \(IC_HIGH advertises 1088x480 at 414x183mm/.test(s), s);
console.log('ok   the plan advertises 1088x480 at 414x183 mm (3 times the glass)');

/* an earlier release's patch, 138x61 mm: still this tool's */
var old = Buffer.from(fs.readFileSync(pfile));
var loc = locator.locate(old);
old.writeUInt32LE(138, loc.res.mm); old.writeUInt32LE(61, loc.res.mm + 4);
var ofile = path.join(dir, 'carplay.old');
fs.writeFileSync(ofile, old);
s = status(ofile);
assert.ok(/res:\s+PATCHED \(IC_HIGH advertises 1088x480 at 138x61mm/.test(s), s);
console.log('ok   an earlier release\'s 138x61 mm patch reads as patched');
old.writeUInt32LE(179, loc.res.mm); old.writeUInt32LE(79, loc.res.mm + 4);
fs.writeFileSync(ofile, old);
assert.ok(/res:\s+PATCHED \(IC_HIGH advertises 1088x480 at 179x79mm/.test(status(ofile)), status(ofile));
console.log('ok   0.14.19\'s 179x79 mm patch reads as patched');

/* any other physical size is not this tool's */
old.writeUInt32LE(150, loc.res.mm); old.writeUInt32LE(70, loc.res.mm + 4);
fs.writeFileSync(ofile, old);
s = status(ofile);
assert.ok(!/res:\s+PATCHED/.test(s), s);
console.log('ok   another physical size is not this tool\'s');
console.log('all 4 passed');
