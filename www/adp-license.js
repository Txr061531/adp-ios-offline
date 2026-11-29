(function(){
/* ADP 授权码签发器（页面版）：管理员签发 ADP1 授权码，学生端输入即激活
   作者：藤星冉. */
  var PUB_B64 = "MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAm3CbTZa9LisBNKf1cNw89lQdzN8IcqFzwnA3XrlhLNCp+S3wB690x0jcMWoVatPp81iC4EWveY9TEzdtrGeOZ0aebDS4YwKIZyhftSxSs9scGFYCQjGj9gd+EwffKyqu6RhKNDGs+jFb9Rqp7q6eFRcR9KCo1dlPRoFqi4BEQdQt68PBClbsIwSLvfPAekQMjrYAL/Kj/oI0ZUTdIVvMRZ3cIRkcCkXbpSgq/6rcjC8b2kIqUpDKHO6YXxdbyT8b3E9y1QtzMhrGGhH3ZEm8kpDwT4OYBW2DhQvr/ep7fi+LT5EfsOr4BBQGMUO+re/yefEKz75Q6WcXqNHo6c9kUwIDAQAB";
  var PRIV_PEM = "-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQCbcJtNlr0uKwE0\np/Vw3Dz2VB3M3whyoXPCcDdeuWEs0Kn5LfAHr3THSNwxahVq0+nzWILgRa95j1MT\nN22sZ45nRp5sNLhjAohnKF+1LFKz2xwYVgJCMaP2B34TB98rKq7pGEo0Maz6MVv1\nGqnurp4VFxH0oKjV2U9GgWqLgERB1C3rw8EKVuwjBIu988B6RAyOtgAv8qP+gjRl\nRN0hW8xFndwhGRwKRdulKCr/qtyMLxvaQipSkMoc7phfF1vJPxvcT3LVC3MyGsYa\nEfdkSbySkPBPg5gFbYOFC+v96nt+L4tPkR+w6vgEFAYxQ76t7/J58QrPvlDpZxeo\n0ejpz2RTAgMBAAECggEAEJEi7FUZmrcYrM0N+tZuZO64MmK/GsCcfufI7v6hHc6r\nnxRHVfpcXvUkCtw8piMp9zbC1DZ5KmKdPxoURWDQK6+6KNxBnsPhV+VUthGgSu0a\nhHl+SiHSUOGhjVO0dHxbIhrlpcR5pDzoiSorXHYeAS9xSXpqJEjCC0i122JzY/SX\nsPTy9+FPTupskTqHBasNmfcC1R4OGdHrC1mLMahmaXtlooc0hCWupR5yDwYZ3xtr\nIDnqIP7SGJaDbvKB9vS0tzsHm/lqEjkur7sHDwiOIkpuJ9XMmTfraS4fYmdX6opK\nbjkwv+CmbLyihnorBVgUsPC90uenGr+3z+72Fu2jaQKBgQC2BjL5caNE+rpqSxE4\nJeo8KD8a/Jfj89gWDzf3tq9zG1nrbAwEpsgagjAid/P2Qk+Rs3BTC4hrR0noVMjA\nbkUPt/rTqs5hnEUlOiCnvpG/RaYYysv8apflKfrNU9QGB6T6369YiIPn11bnsJxw\n0uP4hfrfaMEKXTzlQI4SxjqNvwKBgQDanJJugbZI7Av9w7HQx4CUcLQ313DEz4wk\n0DhFENKI9gJxRy4vRYEY4kdDl7mBa5SeW9nH7KfeJDwypNNR0Y0sI8DkQAH8vqc7\nnTapG4//irBCRSGVaQt4kOLYylAiWF7qSK4tAW3VFLG2Ho2FXJBkM1BDh+uSw8Ty\n+p3ZEzV2bQKBgAbgfRSHgo+cmWZip6fjZtIXAytV17c5AzTyJj8pm79RjTgjwOB8\nHJtDx+XFemYXY0Ix8VBx4xmKe/RXH66Fe/54CPXuQhXV/ZbGd21e+cqsKvZM0yAa\nNtrllyAixqPjrgv8X3eM0M71h8cBGSf6D7rX9P5zyrdFhoNyyOtUqempAoGBAISE\nauNf786uf+pZKT3k4ZWZ6DT9fNdg9JQQQDvloanybrKaMm3nVQVvjUF1BLdmLlX8\nWbyuQWgQUQlmDs9HFquOFMyH3GyIabliaJMEKTr/qC7T1zLJ1XFFaq19nivjo82j\nNyoC9sA25i7+wEz6OnDzBhGZn/x8fbPIpczDryHVAoGBAKH9bAV/d8Wm6uauWFwp\nfJUlUSB24mhRIqs557qPF0Qknq5p+DkjWIgchGYFkX8AKVwXlOyUGSLfPZbwAdST\nx0wOoBLbOAi5QbFIuQjtumR1BeRlPsXtzF91HXW+J689crNtNL45VdwjEPQs7Et7\nVsMAwjQOFVp2PfCJF7xq24Nr\n-----END PRIVATE KEY-----\n";

  function b64url(bytes){var bin='';for(var i=0;i<bytes.length;i++)bin+=String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');}
  function b64urlDecode(s){s=s.replace(/-/g,'+').replace(/_/g,'/');var pad=s.length%4;if(pad)s+='===='.slice(0,4-pad);
    var bin=atob(s),out=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)out[i]=bin.charCodeAt(i);return out;}
  function pemToDer(pem){var b=pem.replace(/-----BEGIN [^-]+-----/,'').replace(/-----END [^-]+-----/,'').replace(/\s+/g,'');
    var bin=atob(b),out=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)out[i]=bin.charCodeAt(i);return out.buffer;}
  var _sk=null,_vk=null;
  function signKey(){ if(_sk) return _sk;
    _sk=crypto.subtle.importKey('pkcs8',pemToDer(PRIV_PEM),{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['sign']);return _sk;}
  function verifyKey(){ if(_vk) return _vk;
    _vk=crypto.subtle.importKey('spki',pemToDer(PUB_B64),{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify']);return _vk;}
  function u8(b){var bin='';for(var i=0;i<b.length;i++)bin+=String.fromCharCode(b[i]);return bin;}
  function nonce(){var s='',t='abcdefghijklmnopqrstuvwxyz0123456789',b=new Uint8Array(8);
    crypto.getRandomValues(b);for(var i=0;i<b.length;i++)s+=t[b[i]%t.length];return s;}

  function signOne(sid,role,exp){
    var payload='ADP1|'+sid+'|'+role+'|'+exp+'|'+nonce();
    return signKey().then(function(k){
      return crypto.subtle.sign({name:'RSASSA-PKCS1-v1_5'},k,new TextEncoder().encode(payload));
    }).then(function(sig){return payload+'.'+b64url(new Uint8Array(sig));});
  }
  function verifyCode(code){
    var out={ok:false,msg:''};
    if(!code||typeof code!=='string'){out.msg='授权码为空';return Promise.resolve(out);}
    code=code.trim().replace(/\s+/g,'');
    var i=code.lastIndexOf('.');
    if(i<0||!code.slice(0,i).startsWith('ADP1|')){out.msg='格式不对，应以 ADP1| 开头';return Promise.resolve(out);}
    var payload=code.slice(0,i), sig=code.slice(i+1);
    var parts=payload.split('|');
    if(parts.length<4){out.msg='内容不完整';return Promise.resolve(out);}
    var sid=parts[1],role=parts[2],exp=Number(parts[3]||0);
    out.sid=sid;out.role=role;out.exp=exp;
    return verifyKey().then(function(k){
      return crypto.subtle.verify({name:'RSASSA-PKCS1-v1_5'},k,b64urlDecode(sig),new TextEncoder().encode(payload));
    }).then(function(v){
      if(!v){out.msg='签名校验失败，不是本平台签发的码';return out;}
      if(exp&&Date.now()>exp){out.msg='授权已过期（'+new Date(exp).toLocaleString()+')';return out;}
      out.ok=true;out.msg=exp?('有效，有效期至 '+new Date(exp).toLocaleDateString()):'有效，永久授权';
      return out;
    }).catch(function(e){out.msg='校验出错：'+e.message;return out;});
  }

  function isAdminNow(){
    try{ if(typeof window.isAdmin==='function'&&window.isAdmin())return true;
      if(window.State&&String(window.State.role||'')==='管理员')return true; }catch(e){}
    return false;
  }
  function el(t,css,text){var e=document.createElement(t);if(css)e.style.cssText=css;if(text!=null)e.textContent=text;return e;}
  function card(title,tip){
    var c=el('div','background:#fff;border:1px solid #e3e8f0;border-radius:14px;padding:18px 20px;margin-bottom:14px;box-shadow:0 2px 10px rgba(16,32,64,.05)');
    c.innerHTML='<h2 style="font-size:14px;margin:0 0 12px;display:flex;align-items:center;gap:8px;color:#14213d"><i style="display:inline-block;width:4px;height:14px;border-radius:2px;background:#3b6ef6"></i>'+title+'</h2>'
      +(tip?'<p style="font-size:12.5px;color:#77839c;line-height:1.7;margin:0 0 12px">'+tip+'</p>':'');
    return c;
  }
  var INP='height:36px;border-radius:9px;border:1px solid #dfe4ee;padding:0 10px;font-size:13px;font-family:inherit';
  var BTN='height:36px;padding:0 16px;border-radius:9px;border:1px solid #2563eb;background:#2563eb;color:#fff;font-size:13px;font-weight:700;cursor:pointer;font-family:inherit';

  function buildPanel(){
    if(document.getElementById('adpLicPanel')) return document.getElementById('adpLicPanel');
    var mask=el('div','position:fixed;inset:0;background:rgba(8,15,30,.5);z-index:9300;display:flex;align-items:center;justify-content:center;padding:12px');
    mask.id='adpLicPanel';
    mask.addEventListener('click',function(e){ if(e.target===mask) mask.remove(); });
    var c=el('div','width:760px;max-width:98vw;max-height:92vh;display:flex;flex-direction:column;overflow:hidden;background:#f3f5f9;border-radius:16px;box-shadow:0 20px 60px rgba(16,32,64,.3)');
    c.style.padding='0';
    c.innerHTML='<div style="flex:0 0 auto;padding:16px 18px 10px;display:flex;align-items:center;justify-content:space-between;gap:10px">'
      +'<div><div style="font-size:17px;font-weight:700;color:#14213d">授权码签发器</div>'
      +'<div style="font-size:12.5px;color:#77839c;margin-top:4px;line-height:1.7">签发 ADP1 格式授权码；学生粘进「更多工具 → 授权码激活」即生效，改一个字验签就失败。</div></div>'
      +'<button id="adpLicClose" style="height:32px;padding:0 12px;border-radius:9px;border:1px solid #dfe4ee;background:#fff;color:#39466a;font-size:13px;cursor:pointer;flex:0 0 auto">关闭</button></div>'
      +'<div id="licBody" style="overflow:auto;-webkit-overflow-scrolling:touch;padding:2px 2px 4px"></div>';
    mask.appendChild(c); document.body.appendChild(mask);
    c.querySelector('#adpLicClose').onclick=function(){ mask.remove(); };
    var body=c.querySelector('#licBody'); body.style.padding='0 18px 18px';

    /* 单个签发 */
    var c1=card('单个签发','留空学号表示「全员通用码」；有效期最长 365 天，也可签永久码。');
    c1.innerHTML+='<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center">'
      +'<label style="font-size:12.5px;color:#39466a">学号 <input id="lic-sid" placeholder="如 GZ25207113，留空=全员" style="'+INP+';width:200px"></label>'
      +'<label style="font-size:12.5px;color:#39466a">角色 <select id="lic-role" style="'+INP+'"><option value="student">学生</option><option value="admin" selected>管理员（解锁 Key 下发）</option><option value="*">不限</option></select></label>'
      +'<label style="font-size:12.5px;color:#39466a">有效期 <select id="lic-days" style="'+INP+'"><option>7</option><option selected>30</option><option>90</option><option>180</option><option>365</option><option value="0">永久</option></select> 天</label>'
      +'<button id="lic-gen" style="'+BTN+'">生成授权码</button></div>'
      +'<div id="lic-out" style="display:none;margin-top:14px;display:none">'
      +'<textarea id="lic-code" readonly style="width:100%;height:86px;border-radius:10px;border:1px solid #dfe4ee;padding:8px 10px;font-size:12px;font-family:ui-monospace,Menlo,Consolas,monospace;color:#14213d;background:#f7f9fd"></textarea>'
      +'<div style="display:flex;gap:10px;align-items:center;margin-top:10px;flex-wrap:wrap">'
      +'<button id="lic-copy" style="'+BTN+'">复制授权码</button>'
      +'<span id="lic-msg" style="font-size:12.5px;color:#77839c"></span></div>'
      +'<canvas id="lic-qr" style="margin-top:12px;border:1px solid #e3e8f0;border-radius:10px"></canvas></div>';
    body.appendChild(c1);

    /* 批量 */
    var c2=card('批量签发','一行一个学号；点「载入全班」自动填 ROSTER 里所有学号。');
    c2.innerHTML+='<textarea id="lic-list" placeholder="GZ25207113&#10;GZ25207114&#10;..." style="width:100%;height:120px;border-radius:10px;border:1px solid #dfe4ee;padding:8px 10px;font-size:12.5px;font-family:ui-monospace,Menlo,Consolas,monospace"></textarea>'
      +'<div style="display:flex;gap:10px;align-items:center;margin-top:10px;flex-wrap:wrap">'
      +'<label style="font-size:12.5px;color:#39466a">有效期 <select id="lic-days2" style="'+INP+'"><option>7</option><option selected>30</option><option>90</option><option>180</option><option>365</option><option value="0">永久</option></select> 天</label>'
      +'<button id="lic-roster" style="'+BTN+';background:#fff;color:#1d3a8f;border-color:#cddbfb">载入全班</button>'
      +'<button id="lic-genall" style="'+BTN+'">批量生成</button>'
      +'<button id="lic-copyall" style="'+BTN+';background:#fff;color:#1d3a8f;border-color:#cddbfb">复制全部</button>'
      +'<span id="lic-msg2" style="font-size:12.5px;color:#77839c"></span></div>'
      +'<pre id="lic-all" style="display:none;margin-top:12px;max-height:300px;overflow:auto;background:#f7f9fd;border:1px solid #e3e8f0;border-radius:10px;padding:10px;font-size:11.5px;line-height:1.7;color:#14213d"></pre>';
    body.appendChild(c2);

    /* 校验 */
    var c3=card('校验授权码','粘一条码进去，检查签名、学号和到期时间是否正确。');
    c3.innerHTML+='<textarea id="lic-check" placeholder="粘贴要校验的授权码" style="width:100%;height:70px;border-radius:10px;border:1px solid #dfe4ee;padding:8px 10px;font-size:12px;font-family:ui-monospace,Menlo,Consolas,monospace"></textarea>'
      +'<div style="margin-top:10px"><button id="lic-verify" style="'+BTN+'">校验</button> <span id="lic-vmsg" style="font-size:12.5px;color:#77839c"></span></div>';
    body.appendChild(c3);

    /* 历史 */
    var c4=card('签发记录','只存在这台机器的浏览器里，用于对账；清空不影响已发出的码。');
    c4.innerHTML+='<div id="lic-log" style="font-size:12.5px;color:#39466a;line-height:1.9"></div>'
      +'<div style="margin-top:10px"><button id="lic-clear" style="'+BTN+';background:#fff;color:#b3261e;border-color:#f2c9c4">清空记录</button></div>';
    body.appendChild(c4);

    function $(id){return document.getElementById(id);}
    function log(obj){try{var a=JSON.parse(localStorage.getItem('adp_lic_log')||'[]');a.unshift(obj);a=a.slice(0,60);
      localStorage.setItem('adp_lic_log',JSON.stringify(a));}catch(e){}}
    function renderLog(){
      var a=[];try{a=JSON.parse(localStorage.getItem('adp_lic_log')||'[]');}catch(e){}
      var box=$('lic-log');
      if(!a.length){box.innerHTML='<span style="color:#9aa4b8">暂无记录</span>';return;}
      box.innerHTML=a.map(function(r){return '<div style="padding:6px 0;border-bottom:1px dashed #eef1f7">'
        +'<b>'+r.sid+'</b> · '+({admin:'管理员',student:'学生',teacher:'教师'}[r.role]||r.role||'')+' · 到期 '+(r.exp?new Date(r.exp).toLocaleDateString():'永久')
        +' <span style="color:#9aa4b8">· '+new Date(r.at).toLocaleString()+'</span></div>';}).join('');
    }
    function copyText(s,msgEl){
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(s).then(function(){if(msgEl)msgEl.textContent='已复制';});}
      else{var ta=document.createElement('textarea');ta.value=s;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();if(msgEl)msgEl.textContent='已复制';}
    }

    $('lic-gen').onclick=function(){
      var sid=($('lic-sid').value||'').trim().toUpperCase(), role=$('lic-role').value;
      var days=Number($('lic-days').value||0);
      var exp=days?Date.now()+days*86400000:0;
      var msg=$('lic-msg'); msg.textContent='签发中…';
      signOne(sid||'*',role,String(exp)).then(function(code){
        $('lic-out').style.display='block';
        $('lic-code').value=code;
        msg.textContent='已生成，学号 '+(sid||'全员')+'，'+(exp?'有效期至 '+new Date(exp).toLocaleDateString():'永久有效');
        log({sid:sid||'*',role:role,exp:exp,at:Date.now()}); renderLog();
        var cv=$('lic-qr');
        try{ if(window.adpSync&&window.adpSync.drawQR) window.adpSync.drawQR(cv,code,220); cv.style.display='block'; }
        catch(e){ cv.style.display='none'; }
      }).catch(function(e){msg.textContent='签发失败：'+e.message;});
    };
    $('lic-copy').onclick=function(){copyText($('lic-code').value,$('lic-msg'));};

    $('lic-roster').onclick=function(){
      var list=[]; try{ if(window.ROSTER) window.ROSTER.forEach(function(r){list.push(r[0]);}); }catch(e){}
      if(!list.length){ $('lic-msg2').textContent='没有读到名单'; return; }
      $('lic-list').value=list.join('\n'); $('lic-msg2').textContent='已载入 '+list.length+' 个学号';
    };
    $('lic-genall').onclick=function(){
      var sids=($('lic-list').value||'').split(/[\s,;，；]+/).filter(Boolean).map(function(s){return s.trim().toUpperCase();});
      if(!sids.length){ $('lic-msg2').textContent='先填学号列表'; return; }
      var days=Number($('lic-days2').value||0), exp=days?Date.now()+days*86400000:0;
      $('lic-msg2').textContent='生成中…'; $('lic-all').style.display='block'; $('lic-all').textContent='';
      var out=[], bad=0;
      var idx=0;
      (function next(){
        if(idx>=sids.length){ $('lic-msg2').textContent='完成：'+out.length+' 条'+(bad?('，失败 '+bad):'');
          $('lic-all').textContent=out.join('\n'); window.__licAllOut=out.join('\n'); return; }
        var sid=sids[idx++];
        signOne(sid,'student',String(exp)).then(function(code){
          out.push(sid+'  '+code); log({sid:sid,role:'student',exp:exp,at:Date.now()}); next();
        }).catch(function(){ bad++; next(); });
      })();
    };
    $('lic-copyall').onclick=function(){ if(window.__licAllOut) copyText(window.__licAllOut,$('lic-msg2')); };

    $('lic-verify').onclick=function(){
      var msg=$('lic-vmsg'); msg.textContent='校验中…';
      verifyCode($('lic-check').value).then(function(r){
        msg.style.color=r.ok?'#1a7f37':'#b3261e';
        msg.textContent=(r.ok?'✅ ':'❌ ')+r.msg+(r.ok?(' · 学号 '+(r.sid==='*'?'全员':r.sid)+' · 角色 '+r.role):'');
      });
    };
    $('lic-clear').onclick=function(){ localStorage.removeItem('adp_lic_log'); renderLog(); };
    renderLog();
    applyMobile();
    return mask;
  }

  function applyMobile(){
    var sec=document.getElementById('adpLicPanel'); if(!sec) return;
    if(window.innerWidth<=860){
      sec.querySelectorAll('input,select').forEach(function(i){i.style.width='100%';});
      var c=sec.firstChild; if(c){ c.style.padding='14px'; c.style.width='96vw'; }
    }
  }

  /* 学生端：更多工具页加「授权码激活」卡片 */
  function buildStudentCard(){
    if(isAdminNow()) return;
    var page=document.getElementById('page-more'); if(!page||document.getElementById('licActCard')) return;
    var c=card('授权码激活','粘贴管理员发给你的授权码，激活后本机记录你的学号与有效期。');
    c.id='licActCard';
    c.innerHTML+='<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">'
      +'<input id="licActIn" placeholder="ADP1|..." style="'+INP+';flex:1 1 320px;min-width:0">'
      +'<button id="licActBtn" style="'+BTN+'">激活</button></div>'
      +'<div id="licActMsg" style="margin-top:10px;font-size:12.5px;color:#77839c"></div>';
    var host=page.querySelector('.page-body')||page;
    host.insertBefore(c,host.firstChild);
    function showCur(){
      var cur=null;try{cur=JSON.parse(localStorage.getItem('adp_license_v1')||'null');}catch(e){}
      if(cur) document.getElementById('licActMsg').textContent='已激活：学号 '+cur.sid+' · '+(cur.exp?('有效期至 '+new Date(cur.exp).toLocaleDateString()):'永久');
    }
    document.getElementById('licActBtn').onclick=function(){
      var msg=document.getElementById('licActMsg');
      verifyCode(document.getElementById('licActIn').value).then(function(r){
        msg.style.color=r.ok?'#1a7f37':'#b3261e';
        if(!r.ok){msg.textContent='❌ '+r.msg;return;}
        var mine=(window.State&&(State.acc||State.user||State.sid))||'';
        if(r.sid!=='*'&&mine&&String(mine).toUpperCase()!==r.sid){msg.textContent='❌ 这条码是发给 '+r.sid+' 的，和当前账号 '+mine+' 不符';return;}
        localStorage.setItem('adp_license_v1',JSON.stringify({code:document.getElementById('licActIn').value.trim(),sid:r.sid,role:r.role,exp:r.exp,at:Date.now()}));
        msg.textContent='✅ 激活成功 · '+(r.exp?('有效期至 '+new Date(r.exp).toLocaleDateString()):'永久');
      });
    };
    showCur();
  }

  var added=false;
  function addFab(){
    if(!isAdminNow()) return;
    if(document.getElementById('adpLicFab')) return;
    var f=document.createElement('button');
    f.id='adpLicFab'; f.type='button'; f.textContent='🎫 授权码';
    f.style.cssText='position:fixed;right:14px;bottom:154px;z-index:8000;height:38px;padding:0 14px;border-radius:999px;border:1px solid #cddbfb;background:#fff;color:#1d3a8f;font-size:13px;font-weight:700;box-shadow:0 8px 22px rgba(24,52,110,.18);cursor:pointer;font-family:inherit';
    f.onclick=openLic;
    document.body.appendChild(f);
  }

  function addNav(){
    if(isAdminNow()&&!document.querySelector('.nav-item[data-page="lic"]')){
      var nav=document.getElementById('nav'); if(!nav) return;
      var sys=null; nav.querySelectorAll('.nav-sec').forEach(function(s){if(s.textContent.trim()==='系统')sys=s;});
      var a=el('a',''); a.className='nav-item'; a.setAttribute('data-page','lic');
      a.innerHTML='<span class="n"></span><span class="t">授权码签发</span><span class="dot"></span>';
      var ref=document.querySelector('.nav-item[data-page="dash"]');
      if(ref&&ref.parentNode) ref.parentNode.insertBefore(a,ref); else nav.appendChild(a);
      a.addEventListener('click',function(e){e.preventDefault();openLic();});
      if(window.PAGE_TITLE) PAGE_TITLE.lic='授权码签发';
      if(typeof renumberNav==='function') setTimeout(renumberNav,0);
    }
  }
  function openLic(){
    if(!isAdminNow()){ if(window.toast) toast('授权码签发器仅管理员可用'); return; }
    if(document.getElementById('adpLicPanel')) return;
    buildPanel();
  }

  var _patched=false;
  function hook(){
    try{
      if(!_patched&&typeof window.unlockUI==='function'){
        var o=window.unlockUI;
        window.unlockUI=function(){ var r=o.apply(this,arguments); setTimeout(boot,80); return r; };
        window.unlockUI.__adpLicPatched=true; _patched=true;
      }
    }catch(e){}
  }
  function boot(){ buildStudentCard(); applyMobile(); hook(); addFab(); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',function(){setTimeout(boot,500);});
  else setTimeout(boot,500);
  setInterval(function(){ hook(); addFab(); },1500);
  window.addEventListener('resize',function(){applyMobile();});

  window.adpLicense={signOne:signOne,verify:verifyCode,open:openLic};
  window.adpOpenLic=openLic;
  function signRaw(txt){
    return signKey().then(function(k){
      return crypto.subtle.sign({name:'RSASSA-PKCS1-v1_5'},k,new TextEncoder().encode(String(txt)));
    }).then(function(sig){return b64url(new Uint8Array(sig));});
  }
  window.adpSignPayload=signRaw;
})();