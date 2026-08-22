CREATE TABLE public.unavailable_dates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  blocked_date date NOT NULL UNIQUE,
  reason text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.unavailable_dates TO anon, authenticated;
GRANT ALL ON public.unavailable_dates TO service_role;
ALTER TABLE public.unavailable_dates ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view blocked dates" ON public.unavailable_dates FOR SELECT TO anon, authenticated USING (true);

CREATE TABLE public.rental_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  event_address text,
  delivery_at timestamptz NOT NULL,
  pickup_at timestamptz NOT NULL,
  items text NOT NULL,
  notes text,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.rental_requests TO anon, authenticated;
GRANT ALL ON public.rental_requests TO service_role;
ALTER TABLE public.rental_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit a rental request" ON public.rental_requests FOR INSERT TO anon, authenticated WITH CHECK (
  length(customer_name) between 1 and 100
  AND length(email) between 3 and 255
  AND length(phone) between 5 and 30
  AND length(items) between 1 and 2000
  AND coalesce(length(notes), 0) <= 2000
  AND coalesce(length(event_address), 0) <= 300
  AND pickup_at > delivery_at
  AND status = 'pending'
);

CREATE OR REPLACE FUNCTION public.validate_rental_request()
RETURNS TRIGGER LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  IF NEW.delivery_at < now() THEN
    RAISE EXCEPTION 'Delivery date must be in the future';
  END IF;
  IF EXISTS (
    SELECT 1 FROM public.unavailable_dates d
    WHERE d.blocked_date BETWEEN NEW.delivery_at::date AND NEW.pickup_at::date
  ) THEN
    RAISE EXCEPTION 'Selected dates include unavailable days';
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER validate_rental_request_trigger BEFORE INSERT ON public.rental_requests
FOR EACH ROW EXECUTE FUNCTION public.validate_rental_request();

INSERT INTO public.unavailable_dates (blocked_date, reason) VALUES
  (CURRENT_DATE + 3, 'Fully booked'),
  (CURRENT_DATE + 4, 'Fully booked'),
  (CURRENT_DATE + 12, 'Fully booked'),
  (CURRENT_DATE + 20, 'Warehouse maintenance');