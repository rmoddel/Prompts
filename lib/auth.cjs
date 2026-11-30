const crypto=require('node:crypto');
function hmac(payload){return crypto.createHmac('sha256',process.env.SESSION_SECRET).update(payload).digest('base64url')}
function valid(req){
  if(!process.env.SESSION_SECRET)return false;
  const cookie=(req.headers.cookie||'').split(';').map(s=>s.trim()).find(s=>s.startsWith('prompt_access='));
  if(!cookie)return false;
  const value=cookie.slice('prompt_access='.length);
  const parts=value.split('.');
  if(parts.length!==2)return false;
  const [expires,signature]=parts;
  if(!/^\d+$/.test(expires)||Number(expires)<Date.now())return false;
  const expected=hmac(expires);
  const a=Buffer.from(signature),b=Buffer.from(expected);
  return a.length===b.length&&crypto.timingSafeEqual(a,b);
}
function issue(res){
  const expires=String(Date.now()+30*24*60*60*1000);
  const signature=hmac(expires);
  res.setHeader('Set-Cookie',`prompt_access=${expires}.${signature}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=2592000`);
}
function security(res){res.setHeader('Cache-Control','private, no-store');res.setHeader('X-Content-Type-Options','nosniff')}
module.exports={valid,issue,security};
