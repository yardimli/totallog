import test from 'node:test';
import assert from 'node:assert/strict';
import {DayRollover} from '../desktop/src/day-rollover.ts';
test('startup is quiet; midnight remains pending until foreground acknowledgement',()=>{
 const clock=new DayRollover('2026-11-30');
 assert.equal(clock.observe('2026-11-30'),null);
 assert.equal(clock.observe('2026-12-01'),'2026-12-01');
 assert.equal(clock.observe('2026-12-01'),'2026-12-01');
 clock.dismiss();
 assert.equal(clock.observe('2026-12-01'),null);
 assert.equal(clock.observe('2027-01-01'),'2027-01-01');
});
test('relaunch and backward clock changes do not prompt',()=>{
 const clock=new DayRollover('2026-12-01');
 assert.equal(clock.observe('2026-12-01'),null);
 assert.equal(clock.observe('2026-11-30'),null);
});
