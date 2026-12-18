create table if not exists rate_limits(key text not null,period timestamptz not null,count integer not null,primary key(key,period));
create table if not exists llm_budget(day date primary key,cents integer not null check(cents<=450));
create table if not exists leads(id bigint generated always as identity primary key,email text not null,company text,role text,band text,report_id text not null,intent text not null,created_at timestamptz default now());
alter table leads enable row level security;
alter table rate_limits enable row level security;
alter table llm_budget enable row level security;
