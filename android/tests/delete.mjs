import {PGlite} from '@electric-sql/pglite'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const sql=readFileSync(new URL('../supabase/migrations/20261225000432_cubelab_profiles_progress_attempts_days.sql',import.meta.url),'utf8')
const db=new PGlite()
const run=s=>db.exec(s)
const count=async table=>(await db.query('select count(*)::int as n from cubelab_'+table)).rows[0].n
const denied=async(s,code='42501')=>assert.rejects(run(s),e=>e.code===code)
const a='10000000-0000-4000-8000-000000000001',b='20000000-0000-4000-8000-000000000002'
const login=id=>run("reset role; set role authenticated; set request.jwt.claim.sub='"+id+"'")
const tables=['profiles','progress','attempts','days']
const attempt="insert into cubelab_attempts(attempt_id,mode,played_at,duration_ms) values ('30000000-0000-4000-8000-000000000003','cross',now(),4800)"
try{
 await run(`create role anon;create role authenticated;create schema auth;
 create table auth.users(id uuid primary key);
 insert into auth.users values ('${a}'),('${b}');
 create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
 grant usage on schema auth to authenticated,anon;`)
 await run(sql)
 const sid='40000000-0000-4000-8000-000000000001'
 await run(`create table auth.sessions(id uuid primary key,user_id uuid references auth.users on delete cascade, created_at timestamptz,not_after timestamptz);
 create function auth.jwt() returns jsonb language sql stable as $$select current_setting('request.jwt.claims',true)::jsonb$$;
 insert into auth.sessions values ('${sid}','${a}',now()-interval '12 minutes',null);
 set request.jwt.claims='{"role":"authenticated","session_id":"${sid}"}';`)
 await run(readFileSync(new URL('../supabase/migrations/20261225135228_cubelab_delete_self.sql',import.meta.url),'utf8'))
 const call=(u,c='EXCLUIR')=>"select public.cubelab_delete_self('"+c+"','"+u+"')"
 await run("set role anon")
 await denied(call(a))
 for(const id of [a,b]){
  await login(id)
  await run("insert into cubelab_profiles(display_name) values('Teste');insert into cubelab_days(day_number) values(1);insert into cubelab_progress(module,case_id,level) values('f2l','2',2);"+attempt)
  await denied(call(id))
 }
 await run("reset role;update auth.sessions set created_at=now()")
 await login(b);await denied(call(b))
 await login(a);await denied(call(b));await denied(call(a,'NAO'))
 await run(call(a));await denied(call(a))
 await run('reset role')
 for(const t of tables){
  assert.equal(await count(t),1)
  assert.equal((await db.query('select user_id from cubelab_'+t)).rows[0].user_id,b)
 }
 assert.equal((await db.query('select count(*)::int n from auth.sessions')).rows[0].n,0)
 console.log('OK exclusão restrita à própria conta, sessão ativa recente, confirmação, cascata e isolamento')
}finally{await db.close()}
