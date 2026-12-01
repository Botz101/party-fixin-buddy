DROP POLICY IF EXISTS "Anyone can view blocked dates" ON public.unavailable_dates;

CREATE POLICY "Anyone can view upcoming blocked dates"
  ON public.unavailable_dates
  FOR SELECT
  TO anon, authenticated
  USING (blocked_date >= CURRENT_DATE);

CREATE POLICY "Admins can view all blocked dates"
  ON public.unavailable_dates
  FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::public.app_role));