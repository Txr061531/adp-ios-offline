(function(){
  var CSS=''
  +'@media (max-width:860px){'
  +' .app{display:block}'
  +' .rail{position:fixed;left:0;top:0;bottom:0;width:80vw;max-width:300px;height:100vh;z-index:9500;'
  +'   transform:translateX(-105%);transition:transform .22s ease;box-shadow:0 0 40px rgba(6,14,32,.28);overflow-y:auto}'
  +' .rail.open{transform:none}'
  +' .rail-mask{position:fixed;inset:0;background:rgba(8,15,30,.45);z-index:9400;display:none}'
  +' .rail-mask.show{display:block}'
  +' .topbar{height:auto;min-height:52px;flex-wrap:wrap;gap:6px 8px;padding:calc(8px + env(safe-area-inset-top)) 12px 8px}'
  +' .topbar{padding-left:56px !important;align-items:flex-start}'
  +' .crumb{flex:1 1 100%;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
  +' .topbar-right{width:100%;display:flex;flex-wrap:nowrap;overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;padding-bottom:2px;gap:6px}'
  +' .topbar-right>*{flex:0 0 auto;white-space:nowrap}'
  +' .topbar-right .pill,.topbar-right .btn{font-size:11px;padding:4px 8px;line-height:1.5}'
  +' .stage{padding:14px 12px calc(96px + env(safe-area-inset-bottom)) !important;max-width:none !important}'
  +' .page-head h1{font-size:18px}'
  +' .page-head p{font-size:12.5px}'
  +' .grid-2,.grid-db,.grid-3,.grid-4,.grid-5{grid-template-columns:1fr !important;gap:12px}'
  +' .card{padding:14px 13px;border-radius:12px;margin-bottom:12px}'
  +' .card h2{font-size:13px}'
  +' .fields{grid-template-columns:1fr !important;gap:7px}'
  +' .fields label{text-align:left !important;justify-self:start}'
  +' input,select,textarea{font-size:13px !important}'
  +' .btn,.gate-btn{font-size:13px}'
  +' table{font-size:11.5px}'
  +' .tbl-wrap,.table-wrap{overflow-x:auto;-webkit-overflow-scrolling:touch}'
  +' .gate-card{box-sizing:border-box;width:100% !important;max-width:100% !important;padding:22px 16px}'
  +' .gate{padding:14px}'
  +' #adpMigFab{bottom:calc(14px + env(safe-area-inset-bottom));right:12px}'
  +' #adpSyncFab{bottom:calc(58px + env(safe-area-inset-bottom));right:12px}'
  +' #adpKeyFab{bottom:calc(102px + env(safe-area-inset-bottom));right:12px}'
  +' body{overflow-x:hidden}'
  +' pre{white-space:pre-wrap;word-break:break-word}'
  +' #btn-manual{display:none}'
  +'}';
  function css(){ if(document.getElementById('adp-mobile-css'))return;
    var st=document.createElement('style'); st.id='adp-mobile-css'; st.textContent=CSS; (document.head||document.documentElement).appendChild(st); }
  css();
  var FIX='#adpMigFab{right:14px !important;bottom:calc(16px + env(safe-area-inset-bottom)) !important}'
   +'#adpSyncFab{right:14px !important;bottom:calc(62px + env(safe-area-inset-bottom)) !important}'
   +'#adpKeyFab{right:14px !important;bottom:calc(108px + env(safe-area-inset-bottom)) !important}'
   +'#adpLicFab{right:14px !important;bottom:calc(154px + env(safe-area-inset-bottom)) !important}';
  function fixFab(){ if(document.getElementById('adp-fab-css'))return;
    var st=document.createElement('style'); st.id='adp-fab-css'; st.textContent=FIX; (document.head||document.documentElement).appendChild(st); }
  fixFab(); if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fixFab);
  function ready(){
    var rail=document.querySelector('.rail'); if(!rail||document.getElementById('adpMenuBtn'))return;
    var mask=document.createElement('div'); mask.className='rail-mask'; document.body.appendChild(mask);
    var btn=document.createElement('button'); btn.id='adpMenuBtn'; btn.type='button'; btn.setAttribute('aria-label','菜单'); btn.textContent='☰';
    btn.style.cssText='position:fixed;left:10px;top:calc(10px + env(safe-area-inset-top));z-index:9600;width:38px;height:38px;border-radius:12px;border:1px solid #cddbfb;background:#fff;color:#1d3a8f;font-size:18px;font-weight:700;box-shadow:0 6px 18px rgba(24,52,110,.16);align-items:center;justify-content:center;padding:0;display:none';
    document.body.appendChild(btn);
    function narrow(){return window.innerWidth<=860;}
    function open(){rail.classList.add('open');mask.classList.add('show');}
    function close(){rail.classList.remove('open');mask.classList.remove('show');}
    function sync(){btn.style.display=narrow()?'flex':'none';if(!narrow())close();}
    btn.onclick=function(){rail.classList.contains('open')?close():open();};
    mask.onclick=close;
    rail.addEventListener('click',function(e){if(e.target.closest('.nav-item')&&narrow())setTimeout(close,160);});
    window.addEventListener('resize',sync); window.addEventListener('orientationchange',sync); sync();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready);else setTimeout(ready,0);
})();

/* 授权串卡片标题防叠字 */
if(!document.getElementById('adp-tok-css')){
  var st=document.createElement('style'); st.id='adp-tok-css';
  st.textContent='#adp-token-card h2{flex-wrap:wrap;row-gap:4px;line-height:1.5}'
   +'#adp-token-card h2 .sub{white-space:normal;flex:1 1 100%;display:block}';
  document.head.appendChild(st);
}
