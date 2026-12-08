(async function () {
function checksum(bytes){let acc=0xffffffff;for(const byte of bytes){acc^=byte;for(let bit=0;bit<8;bit++)acc=(acc>>>1)^(acc&1?0xedb88320:0)}return (~acc)>>>0}
function archive(items){const out=[],dir=[];let pos=0,cd=0;const head=n=>new DataView(new ArrayBuffer(n));for(const [name,data] of items){const path=new TextEncoder().encode(name),crc=checksum(data),a=head(30),b=head(46);if(path.length>65535||pos+30+path.length+data.length>0xffffffff)throw Error('ZIP quá lớn');a.setUint32(0,0x04034b50,true);a.setUint16(4,20,true);a.setUint16(6,2048,true);a.setUint16(12,33,true);b.setUint32(0,0x02014b50,true);b.setUint16(4,20,true);b.setUint16(6,20,true);b.setUint16(8,2048,true);b.setUint16(14,33,true);for(const [v,i] of [[a,14],[b,16]]){v.setUint32(i,crc,true);v.setUint32(i+4,data.length,true);v.setUint32(i+8,data.length,true);v.setUint16(i+12,path.length,true)}b.setUint32(42,pos,true);out.push(a.buffer,path,data);dir.push(b.buffer,path);pos+=30+path.length+data.length;cd+=46+path.length}if(items.length>65535||pos+cd+22>0xffffffff)throw Error('ZIP quá lớn');const end=head(22);end.setUint32(0,0x06054b50,true);end.setUint16(8,items.length,true);end.setUint16(10,items.length,true);end.setUint32(12,cd,true);end.setUint32(16,pos,true);return new Blob([...out,...dir,end.buffer],{type:'application/zip'})}

const home = 'https://lacgioi2d.io.vn';
if (location.origin !== home || document.getElementById('lg-archive')) return;
const box = document.createElement('aside');
box.id = 'lg-archive';
box.style.cssText = 'position:fixed;right:12px;bottom:12px;z-index:2147483647;background:white;color:#17243b;padding:14px;border:2px solid #264b79;border-radius:10px;font:16px system-ui;max-width:78vw';
const line = document.createElement('p'), meter = document.createElement('progress');
line.setAttribute('role','status'); box.append(line,meter); document.documentElement.append(box);
const targets = new Set(), files = new Map(), list = [], failed = [], packs = [];
let totalBytes = 0, checked = 0;
function queue(raw, base = home) {
  try {
    const u = new URL(raw,base), path = u.pathname;
    if (u.origin !== home || u.href.slice(home.length).startsWith('//')) return;
    if (!/^\/$|^\/index\.html$|^\/[\w./-]+\.(?:js|mjs|css|bin|png|jpe?g|webp|avif|gif|svg|ico|woff2?|ttf|otf|mp3|ogg|wav|mp4|webm|wasm|atlas|fnt)$/i.test(path) && !/^\/assets\/[\w./-]+$/i.test(path)) return;
    if (/^\/(?:api|account|auth|admin|users?)(?:\/|$)/i.test(path) || !/^\/[\w./-]*$/.test(path)) return;
    targets.add(home + path);
  } catch {}
}
function status() {
  line.textContent = 'Đã lưu '+files.size+'/'+targets.size+' file · '+(totalBytes/1048576).toFixed(2)+' MB · '+failed.length+' lỗi';
  meter.max = targets.size; meter.value = checked;
}
async function read(url) {
  const timer = new AbortController(), timeout = setTimeout(()=>timer.abort(),20000);
  let reason = 'Mạng';
  try {
    const res = await fetch(url,{method:'GET',credentials:'omit',redirect:'error',signal:timer.signal});
    reason = res.status;
    if (!res.ok) throw Error();
    const path = new URL(url).pathname.slice(1) || 'index.html';
    const mime = res.headers.get('content-type') || '';
    reason = 'Loại nội dung không phù hợp';
    if ((/html/i.test(mime) && path !== 'index.html') || /json/i.test(mime)) throw Error();
    reason = 'Không đọc được nội dung';
    const bytes = new Uint8Array(await res.arrayBuffer());
    if (!files.has(path)) { files.set(path,bytes); list.push({url,mime,bytes:bytes.length}); totalBytes += bytes.length; }
    if (/^assets\/pack(?:[0-9]|1[01])\.js$/.test(path)) packs.push([url,new TextDecoder().decode(bytes)]);
  } catch(e) { failed.push({url,code:e.name==='AbortError'?'Hết thời gian':reason}); }
  finally { clearTimeout(timeout); checked++; status(); }
}
queue('/'); queue('/index.html');
for(let i=0;i<12;i++) queue('/assets/pack'+i+'.js');
for(const entry of performance.getEntriesByType('resource')) queue(entry.name);
for(const node of document.querySelectorAll('script[src],link[href],img[src]')) queue(node.src || node.href);
status();
const first = [...targets];
for(const url of first) await read(url);
for(const [url,text] of packs){
  for(const match of text.matchAll(/\/assets\/[A-Za-z0-9\/._-]+/g)) queue(match[0]);
  for(const match of text.matchAll(/['"]([A-Za-z0-9/._-]+\.bin)['"]/g)) {queue(match[1],url); if(match[1].startsWith('assets/')) queue('/'+match[1]);}
}
const known = new Set(first);
for(const url of targets) if(!known.has(url)) await read(url);
const now = new Date(), date = now.toISOString();
const stamp = [now.getFullYear(),now.getMonth()+1,now.getDate()].map(n=>String(n).padStart(2,'0')).join('');
const manifest = {files:list,errors:failed,userAgent:navigator.userAgent,date,gameVersion:document.querySelector('meta[name="game-version"]')?.content || null};
let blob, suffix = 'zip';
try {
  blob = archive([...files,['manifest.json',new TextEncoder().encode(JSON.stringify(manifest,null,2))]]);
} catch {
  suffix = 'json';
  try {
    const base64 = {};
    for(const meta of list){
      const bytes = files.get(new URL(meta.url).pathname.slice(1) || 'index.html'), parts = [];
      for(let i=0;i<bytes.length;i+=0x8000){
        let part = ''; for(const ch of bytes.subarray(i,i+0x8000)) part += String.fromCharCode(ch); parts.push(part);
      }
      base64[meta.url] = btoa(parts.join(''));
    }
    blob = new Blob([JSON.stringify({manifest,base64})],{type:'application/json'});
  } catch {line.textContent = 'Không thể đóng gói ZIP hoặc JSON.';return;}
}
const link = document.createElement('a');
link.href = URL.createObjectURL(blob);link.download = 'lac-gioi-rip-'+stamp+'.'+suffix;
link.textContent = 'Tải '+suffix.toUpperCase()+' về Tệp';box.append(link);
line.textContent += ' — Hoàn tất. Hãy up file lên GitHub repo nhat-kiem hoặc gửi vào chat Boba.';
link.click();
})();
