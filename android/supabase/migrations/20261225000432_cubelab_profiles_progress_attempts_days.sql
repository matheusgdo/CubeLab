-- CubeLab v1.1.0-beta.2. Executar uma vez em projeto de desenvolvimento.
-- Transação única. Não remove objetos nem importa dados locais.
begin;
create table public.cubelab_profiles (
 user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
 display_name text not null check (char_length(btrim(display_name)) between 1 and 32),
 revision bigint not null default 1,
 updated_at timestamptz not null default now()
);

-- F2L tem IDs 1..41. OLL e PLL usam os identificadores do app.
create table public.cubelab_progress (
 user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 module text not null,
 case_id text not null,
 level smallint not null check (level between 0 and 3),
 review_step smallint check (review_step between 0 and 4),
 due_day integer check (due_day between -999999 and 999999),
 revision bigint not null default 1,
 updated_at timestamptz not null default now(),
 primary key(user_id,module,case_id),
 check ((review_step is null) = (due_day is null)),
 check (review_step is null or (module <> 'f2l' and level > 0)),
 check (
  (module='f2l' and case_id ~ '^([1-9]|[1-3][0-9]|4[01])$') or
  (module='oll' and case_id ~ '^([1-9]|[1-4][0-9]|5[0-7]|line|elbow|dot)$') or
  (module='pll' and case_id ~ '^(pll(T|Y|Ua|Ub|H|Z)|one(Aa|Ab|E|T|Ja|Jb|Ra|Rb|F|Y|V|Na|Nb|Ga|Gb|Gc|Gd))$')
 )
);

-- O aparelho gera um UUID por tentativa e o mantém durante reenvios.
create table public.cubelab_attempts (
 user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 attempt_id uuid not null,
 mode text not null check (mode in ('cross','recognition','physical')),
 played_at timestamptz not null check (isfinite(played_at)),
 duration_ms bigint not null check (duration_ms between 0 and 9007199254740991),
 details jsonb not null default '{}' check (jsonb_typeof(details)='object' and octet_length(details::text)<=65536),
 primary key(user_id,attempt_id)
);
create index cubelab_history on public.cubelab_attempts(user_id,played_at desc);
create table public.cubelab_days (
 user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 day_number integer not null check (day_number between -999999 and 999999),
 primary key(user_id,day_number)
);

create function public.cubelab_revision() returns trigger language plpgsql
security invoker set search_path='' as $$
begin
 new.revision := old.revision+1;
 new.updated_at := clock_timestamp();
 return new;
end;
$$;
revoke execute on function public.cubelab_revision() from public,anon,authenticated;
create trigger cubelab_profile_change before update on public.cubelab_profiles
 for each row execute function public.cubelab_revision();
create trigger cubelab_progress_change before update on public.cubelab_progress
 for each row execute function public.cubelab_revision();

do $$
declare t text;
begin
 foreach t in array array['cubelab_profiles','cubelab_progress','cubelab_attempts','cubelab_days'] loop
  execute format('alter table public.%I enable row level security',t);
  execute format('revoke all on public.%I from public, anon, authenticated',t);
  execute format('grant select, delete on public.%I to authenticated',t);
  execute format('create policy own_rows on public.%I for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id)',t);
 end loop;
end;
$$;
grant insert(display_name),update(display_name) on public.cubelab_profiles to authenticated;
grant insert(module,case_id,level,review_step,due_day),update(level,review_step,due_day) on public.cubelab_progress to authenticated;
grant insert(attempt_id,mode,played_at,duration_ms,details) on public.cubelab_attempts to authenticated;
grant insert(day_number) on public.cubelab_days to authenticated;
commit;
