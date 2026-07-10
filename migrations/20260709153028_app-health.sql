-- Minimal smoke-check table so the Next.js foundation can prove a live
-- read through the InsForge anon-key client works end to end.
CREATE TABLE app_health (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  status TEXT NOT NULL DEFAULT 'ok',
  checked_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE app_health ENABLE ROW LEVEL SECURITY;

CREATE POLICY "anyone_can_read_app_health" ON app_health
  FOR SELECT TO anon, authenticated
  USING (true);

GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON app_health TO anon, authenticated;

INSERT INTO app_health (status) VALUES ('ok');
