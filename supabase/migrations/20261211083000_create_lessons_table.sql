-- Create public.lessons table for shared admin lesson edits and deletes

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE id = auth.uid()
      AND role = 'admin'
  );
$$;

REVOKE ALL ON FUNCTION public.is_admin() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;

CREATE TABLE IF NOT EXISTS public.lessons (
  course_slug text NOT NULL,
  lesson_slug text NOT NULL,
  title text NOT NULL,
  dek text NOT NULL DEFAULT '',
  blocks jsonb NOT NULL DEFAULT '[]'::jsonb,
  media jsonb NOT NULL DEFAULT '[]'::jsonb,
  deleted boolean NOT NULL DEFAULT false,
  position integer NOT NULL DEFAULT 0,
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (course_slug, lesson_slug)
);

GRANT USAGE ON SCHEMA public TO authenticated;

REVOKE ALL ON TABLE public.lessons FROM anon;
REVOKE ALL ON TABLE public.lessons FROM authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.lessons TO authenticated;
GRANT ALL ON TABLE public.lessons TO service_role;

ALTER TABLE public.lessons ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "lessons_select_authenticated" ON public.lessons;
DROP POLICY IF EXISTS "lessons_insert_admin" ON public.lessons;
DROP POLICY IF EXISTS "lessons_update_admin" ON public.lessons;
DROP POLICY IF EXISTS "lessons_delete_admin" ON public.lessons;

CREATE POLICY "lessons_select_authenticated"
  ON public.lessons
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "lessons_insert_admin"
  ON public.lessons
  FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

CREATE POLICY "lessons_update_admin"
  ON public.lessons
  FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "lessons_delete_admin"
  ON public.lessons
  FOR DELETE
  TO authenticated
  USING (public.is_admin());
