(() => {
 const open=document.getElementById('open'),install=document.getElementById('install'),status=document.getElementById('status');let prompt;
 try { const url=new URL(window.SIMKA_CONFIG?.deploymentUrl || '');if(url.origin!=='https://script.google.com'||!/^\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(url.pathname)||url.username||url.password)throw Error();open.href=url.href;open.removeAttribute('aria-disabled'); } catch { status.textContent='Link aplikasi belum diatur. Hubungi admin sekolah.'; }
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompt=e;install.hidden=false;});
 install.addEventListener('click',async()=>{if(!prompt)return;install.disabled=true;try{await prompt.prompt();await prompt.userChoice;}catch{status.textContent='Gunakan menu browser untuk memasang pintasan.';}finally{prompt=null;install.hidden=true;install.disabled=false;}});
 window.addEventListener('appinstalled',()=>{install.hidden=true;prompt=null;});
 if('serviceWorker' in navigator)window.addEventListener('load',()=>{navigator.serviceWorker.register('./sw.js').catch(()=>{status.textContent='Pintasan offline belum tersedia. Aplikasi tetap bisa dibuka saat online.';});});
})();