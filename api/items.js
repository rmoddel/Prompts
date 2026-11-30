const {valid,security}=require('../lib/auth.cjs');
const items=require('../lib/items.cjs');
module.exports=async function handler(req,res){
 security(res);
 if(req.method!=='GET'){res.setHeader('Allow','GET');return res.status(405).json({error:'Method not allowed'});}
 if(!valid(req))return res.status(401).json({error:'Access required'});
 return res.status(200).json({items});
};
