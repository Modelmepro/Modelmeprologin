-- Create public.model_profiles and public.agencies tables for the admin dashboard

CREATE TABLE IF NOT EXISTS public.model_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  stage_name text NOT NULL,
  email text NOT NULL UNIQUE,
  age integer NOT NULL CHECK (age >= 16 AND age <= 99),
  location text NOT NULL,
  height_inches integer NOT NULL CHECK (height_inches >= 48 AND height_inches <= 90),
  weight_lbs integer NOT NULL CHECK (weight_lbs >= 70 AND weight_lbs <= 350),
  category text NOT NULL DEFAULT 'Editorial',
  plan text NOT NULL DEFAULT 'Full program',
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT USAGE ON SCHEMA public TO authenticated;

REVOKE ALL ON TABLE public.model_profiles FROM anon;
REVOKE ALL ON TABLE public.model_profiles FROM authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.model_profiles TO authenticated;
GRANT ALL ON TABLE public.model_profiles TO service_role;

ALTER TABLE public.model_profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "model_profiles_select_admin" ON public.model_profiles;
DROP POLICY IF EXISTS "model_profiles_insert_admin" ON public.model_profiles;
DROP POLICY IF EXISTS "model_profiles_update_admin" ON public.model_profiles;
DROP POLICY IF EXISTS "model_profiles_delete_admin" ON public.model_profiles;

CREATE POLICY "model_profiles_select_admin"
  ON public.model_profiles
  FOR SELECT
  TO authenticated
  USING (public.is_admin());

CREATE POLICY "model_profiles_insert_admin"
  ON public.model_profiles
  FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

CREATE POLICY "model_profiles_update_admin"
  ON public.model_profiles
  FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "model_profiles_delete_admin"
  ON public.model_profiles
  FOR DELETE
  TO authenticated
  USING (public.is_admin());

INSERT INTO public.model_profiles (name, stage_name, email, age, location, height_inches, weight_lbs, category, plan)
VALUES
  ('Camila Reyes', 'Camila R.', 'camila.reyes@demo.modelmepro.co', 21, 'Los Angeles, CA', 69, 122, 'Editorial', 'Full program'),
  ('Naomi Brooks', 'Naomi B.', 'naomi.brooks@demo.modelmepro.co', 24, 'New York, NY', 71, 130, 'Runway', 'Full program'),
  ('Sienna Morales', 'Sienna M.', 'sienna.morales@demo.modelmepro.co', 19, 'Miami, FL', 67, 114, 'Commercial', 'Four-payment plan'),
  ('Maya Lin', 'Maya L.', 'maya.lin@demo.modelmepro.co', 26, 'Chicago, IL', 68, 118, 'Beauty', 'Full program'),
  ('Jordan Ellis', 'Jordan E.', 'jordan.ellis@demo.modelmepro.co', 28, 'Atlanta, GA', 73, 168, 'Editorial', 'Full program'),
  ('Tessa Vance', 'Tessa V.', 'tessa.vance@demo.modelmepro.co', 22, 'Austin, TX', 66, 112, 'Commercial', 'Four-payment plan'),
  ('Elena Novak', 'Elena N.', 'elena.novak@demo.modelmepro.co', 31, 'New York, NY', 70, 128, 'Runway', 'Full program'),
  ('Devon Cole', 'Devon C.', 'devon.cole@demo.modelmepro.co', 25, 'Los Angeles, CA', 72, 162, 'Fitness', 'Full program'),
  ('Amara Okafor', 'Amara O.', 'amara.okafor@demo.modelmepro.co', 23, 'Seattle, WA', 70, 134, 'Editorial', 'Four-payment plan'),
  ('Hana Sato', 'Hana S.', 'hana.sato@demo.modelmepro.co', 29, 'Miami, FL', 65, 108, 'Beauty', 'Free profile')
ON CONFLICT (email) DO NOTHING;

CREATE TABLE IF NOT EXISTS public.agencies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_name text NOT NULL,
  official_email text NOT NULL UNIQUE,
  contact_name text NOT NULL DEFAULT '',
  city text NOT NULL DEFAULT '',
  website text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'APPROVED', 'DECLINED')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

REVOKE ALL ON TABLE public.agencies FROM anon;
REVOKE ALL ON TABLE public.agencies FROM authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.agencies TO authenticated;
GRANT ALL ON TABLE public.agencies TO service_role;

ALTER TABLE public.agencies ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "agencies_select_admin" ON public.agencies;
DROP POLICY IF EXISTS "agencies_insert_admin" ON public.agencies;
DROP POLICY IF EXISTS "agencies_update_admin" ON public.agencies;
DROP POLICY IF EXISTS "agencies_delete_admin" ON public.agencies;

CREATE POLICY "agencies_select_admin"
  ON public.agencies
  FOR SELECT
  TO authenticated
  USING (public.is_admin());

CREATE POLICY "agencies_insert_admin"
  ON public.agencies
  FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

CREATE POLICY "agencies_update_admin"
  ON public.agencies
  FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "agencies_delete_admin"
  ON public.agencies
  FOR DELETE
  TO authenticated
  USING (public.is_admin());

INSERT INTO public.agencies (company_name, official_email, contact_name, city, website, status)
VALUES
  ('Lumen Talent Management', 'casting@lumentalent.demo', 'Claire Bennett', 'New York, NY', 'https://lumentalent.demo', 'PENDING'),
  ('Pacific Frame Casting', 'bookings@pacificframe.demo', 'Marcus Vega', 'Los Angeles, CA', 'https://pacificframe.demo', 'PENDING'),
  ('Solstice Model Group', 'scouts@solsticemodels.demo', 'Valeria Cruz', 'Miami, FL', 'https://solsticemodels.demo', 'PENDING'),
  ('Mercer & Co. Talent', 'hello@mercertalent.demo', 'Hannah Park', 'Chicago, IL', 'https://mercertalent.demo', 'APPROVED'),
  ('Atelier North Casting', 'desk@ateliernorth.demo', 'Darius Webb', 'Atlanta, GA', 'https://ateliernorth.demo', 'APPROVED')
ON CONFLICT (official_email) DO NOTHING;
