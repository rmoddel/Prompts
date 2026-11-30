const crypto=require('node:crypto');
const {issue,security}=require('../lib/auth.cjs');
module.exports=async function handler(req,res){
 security(res);
 if(req.method!=='POST'){res.setHeader('Allow','POST');return res.status(405).json({error:'Method not allowed'});}
 if(!process.env.ACCESS_CODE||!process.env.SESSION_SECRET)return res.status(503).json({error:'Access not configured'});
 const input=typeof req.body?.code==='string'?req.body.code.trim():'';
 if(input.length>128)return res.status(400).json({error:'Invalid code'});
 const hash=v=>crypto.createHash('sha256').update(v).digest();
 const ok=crypto.timingSafeEqual(hash(input),hash(process.env.ACCESS_CODE.trim()));
 if(!ok)return res.status(401).json({error:'Incorrect access code'});
 issue(res);
 return res.status(200).json({ok:true});
};
