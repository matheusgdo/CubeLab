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
 const audit=await db.query(readFileSync(new URL('../conferir.sql',import.meta.url),'utf8'))
 assert.equal(audit.rows.length,4)
 for(const row of audit.rows)assert(Object.values(row).slice(1).every(v=>v===true))
 console.log('OK · quatro tabelas e políticas')
 await run('set role anon')
 for(const t of tables)await denied('select * from cubelab_'+t)
 await denied("insert into cubelab_profiles(display_name) values('Visitante')")
 console.log('OK · acesso sem login bloqueado')
 await login(a)
 await run("insert into cubelab_profiles(display_name) values ('A');insert into cubelab_days(day_number) values(20000)")
 await run(attempt);await denied(attempt,'23505')
 const ids={f2l:Array.from({length:41},(_,i)=>i+1),oll:[...Array.from({length:57},(_,i)=>i+1),'dot','elbow','line'],pll:'pllT pllY pllH pllZ pllUa pllUb oneAa oneAb oneE oneT oneJa oneJb oneRa oneRb oneF oneY oneV oneNa oneNb oneGa oneGb oneGc oneGd'.split(' ')}
 const values=Object.entries(ids).flatMap(([m,items])=>items.map(i=>"('"+m+"','"+i+"',1)")).join(',')
 const insert='insert into cubelab_progress(module,case_id,level) values '
 await run(insert+values);assert.equal(await count('progress'),124)
 for(const bad of ["('oll','58',1)","('f2l','42',1)","('pll','oneH',1)","('pll','oneT',4)"])await denied(insert+bad,'23514')
 await denied("update cubelab_progress set review_step=1 where module='oll'",'23514')
 console.log('OK · 119 casos e 5 lições adicionais, níveis e reenvio de tentativa')
 await login(b)
 for(const t of tables){assert.equal(await count(t),0);await run('delete from cubelab_'+t)}
 await run("update cubelab_profiles set display_name='B';update cubelab_progress set level=0")
 await denied("insert into cubelab_profiles(user_id,display_name) values ('"+a+"','B')")
 await run("insert into cubelab_profiles(display_name) values ('B')")
 await denied("update cubelab_profiles set user_id='"+a+"'")
 await run(attempt);await run(insert+"('pll','oneT',3)")
 await login(a)
 for(const t of tables)assert.equal(await count(t),t==='progress'?124:1)
 assert.equal((await db.query('select display_name from cubelab_profiles')).rows[0].display_name,'A')
 assert.equal((await db.query('select min(level) as n from cubelab_progress')).rows[0].n,1)
 console.log('OK · isolamento de leitura, escrita e exclusão entre contas')
 const change="update cubelab_progress set level=2,review_step=1,due_day=21000 where case_id='oneT' and revision=1 returning revision"
 assert.equal((await db.query(change)).rows[0].revision,2)
 assert.equal((await db.query(change)).rows.length,0)
 await run("reset role;delete from auth.users where id='"+a+"'")
 await login(a);for(const t of tables)assert.equal(await count(t),0)
 await login(b);assert.equal(await count('profiles'),1)
 console.log('OK · atualização condicional, exclusão em cascata e preservação da outra conta')
}finally{await db.close()}
