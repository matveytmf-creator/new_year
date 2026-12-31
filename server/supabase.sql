-- Выполните в SQL Editor проекта Supabase, затем запустите сервер с переменными
-- SUPABASE_URL и SUPABASE_SERVICE_KEY (ключ service_role держите только на сервере).
create table if not exists m31_state (id int primary key, data jsonb not null);
-- Доступ только у сервера: политики для анонимных пользователей не создаются.
alter table m31_state enable row level security;
