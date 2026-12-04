CREATE TABLE public.member_applications (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 created_at timestamptz NOT NULL DEFAULT now(),
 request_id uuid NOT NULL UNIQUE,
 full_name text NOT NULL CHECK (char_length(full_name) BETWEEN 2 AND 100),
 email text NOT NULL UNIQUE CHECK (email = lower(email) AND char_length(email) <= 255 AND email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
 phone text NOT NULL CHECK (phone ~ '^\+2449[0-9]{8}$'),
 province text NOT NULL CHECK (char_length(province) BETWEEN 2 AND 80),
 municipality text NOT NULL CHECK (char_length(municipality) BETWEEN 2 AND 100),
 motivation text NOT NULL CHECK (char_length(motivation) BETWEEN 10 AND 2000),
 consent boolean NOT NULL CHECK (consent = true),
 consent_at timestamptz NOT NULL DEFAULT now(),
 privacy_notice_version text NOT NULL DEFAULT '2026-12-04',
 status text NOT NULL DEFAULT 'pendente' CHECK (status IN ('pendente','em_analise','aprovada','rejeitada'))
);
GRANT ALL ON public.member_applications TO service_role;
ALTER TABLE public.member_applications ENABLE ROW LEVEL SECURITY;
CREATE INDEX member_applications_status_created_idx ON public.member_applications(status, created_at DESC);
CREATE TABLE public.newsletter_subscriptions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 created_at timestamptz NOT NULL DEFAULT now(),
 request_id uuid NOT NULL UNIQUE,
 email text NOT NULL UNIQUE CHECK (email = lower(email) AND char_length(email) <= 255 AND email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
 consent boolean NOT NULL CHECK (consent = true),
 consent_at timestamptz NOT NULL DEFAULT now(),
 privacy_notice_version text NOT NULL DEFAULT '2026-12-04',
 email_confirmed_at timestamptz
);
GRANT ALL ON public.newsletter_subscriptions TO service_role;
ALTER TABLE public.newsletter_subscriptions ENABLE ROW LEVEL SECURITY;
CREATE TABLE public.member_form_rate_limits (
 bucket_key text PRIMARY KEY,
 attempts integer NOT NULL DEFAULT 1,
 expires_at timestamptz NOT NULL
);
GRANT ALL ON public.member_form_rate_limits TO service_role;
ALTER TABLE public.member_form_rate_limits ENABLE ROW LEVEL SECURITY;
CREATE OR REPLACE FUNCTION public.consume_member_form_limit(p_key text) RETURNS boolean
LANGUAGE plpgsql SET search_path = public AS $$
DECLARE n integer;
BEGIN
 INSERT INTO public.member_form_rate_limits(bucket_key, attempts, expires_at)
 VALUES(p_key, 1, now() + interval '1 hour')
 ON CONFLICT(bucket_key) DO UPDATE SET
 attempts = CASE WHEN member_form_rate_limits.expires_at < now() THEN 1 ELSE member_form_rate_limits.attempts + 1 END,
 expires_at = CASE WHEN member_form_rate_limits.expires_at < now() THEN now() + interval '1 hour' ELSE member_form_rate_limits.expires_at END
 RETURNING attempts INTO n;
 RETURN n <= 10;
END;
$$;
REVOKE ALL ON FUNCTION public.consume_member_form_limit(text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.consume_member_form_limit(text) TO service_role;