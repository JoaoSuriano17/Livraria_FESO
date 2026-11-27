const db=require('../db');
function autenticado(req,res,next){if(!req.session?.principal)return res.status(401).json({msg:'Faça login para acessar este recurso.'});next()}
function tipo(...tipos){return (req,res,next)=>{if(!req.session?.principal)return res.status(401).json({msg:'Faça login para acessar este recurso.'});if(!tipos.includes(req.session.principal.tipo))return res.status(403).json({msg:'Permissão insuficiente.'});next()}}
async function usuarioAtivo(req,res,next){try{if(!req.session?.principal)return res.status(401).json({msg:'Faça login.'});const r=await db.query('SELECT ativo FROM usuario WHERE id=$1',[req.session.principal.id]);if(!r.rowCount||!r.rows[0].ativo)return res.status(401).json({msg:'Conta inativa.'});next()}catch(e){next(e)}}
module.exports={autenticado,tipo,usuarioAtivo};
