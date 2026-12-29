-- Não misturar degustações com o histórico dos provedores de pagamento.
CREATE TABLE private.launch_trials (
  user_id uuid UNIQUE REFERENCES auth.users(id) ON DELETE SET NULL,
  google_hash text UNIQUE NOT NULL,
  phone_hash text PRIMARY KEY,
  started_at timestamptz NOT NULL DEFAULT now(),
  ends_at timestamptz NOT NULL
);
CREATE TABLE private.launch_sms (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  google_hash text NOT NULL,
  phone_hash text NOT NULL,
  sent_at timestamptz NOT NULL DEFAULT now(),
  verification text,
  attempts integer NOT NULL DEFAULT 0
);
CREATE INDEX launch_sms_time ON private.launch_sms(sent_at);
ALTER TABLE private.launch_trials ENABLE ROW LEVEL SECURITY;
ALTER TABLE private.launch_sms ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON private.launch_trials, private.launch_sms FROM PUBLIC, anon, authenticated, service_role;

CREATE FUNCTION public.launch_trial_end() RETURNS jsonb
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT jsonb_build_object(
    'ends_at', ends_at, 'active', ends_at > now(),
    'paid', EXISTS (SELECT FROM public.user_entitlements e
      WHERE e.user_id = auth.uid() AND (
        (e.status IN ('active','trialing') AND (e.access_until IS NULL OR e.access_until > now()))
        OR (e.status = 'canceled' AND e.access_until > now())))
  ) FROM private.launch_trials WHERE user_id = auth.uid();
$$;
REVOKE ALL ON FUNCTION public.launch_trial_end() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.launch_trial_end() TO authenticated;

-- Apenas o servidor pode reservar envios, associar o SID e confirmar a aprovação.
CREATE FUNCTION public.launch_sms_step(
  p_step text, p_user uuid, p_google text, p_phone text,
  p_request uuid DEFAULT NULL, p_sid text DEFAULT NULL
) RETURNS text LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
SET timezone = 'America/Sao_Paulo' AS $$
DECLARE
  challenge private.launch_sms%ROWTYPE;
BEGIN
  IF p_user IS NULL OR p_google IS NULL OR p_phone IS NULL
    OR p_google !~ '^[0-9a-f]{64}$' OR p_phone !~ '^[0-9a-f]{64}$' THEN RETURN 'denied'; END IF;
  PERFORM pg_advisory_xact_lock(56001234);
  IF EXISTS (SELECT FROM private.launch_trials WHERE user_id=p_user OR google_hash=p_google OR phone_hash=p_phone)
    OR EXISTS (SELECT FROM public.payment_access_blocks WHERE user_id=p_user AND active)
    OR EXISTS (SELECT FROM public.user_entitlements WHERE user_id=p_user AND
      (status IN ('pending','past_due') OR
        (status IN ('active','trialing') AND (access_until IS NULL OR access_until > now()))
        OR (status='canceled' AND access_until > now()))) THEN RETURN 'denied'; END IF;

  IF p_step='reserve' THEN
    DELETE FROM private.launch_sms WHERE sent_at <= now() - interval '24 hours';
    IF (SELECT count(*) FROM private.launch_sms) >= 200
      OR (SELECT count(*) FROM private.launch_sms WHERE user_id=p_user OR phone_hash=p_phone OR google_hash=p_google) >= 4
      OR EXISTS (SELECT FROM private.launch_sms WHERE (user_id=p_user OR phone_hash=p_phone OR google_hash=p_google)
        AND sent_at > now() - interval '60 seconds') THEN RETURN 'limited'; END IF;
    INSERT INTO private.launch_sms(user_id, google_hash, phone_hash)
      VALUES(p_user,p_google,p_phone) RETURNING id INTO p_request;
    RETURN p_request::text;
  END IF;

  SELECT * INTO challenge FROM private.launch_sms
    WHERE user_id=p_user AND google_hash=p_google AND phone_hash=p_phone
      AND sent_at > now() - interval '10 minutes' ORDER BY sent_at DESC LIMIT 1;
  IF NOT FOUND THEN RETURN 'expired'; END IF;
  IF p_step='sent' AND p_request=challenge.id AND p_sid ~ '^VE[0-9a-fA-F]{32}$' AND challenge.verification IS NULL THEN
    UPDATE private.launch_sms SET verification=p_sid WHERE id=challenge.id;
    RETURN 'sent';
  ELSIF p_step='check' AND challenge.verification IS NOT NULL AND challenge.attempts < 5 THEN
    UPDATE private.launch_sms SET attempts=attempts+1 WHERE id=challenge.id;
    RETURN challenge.verification;
  ELSIF p_step='approve' AND challenge.verification=p_sid AND challenge.attempts > 0 THEN
    INSERT INTO private.launch_trials(user_id,google_hash,phone_hash,ends_at)
      VALUES(p_user,p_google,p_phone,now()+interval '1 month');
    RETURN 'approved';
  END IF;
  RETURN 'expired';
END;
$$;
REVOKE ALL ON FUNCTION public.launch_sms_step(text,uuid,text,text,uuid,text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.launch_sms_step(text,uuid,text,text,uuid,text) TO service_role;

-- Mesmas regras da 025, incluindo o bloqueio financeiro para ambos os acessos.
CREATE OR REPLACE FUNCTION private.has_active_content_access()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT
    (
      COALESCE((SELECT auth.jwt() -> 'app_metadata' ->> 'role'), '') = 'admin'
      AND COALESCE((SELECT auth.jwt() ->> 'aal'), '') = 'aal2'
    )
    OR (
      NOT EXISTS (
        SELECT 1
        FROM public.payment_access_blocks AS block
        WHERE block.user_id = (SELECT auth.uid())
          AND block.active
      )
      AND (EXISTS (
        SELECT 1 FROM private.launch_trials t
        WHERE t.user_id = (SELECT auth.uid()) AND t.ends_at > now()
      ) OR EXISTS (
        SELECT 1
        FROM public.user_entitlements AS entitlement
        WHERE entitlement.user_id = (SELECT auth.uid())
          AND (
            entitlement.status IN ('active', 'trialing')
            OR (
              entitlement.status = 'canceled'
              AND entitlement.access_until IS NOT NULL
              AND entitlement.access_until > now()
            )
          )
          AND (
            entitlement.access_until IS NULL
            OR entitlement.access_until > now()
          )
      ))
    );
$$;
