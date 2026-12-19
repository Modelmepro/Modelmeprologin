-- Ensure payment access columns exist in migrations and prevent non-service clients
-- from modifying has_access or stripe_customer_id on public.profiles.

ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS has_access boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS stripe_customer_id text;

UPDATE public.profiles
SET has_access = false
WHERE has_access IS NULL;

ALTER TABLE public.profiles
  ALTER COLUMN has_access SET DEFAULT false,
  ALTER COLUMN has_access SET NOT NULL;

DROP POLICY IF EXISTS "profiles_insert_own" ON public.profiles;
CREATE POLICY "profiles_insert_own"
  ON public.profiles
  FOR INSERT
  TO authenticated
  WITH CHECK (
    auth.uid() = id
    AND role IN ('model', 'agent')
    AND has_access = false
    AND stripe_customer_id IS NULL
  );

CREATE OR REPLACE FUNCTION public.prevent_profile_role_change()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF current_user IN ('authenticated', 'anon') THEN
    IF NEW.role IS DISTINCT FROM OLD.role THEN
      RAISE EXCEPTION 'Cannot change profile role';
    END IF;
    IF NEW.has_access IS DISTINCT FROM OLD.has_access THEN
      RAISE EXCEPTION 'Cannot change profile access';
    END IF;
    IF NEW.stripe_customer_id IS DISTINCT FROM OLD.stripe_customer_id THEN
      RAISE EXCEPTION 'Cannot change Stripe customer';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.prevent_profile_access_insert()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF current_user IN ('authenticated', 'anon') THEN
    IF NEW.has_access IS DISTINCT FROM false THEN
      RAISE EXCEPTION 'Cannot set profile access on insert';
    END IF;
    IF NEW.stripe_customer_id IS NOT NULL THEN
      RAISE EXCEPTION 'Cannot set Stripe customer on insert';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS protect_profile_access_insert ON public.profiles;
CREATE TRIGGER protect_profile_access_insert
  BEFORE INSERT ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.prevent_profile_access_insert();
