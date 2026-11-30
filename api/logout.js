const {security}=require('../lib/auth.cjs');
module.exports=async function handler(req,res){
 security(res);
 if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
 res.setHeader('Set-Cookie','prompt_access=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0');
 return res.status(200).json({ok:true});
};
