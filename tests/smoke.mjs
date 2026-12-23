// End-to-end checks in a real browser. Run: npm test
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const url=new URL('../index.html',import.meta.url).href,b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined});let n=0;const ok=m=>console.log(`ok ${++n} ${m}`);
const open=async(o={},hash='')=>{const c=await b.newContext({viewport:{width:1280,height:800},...o}),p=await c.newPage(),bad=[];p.on('pageerror',e=>bad.push(e.message));await p.goto(url+hash);await p.waitForFunction(()=>loop.power);return{c,p,bad}};
const settled=(p,t=20000)=>p.waitForFunction(()=>Math.abs(loop.pos-loop.target)<.03,null,{timeout:t});
const phone=w=>({viewport:{width:w,height:800},isMobile:true,hasTouch:true});
for(const[name,o]of[['desktop',{}],['phone',phone(390)],['small phone',phone(360)]]){const{c,p,bad}=await open(o);const ids=await p.$$eval('.sec',s=>s.map(x=>x.id));
 for(let i=0;i<ids.length;i++){await p.evaluate(i=>loop.go(i),i);await settled(p);assert.equal(await p.evaluate(()=>location.hash),'#'+ids[i]);assert.ok(await p.evaluate(id=>{const e=document.querySelector('#'+id+'>div');return e.scrollWidth<=e.clientWidth+1&&document.documentElement.scrollWidth<=innerWidth},ids[i]),ids[i]+' is too wide')}
 assert.deepEqual(bad,[]);await c.close();ok(`${name}: every section settles and fits`)}
{const{c,p}=await open();await settled(p);await p.click('text=Push it harder');await p.waitForFunction(()=>Math.abs(loop.pos-loop.target)>.05);await settled(p);ok('a push is corrected');
 await p.click('#power');await p.waitForTimeout(1500);assert.ok(await p.evaluate(()=>Math.abs(loop.pos-loop.target)>.15));await p.click('#power');await settled(p);ok('the page sags without power and recovers');
 await p.evaluate(()=>{loop.tune([60,220,0]);loop.push(1)});await p.waitForFunction(()=>loop.gain.kp===110,null,{timeout:60000});await settled(p,30000);ok('the watchdog rescues an unstable loop');await c.close()}
{const{c,p}=await open({},'#arm');await p.waitForFunction(()=>loop.arm.ink>300&&!loop.arm.left,null,{timeout:60000});ok('the robot arm signs her name');await c.close()}
{const{c,p}=await open({},'#boot');await settled(p);await p.click('#reset');await p.waitForFunction(()=>/clean, correct/.test(document.querySelector('#fate').textContent));await p.click('[data-boot="2"]');await p.click('#reset');await p.waitForFunction(()=>/garbage/.test(document.querySelector('#fate').textContent));ok('boot steps show what breaks');await c.close()}
{const{c,p}=await open({},'#spi');await settled(p);await p.fill('#ch','A');await p.waitForFunction(()=>/^01000001\s+0x41$/.test(document.querySelector('#bits').textContent),null,{timeout:5000});ok('SPI bits are correct');await c.close()}
{const{c,p}=await open({colorScheme:'dark'});assert.equal(await p.evaluate(()=>document.documentElement.dataset.theme),'dark');await p.click('#theme');assert.equal(await p.evaluate(()=>document.documentElement.dataset.theme),'light');ok('themes follow the system and can be switched');await c.close()}
{const{c,p,bad}=await open({reducedMotion:'reduce'});await p.evaluate(()=>loop.go(4));assert.equal(await p.evaluate(()=>loop.pos),await p.evaluate(()=>loop.target));assert.deepEqual(bad,[]);ok('reduced motion moves without swinging');await c.close()}
await b.close();console.log('All checks passed');
