-- Create public.chapters table for shared admin chapter edits and deletes

CREATE TABLE IF NOT EXISTS public.chapters (
  slug text PRIMARY KEY,
  title text NOT NULL,
  kicker text NOT NULL DEFAULT 'Lesson',
  summary text NOT NULL DEFAULT '',
  position integer NOT NULL DEFAULT 0,
  deleted boolean NOT NULL DEFAULT false,
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT USAGE ON SCHEMA public TO authenticated;

REVOKE ALL ON TABLE public.chapters FROM anon;
REVOKE ALL ON TABLE public.chapters FROM authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.chapters TO authenticated;
GRANT ALL ON TABLE public.chapters TO service_role;

ALTER TABLE public.chapters ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "chapters_select_authenticated" ON public.chapters;
DROP POLICY IF EXISTS "chapters_insert_admin" ON public.chapters;
DROP POLICY IF EXISTS "chapters_update_admin" ON public.chapters;
DROP POLICY IF EXISTS "chapters_delete_admin" ON public.chapters;

CREATE POLICY "chapters_select_authenticated"
  ON public.chapters
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "chapters_insert_admin"
  ON public.chapters
  FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

CREATE POLICY "chapters_update_admin"
  ON public.chapters
  FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "chapters_delete_admin"
  ON public.chapters
  FOR DELETE
  TO authenticated
  USING (public.is_admin());
