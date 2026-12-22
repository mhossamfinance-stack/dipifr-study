// Phone app: offline copy, updates and the install button.
window.STANDALONE=true;
{let ask=null;const on=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;dispatchEvent(new Event('app-install'))});addEventListener('appinstalled',()=>{ask=null;dispatchEvent(new Event('app-install'))});
window.APP={installed:on,ready:()=>!!ask,install:async()=>{const p=ask;ask=null;await p?.prompt();return(await p?.userChoice)?.outcome==='accepted'},ios:/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1};
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
navigator.storage?.persist?.().catch(()=>{})}
