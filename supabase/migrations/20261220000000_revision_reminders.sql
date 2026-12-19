create table if not exists public.revision_reminder_subscriptions (
  endpoint text primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  p256dh text not null,
  auth text not null,
  reminder_minute smallint not null check (
    reminder_minute >= 0
    and reminder_minute < 1440
    and reminder_minute % 15 = 0
  ),
  timezone text not null,
  last_sent_date date,
  last_attempt_at timestamptz
);

create index if not exists revision_reminder_subscriptions_user_id_idx
  on public.revision_reminder_subscriptions (user_id);

alter table public.revision_reminder_subscriptions enable row level security;
revoke all on table public.revision_reminder_subscriptions from public, anon, authenticated;
grant all on table public.revision_reminder_subscriptions to service_role;

create or replace function public.claim_due_revision_reminders(p_now timestamptz)
returns table (push_endpoint text, p256dh_key text, auth_secret text)
language sql
security definer
set search_path = pg_catalog, public, pg_temp
as $$
  with due as (
    select subscription.endpoint
    from public.revision_reminder_subscriptions as subscription
    where
      extract(hour from (p_now at time zone subscription.timezone))::integer * 60
        + extract(minute from (p_now at time zone subscription.timezone))::integer
        >= subscription.reminder_minute
      and extract(hour from (p_now at time zone subscription.timezone))::integer * 60
        + extract(minute from (p_now at time zone subscription.timezone))::integer
        < subscription.reminder_minute + 180
      and subscription.last_sent_date is distinct from
        (p_now at time zone subscription.timezone)::date
      and (
        subscription.last_attempt_at is null
        or subscription.last_attempt_at < p_now - interval '30 minutes'
      )
    for update skip locked
  ),
  claimed as (
    update public.revision_reminder_subscriptions as subscription
    set last_attempt_at = p_now
    from due
    where subscription.endpoint = due.endpoint
    returning subscription.endpoint, subscription.p256dh, subscription.auth
  )
  select claimed.endpoint, claimed.p256dh, claimed.auth
  from claimed;
$$;

create or replace function public.mark_revision_reminders_sent(
  p_endpoints text[],
  p_now timestamptz
)
returns integer
language sql
security definer
set search_path = pg_catalog, public, pg_temp
as $$
  with updated as (
  update public.revision_reminder_subscriptions as subscription
  set last_sent_date = (p_now at time zone subscription.timezone)::date
  where subscription.endpoint = any(p_endpoints)
  returning subscription.endpoint
  )
  select count(*)::integer
  from updated;
$$;

revoke all on function public.claim_due_revision_reminders(timestamptz) from public, anon, authenticated;
grant execute on function public.claim_due_revision_reminders(timestamptz) to service_role;
revoke all on function public.mark_revision_reminders_sent(text[], timestamptz) from public, anon, authenticated;
grant execute on function public.mark_revision_reminders_sent(text[], timestamptz) to service_role;
