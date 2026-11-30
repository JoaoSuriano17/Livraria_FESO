import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
// Executa o mesmo módulo do Vite com ambiente de desenvolvimento simulado.
const source=(await readFile(new URL('../src/api.js',import.meta.url),'utf8')).replace('import.meta.env.VITE_API_URL','undefined');
const {api,API,normalizeResponse}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
test('proxy e normalização de chaves PostgreSQL, preservando números decimais',()=>{assert.equal(API,'/api');assert.deepEqual(normalizeResponse({itens:[{idlivro:3,preco:'42.90',idusuario:2}]}),{itens:[{idLivro:3,preco:'42.90',idUsuario:2}]});});
test('JSON e sessão',async()=>{globalThis.fetch=async(url,opts)=>{assert.equal(url,'/api/carrinho/3');assert.equal(opts.credentials,'include');assert.equal(opts.headers['Content-Type'],'application/json');return new Response('{"item":{"idlivro":3}}',{status:201});};assert.deepEqual(await api('/carrinho/3',{method:'POST',body:'{"quantidade":1}'}),{item:{idLivro:3}});});
test('upload multipart sem header manual',async()=>{globalThis.fetch=async(url,opts)=>{assert.equal(opts.headers['Content-Type'],undefined);assert.ok(opts.body instanceof FormData);return new Response('{"arquivo":{"id":1}}');};assert.equal((await api('/arquivo',{method:'POST',body:new FormData()})).arquivo.id,1);});
test('erros HTTP, HTML e rede não viram catálogo vazio',async()=>{globalThis.fetch=async()=>new Response('{"msg":"Não encontrado"}',{status:404});await assert.rejects(api('/livros/999'),/Não encontrado/);globalThis.fetch=async()=>new Response('<html>erro</html>');await assert.rejects(api('/livros'),/Resposta não JSON/);globalThis.fetch=async()=>{throw new TypeError('Failed to fetch')};await assert.rejects(api('/livros'),/conectar à API/);});
