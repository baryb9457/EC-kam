create table if not exists public.signup_rate_limits (
  ip_hash text primary key check (ip_hash ~ '^[a-f0-9]{64}$'),
  window_started_at timestamptz not null,
  attempt_count integer not null check (attempt_count > 0),
  updated_at timestamptz not null
);

alter table public.signup_rate_limits enable row level security;
revoke all on table public.signup_rate_limits from public, anon, authenticated;
grant all on table public.signup_rate_limits to service_role;

create or replace function public.consume_signup_attempt(p_ip_hash text)
returns boolean
language plpgsql
security definer
set search_path = pg_catalog, public, pg_temp
as $$
declare
  v_now timestamptz := pg_catalog.clock_timestamp();
  v_attempt_count integer;
begin
  if p_ip_hash !~ '^[a-f0-9]{64}$' then
    raise exception 'Invalid signup rate-limit key.';
  end if;

  delete from public.signup_rate_limits
  where updated_at < v_now - interval '24 hours';

  insert into public.signup_rate_limits as current_limit (
    ip_hash,
    window_started_at,
    attempt_count,
    updated_at
  )
  values (p_ip_hash, v_now, 1, v_now)
  on conflict (ip_hash) do update
  set
    window_started_at = case
      when current_limit.window_started_at <= v_now - interval '1 hour' then v_now
      else current_limit.window_started_at
    end,
    attempt_count = case
      when current_limit.window_started_at <= v_now - interval '1 hour' then 1
      else current_limit.attempt_count + 1
    end,
    updated_at = v_now
  returning current_limit.attempt_count into v_attempt_count;

  return v_attempt_count <= 5;
end;
$$;

revoke all on function public.consume_signup_attempt(text) from public, anon, authenticated;
grant execute on function public.consume_signup_attempt(text) to service_role;
