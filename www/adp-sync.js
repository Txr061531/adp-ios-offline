/* ADP 二维码同步：离线环境下用「连续多帧二维码」在手机与电脑之间搬数据 */
(function(){
  var KEYS=['appsys_state_v1','adp_state_v2','adp_shots_v2','adp_style_custom','adp_dup_hist','adp_class','adp_font','adp.laststep.v1','adp_keypack','adp_accounts_v1','adp_pwd_v1'];
  var PREFIX='ADP-Q1';      // 帧格式：ADP-Q1|i/n|chunk
  var CHUNK=900;

  function collect(){
    var d={};KEYS.forEach(function(k){try{var v=localStorage.getItem(k);if(v!==null)d[k]=v;}catch(e){}});
    return {magic:'ADP-MIGRATE-1',ver:'5.0.0',at:new Date().toISOString(),data:d,server:null};
  }
  function writeBack(o){
    if(!o||o.magic!=='ADP-MIGRATE-1') throw new Error('不是本平台的同步数据');
    var n=0;Object.keys(o.data||{}).forEach(function(k){localStorage.setItem(k,o.data[k]);n++;});
    return n;
  }
  function encodeAll(){
    if(!window.LZString) throw new Error('压缩库未加载');
    var payload=window.LZString.compressToBase64(JSON.stringify(collect()));
    var frames=[],n=Math.ceil(payload.length/CHUNK)||1;
    for(var i=0;i<n;i++) frames.push(PREFIX+'|'+(i+1)+'/'+n+'|'+payload.slice(i*CHUNK,(i+1)*CHUNK));
    return frames;
  }
  function decodeFrames(frames){
    var n=0,parts=[];
    frames.forEach(function(f){
      var p=f.split('|'); if(p[0]!==PREFIX) return;
      var tag=p[1].split('/'); var i=parseInt(tag[0],10)-1; n=parseInt(tag[1],10);
      parts[i]=p.slice(2).join('|');
    });
    for(var i=0;i<n;i++) if(typeof parts[i]!=='string') throw new Error('还差第 '+(i+1)+' 帧没扫到');
    var js=window.LZString.decompressFromBase64(parts.join(''));
    if(!js) throw new Error('数据解压失败');
    return JSON.parse(js);
  }
  function el(tag,css,text){var e=document.createElement(tag);if(css)e.style.cssText=css;if(text!=null)e.textContent=text;return e;}
  function drawQR(canvas,text,size){
    if(!window.qrcode) throw new Error('二维码库未加载');
    var qr=qrcode(0,'M'); qr.addData(text); qr.make();
    var cnt=qr.getModuleCount(), px=Math.max(2,Math.floor(size/cnt));
    canvas.width=cnt*px; canvas.height=cnt*px;
    canvas.style.width=size+'px'; canvas.style.height=size+'px'; canvas.style.imageRendering='pixelated';
    var g=canvas.getContext('2d'); g.fillStyle='#fff'; g.fillRect(0,0,canvas.width,canvas.height); g.fillStyle='#000';
    for(var y=0;y<cnt;y++)for(var x=0;x<cnt;x++) if(qr.isDark(y,x)) g.fillRect(x*px,y*px,px,px);
    return cnt;
  }
  function panel(){
    var m=el('div','position:fixed;inset:0;background:rgba(8,15,30,.5);z-index:9300;display:flex;align-items:center;justify-content:center;padding:12px');
    m.addEventListener('click',function(e){if(e.target===m){stop();m.remove();}});document.body.appendChild(m);
    var c=el('div','width:560px;max-width:98vw;max-height:92vh;overflow:auto;background:#fff;border-radius:16px;padding:18px;box-shadow:0 20px 60px rgba(16,32,64,.3)');
    c.innerHTML='<div style="font-size:16px;font-weight:700;color:#14213d">二维码同步</div>'
     +'<div style="font-size:12.5px;color:#77839c;line-height:1.8;margin:6px 0 12px">两边都离线也能对接：一台生成二维码（数据大时自动分多帧轮播），另一台用摄像头或截图扫，扫满全部帧后自动导入。</div>'
     +'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">'
     +'<button id="qGen" style="height:36px;padding:0 14px;border-radius:9px;border:1px solid #2563eb;background:#2563eb;color:#fff;font-weight:700;cursor:pointer">生成二维码</button>'
     +'<button id="qCam" style="height:36px;padding:0 14px;border-radius:9px;border:1px solid #cddbfb;background:#f3f7ff;color:#1d3a8f;font-weight:600;cursor:pointer">摄像头扫描</button>'
     +'<button id="qImg" style="height:36px;padding:0 14px;border-radius:9px;border:1px solid #cddbfb;background:#f3f7ff;color:#1d3a8f;font-weight:600;cursor:pointer">识别截图（多选）</button>'
     +'<button id="qClose" style="height:36px;padding:0 14px;border-radius:9px;border:1px solid #e3e8f2;background:#fff;color:#47527a;font-weight:600;cursor:pointer">关闭</button></div>'
     +'<div id="qBox" style="display:flex;flex-direction:column;align-items:center;gap:8px"></div>'
     +'<div id="qMsg" style="font-size:12.5px;margin-top:10px;min-height:18px;color:#1a7f37;line-height:1.7"></div>'
     +'<video id="qVideo" playsinline muted style="display:none;width:100%;max-height:320px;background:#000;border-radius:10px"></video>'
     +'<input type="file" id="qFile" accept="image/*" multiple style="display:none">';
    m.appendChild(c);
    var box=c.querySelector('#qBox'),msg=c.querySelector('#qMsg'),video=c.querySelector('#qVideo'),file=c.querySelector('#qFile');
    var timer=null,play=null,stream=null,canvas=document.createElement('canvas');
    function stop(){ if(timer){clearInterval(timer);timer=null;} if(play){clearInterval(play);play=null;} if(stream){stream.getTracks().forEach(function(t){t.stop();});stream=null;} video.style.display='none'; }
    c.querySelector('#qClose').onclick=function(){ stop(); m.remove(); };
    function done(o){
      try{ var n=writeBack(o); stop(); msg.style.color='#1a7f37'; msg.textContent='同步成功：写入 '+n+' 项，正在刷新…'; setTimeout(function(){location.reload();},700); }
      catch(e){ msg.style.color='#b3261e'; msg.textContent='导入失败：'+e.message; }
    }
    c.querySelector('#qGen').onclick=function(){
      var frames; try{ frames=encodeAll(); }catch(e){ msg.style.color='#b3261e'; msg.textContent=e.message; return; }
      box.innerHTML='';
      var cv=document.createElement('canvas'); box.appendChild(cv);
      var cnt=document.createElement('div'); cnt.style.cssText='font-size:13px;color:#1d3a8f;font-weight:700'; box.appendChild(cnt);
      var i=0;
      function tick(){
        try{ drawQR(cv,frames[i],360); }catch(e){ msg.style.color='#b3261e'; msg.textContent='生成失败：'+e.message; stop(); return; }
        cnt.textContent='第 '+(i+1)+' / '+frames.length+' 帧'+(frames.length>1?'（自动轮播）':'');
        i=(i+1)%frames.length;
      }
      tick();
      if(frames.length>1) play=setInterval(tick,650);
      msg.style.color='#1a7f37'; msg.textContent='已生成 '+frames.length+' 帧，另一边扫到全部帧即完成（约 '+(frames.length*frames[0].length)+' 字符）';
    };
    function scanLoop(){
      if(!video.videoWidth) return;
      canvas.width=video.videoWidth; canvas.height=video.videoHeight;
      var g=canvas.getContext('2d'); g.drawImage(video,0,0,canvas.width,canvas.height);
      var d=g.getImageData(0,0,canvas.width,canvas.height);
      var r=window.jsQR?jsQR(d.data,d.width,d.height):null;
      if(r&&r.data&&/^ADP-Q1\|/.test(r.data)){ got(r.data); }
    }
    var seen={};
    function got(code){
      var p=code.split('|'), tag=p[1].split('/');
      seen[tag[0]]=code;
      var need=parseInt(tag[1],10);
      msg.style.color='#77839c'; msg.textContent='已收到 '+Object.keys(seen).length+' / '+need+' 帧…';
      if(Object.keys(seen).length>=need){
        try{ done(decodeFrames(Object.keys(seen).map(function(k){return seen[k];}))); }
        catch(e){ msg.style.color='#b3261e'; msg.textContent='数据拼不起来：'+e.message; seen={}; }
      }
    }
    c.querySelector('#qCam').onclick=function(){
      if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){ msg.style.color='#b3261e'; msg.textContent='当前环境不支持摄像头，请用「识别截图」'; return; }
      navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}}).then(function(s){
        stream=s; video.srcObject=s; video.style.display='block'; video.play();
        msg.style.color='#77839c'; msg.textContent='对准另一台设备的二维码，保持不动…';
        timer=setInterval(scanLoop,220);
      }).catch(function(e){ msg.style.color='#b3261e'; msg.textContent='打不开摄像头：'+(e&&e.message||e)+'（可改用识别截图）'; });
    };
    c.querySelector('#qImg').onclick=function(){ file.click(); };
    file.onchange=function(){
      var fs=Array.prototype.slice.call(file.files||[]); if(!fs.length) return;
      var idx=0,hit=0;
      function next(){
        if(idx>=fs.length){ if(!hit){msg.style.color='#b3261e'; msg.textContent='这些图里没识别到二维码';} file.value=''; return; }
        var f=fs[idx++], img=new Image();
        img.onload=function(){
          canvas.width=img.width; canvas.height=img.height;
          var g=canvas.getContext('2d'); g.drawImage(img,0,0);
          var d=g.getImageData(0,0,img.width,img.height);
          var r=window.jsQR?jsQR(d.data,d.width,d.height):null;
          if(r&&r.data&&/^ADP-Q1\|/.test(r.data)){ hit++; got(r.data); }
          URL.revokeObjectURL(img.src); next();
        };
        img.onerror=function(){ next(); };
        img.src=URL.createObjectURL(f);
      }
      next();
    };
  }
  function fab(){
    if(document.getElementById('adpSyncFab'))return;
    var b=document.createElement('button');
    b.id='adpSyncFab'; b.type='button'; b.textContent='⇄ 同步';
    b.style.cssText='position:fixed;right:16px;bottom:62px;z-index:8000;height:38px;padding:0 14px;border-radius:999px;border:1px solid #cddbfb;background:#fff;color:#1d3a8f;font-size:13px;font-weight:700;box-shadow:0 8px 22px rgba(24,52,110,.18);cursor:pointer';
    b.onclick=panel; document.body.appendChild(b);
  }
  window.adpSync={encodeAll:encodeAll,decodeFrames:decodeFrames,collect:collect,writeBack:writeBack,open:panel,drawQR:drawQR};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fab);else fab();
})();
