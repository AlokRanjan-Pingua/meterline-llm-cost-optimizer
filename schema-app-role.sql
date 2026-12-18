-- Execute as database owner AFTER schema.sql, only on a dedicated Meterline database.
-- First create the meterline_app LOGIN role securely with a strong password (never commit it).
-- This script assumes the role already exists and is not a superuser, member of
-- the database owner's role, or granted BYPASSRLS/CREATEDB/CREATEROLE.
GRANT CONNECT ON DATABASE meterline TO meterline_app;
GRANT USAGE ON SCHEMA public TO meterline_app;
GRANT SELECT, INSERT, UPDATE ON rate_limits,llm_budget TO meterline_app;
GRANT INSERT ON leads TO meterline_app;
GRANT USAGE ON SEQUENCE leads_id_seq TO meterline_app;
CREATE POLICY app_rate_limits ON rate_limits FOR ALL TO meterline_app USING (true) WITH CHECK (true);
CREATE POLICY app_llm_budget ON llm_budget FOR ALL TO meterline_app USING (true) WITH CHECK (true);
CREATE POLICY app_leads_insert ON leads FOR INSERT TO meterline_app WITH CHECK (true);
