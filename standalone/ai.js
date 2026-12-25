// Marking with the learner's own Claude API key, for people who open the site without a Claude account.
// The key is typed by the learner, stays in this browser and is sent only to api.anthropic.com. Never put a key in this repository.
{const K='dipifr-ai-key',MODEL='claude-sonnet-5-6',read=()=>{try{return localStorage.getItem(K)||''}catch{return''}};
const fail=(code,message='')=>Object.assign(new Error(message||code),{code});
async function call(messages,{signal,max=16000,key=read()}={}){let r;
try{r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',signal,headers:{'content-type':'application/json','x-api-key':key,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},body:JSON.stringify({model:MODEL,max_tokens:max,messages})})}
catch(e){throw e?.name==='AbortError'?fail('cancelled'):fail('offline')}
const d=await r.json().catch(()=>null);
if(!r.ok){const m=String(d?.error?.message||'');throw fail(/credit|billing/i.test(m)?'no_credit':r.status===401||r.status===403?'bad_key':r.status===429||r.status===529?'rate_limited':'failed',m)}
const text=(d?.content||[]).filter(b=>b.type==='text').map(b=>b.text).join('').trim();
if(d?.stop_reason==='refusal'||!text)throw fail('refused');return{text,truncated:d.stop_reason==='max_tokens'}}
const msgs=x=>typeof x==='string'?[{role:'user',content:x}]:x;
const ask=async(input,o={})=>{const r=await call(msgs(input),o);o.onText?.({text:r.text,delta:r.text});return r};
ask.json=async(input,o={})=>{const{text}=await call(msgs(input),o),a=text.indexOf('{'),b=text.lastIndexOf('}');try{return JSON.parse(text.slice(a,b+1))}catch{throw fail('invalid_json')}};
window.OWNAI={has:()=>!!read(),sampler:()=>read()?ask:null,tail:()=>read().slice(-4),
// A tiny request proves the key works before it is kept.
set:async key=>{key=key.trim();if(!/^sk-ant-/.test(key))throw fail('not_key');await call(msgs('Reply with OK.'),{key,max:1000});try{localStorage.setItem(K,key)}catch{throw fail('no_store')}},
clear:()=>{try{localStorage.removeItem(K)}catch{}}}}
