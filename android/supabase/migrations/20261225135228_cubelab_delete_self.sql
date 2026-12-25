-- Instala as funções sem executar nenhuma exclusão.
create schema cubelab_private;
revoke all on schema cubelab_private from public, anon, authenticated;
grant usage on schema cubelab_private to authenticated;

create function cubelab_private.delete_self(confirmation text, expected_user uuid)
returns boolean language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
  sid uuid := (auth.jwt()->>'session_id')::uuid;
begin
  if me is null or expected_user is distinct from me or confirmation is distinct from 'EXCLUIR'
     or sid is null or (auth.jwt()->>'role') is distinct from 'authenticated' then
    raise exception 'confirmation_required' using errcode='42501';
  end if;
  perform 1 from auth.sessions as s
    where s.id=sid and s.user_id=me
      and s.created_at between now()-interval '10 minutes' and now()
      and (s.not_after is null or s.not_after>now())
    for update;
  if not found then
    raise exception 'recent_login_required' using errcode='42501';
  end if;
  delete from auth.users where id=me;
  if not found then raise exception 'account_missing'; end if;
  return true;
end;
$$;
revoke execute on function cubelab_private.delete_self(text,uuid) from public,anon,authenticated;
grant execute on function cubelab_private.delete_self(text,uuid) to authenticated;

create function public.cubelab_delete_self(confirmation text, expected_user uuid)
returns boolean language sql security invoker set search_path = '' as $$
  select cubelab_private.delete_self(confirmation,expected_user);
$$;
revoke execute on function public.cubelab_delete_self(text,uuid) from public,anon,authenticated;
grant execute on function public.cubelab_delete_self(text,uuid) to authenticated;
