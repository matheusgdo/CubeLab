-- Somente leitura. Esperado: quatro linhas com todos os indicadores verdadeiros.
with expected(t) as (values ('cubelab_profiles'), ('cubelab_progress'), ('cubelab_attempts'), ('cubelab_days'))
select t as tabela, c.relrowsecurity as rls_ativa,
 (select count(*)=1 and bool_and(p.policyname='own_rows' and p.cmd='ALL' and p.qual like '%auth.uid()%' and p.with_check like '%auth.uid()%')
  from pg_policies p where p.schemaname='public' and p.tablename=t) as politica_presente,
 not has_table_privilege('anon',c.oid,'select,insert,update,delete') as sem_acesso_anonimo,
 has_table_privilege('authenticated',c.oid,'select') as leitura_autenticada,
 not has_column_privilege('authenticated',c.oid,'user_id','insert,update') as dono_protegido
from expected left join pg_class c on c.relname=t and c.relnamespace='public'::regnamespace
order by t;
