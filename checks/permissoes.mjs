import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {PGlite} from '@electric-sql/pglite'

test('Fila fictícia, autoria e isolamento por perfil', async () => {
 const db=new PGlite()
 try {
 const id=n=>'00000000-0000-4000-8000-00000000000'+n
 await db.exec(`create role authenticated; create role anon; create schema auth;
 create table auth.users(id uuid primary key);
 create function auth.uid() returns uuid language sql stable as $$ select current_setting('app.uid')::uuid $$;
 grant usage on schema auth to authenticated;
 insert into auth.users values ('${id(1)}'), ('${id(2)}'), ('${id(3)}'), ('${id(4)}');`)
 await db.exec(await readFile('supabase/migrations/202612210001_base.sql','utf8'))
 await db.exec(`insert into perfis values ('${id(1)}','direcao',true), ('${id(2)}','recepcao',true), ('${id(3)}','profissional',true), ('${id(4)}','recepcao',false);`)
 const login=n=>db.exec(`set role authenticated; set app.uid='${id(n)}';`)
 const count=async table=>(await db.query('select * from '+table)).rows.length
 const aprovar="insert into informacoes(assunto,texto,validade) values ('Teste','Simulação',current_date+1)"
 await login(1)
 await db.exec(aprovar)
 await login(2)
 await assert.rejects(db.exec(aprovar),/row-level security/)
 await assert.rejects(db.exec("update perfis set papel='direcao'"),/permission denied/)
 await db.exec("insert into pendencias(codigo,pedido,proxima,prazo) select 'FICT-'||n,'Simulação','Responder',now() from generate_series(10,19) n")
 assert.equal(await count('pendencias'),10)
 assert.ok((await db.query('select responsavel from pendencias')).rows.every(r=>r.responsavel===id(2)))
 await db.exec("insert into mensagens(pendencia,texto) select id,'Resposta' from pendencias limit 1")
 await db.exec('update pendencias set encerrado=true')
 await assert.rejects(db.exec("insert into mensagens(pendencia,texto) select id,'Outra' from pendencias limit 1"),/row-level security/)
 await login(3)
 assert.equal(await count('pendencias'),0)
 assert.equal(await count('mensagens'),0)
 assert.equal(await count('informacoes'),1)
 await login(4)
 assert.equal(await count('informacoes'),0)
 assert.equal(await count('pendencias'),0)
 await db.exec('reset role; set role anon')
 await assert.rejects(db.query('select * from pendencias'),/permission denied/)
 } finally {await db.close()}
})
