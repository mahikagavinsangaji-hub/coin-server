-- ============================================================================
-- COIN SERVER & CLIENT PLATFORM - SUPABASE COMPLETE SCHEMA & ATOMIC RPC SCRIPT
-- Timezone Acuan: Asia/Jakarta (WIB)
-- Format Nomor HP/WA: Standar tunggal 08xxxxxxxxxx
-- Keamanan: pgcrypto bcrypt hashing, Admin Session Token, Rate Limit Login,
--           RLS Ketat (Zero direct table write from anon), Atomic Row Locking
-- ============================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS pgcrypto;
SET search_path TO public, extensions;

-- 2. HELPER FUNCTIONS (WAKTU ASIA/JAKARTA & NORMALISASI WA 08)
CREATE OR REPLACE FUNCTION public.fn_jakarta_now()
RETURNS TIMESTAMPTZ
LANGUAGE sql
STABLE
AS $$
  SELECT now();
$$;

CREATE OR REPLACE FUNCTION public.fn_jakarta_date()
RETURNS DATE
LANGUAGE sql
STABLE
AS $$
  SELECT (now() AT TIME ZONE 'Asia/Jakarta')::date;
$$;

CREATE OR REPLACE FUNCTION public.fn_jakarta_ym()
RETURNS TEXT
LANGUAGE sql
STABLE
AS $$
  SELECT to_char(now() AT TIME ZONE 'Asia/Jakarta', 'YYYY-MM');
$$;

CREATE OR REPLACE FUNCTION public.fn_normalize_wa(p_raw TEXT)
RETURNS TEXT
LANGUAGE plpgsql
IMMUTABLE
AS $$
DECLARE
  v_clean TEXT;
BEGIN
  IF p_raw IS NULL THEN
    RETURN NULL;
  END IF;
  -- Hapus spasi, tanda +, -, kurung, dan karakter non-angka
  v_clean := regexp_replace(p_raw, '[^0-9]', '', 'g');
  IF v_clean = '' THEN
    RETURN NULL;
  END IF;
  -- Konversi awalan 62 atau 8 menjadi 08
  IF left(v_clean, 2) = '62' THEN
    v_clean := '0' || substr(v_clean, 3);
  ELSIF left(v_clean, 1) = '8' THEN
    v_clean := '0' || v_clean;
  END IF;
  -- Validasi standar 08xxxxxxxxxx (10-14 digit)
  IF left(v_clean, 2) <> '08' OR length(v_clean) < 10 OR length(v_clean) > 14 THEN
    RETURN NULL;
  END IF;
  RETURN v_clean;
END;
$$;

CREATE OR REPLACE FUNCTION public.fn_normalize_email(p_raw TEXT)
RETURNS TEXT
LANGUAGE plpgsql
IMMUTABLE
AS $$
DECLARE
  v_clean TEXT;
BEGIN
  v_clean := lower(trim(coalesce(p_raw, '')));
  IF v_clean = '' THEN
    RETURN '';
  END IF;
  IF length(v_clean) > 160 OR v_clean !~ '^[^\s@]+@[^\s@]+\.[^\s@]+$' THEN
    RETURN NULL;
  END IF;
  RETURN v_clean;
END;
$$;

-- ============================================================================
-- 3. TABEL KONFIGURASI KECIL (LOW-CHURN, CACHEABLE)
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.server_settings (
  id SMALLINT PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  server_code TEXT NOT NULL DEFAULT 'SRV-CSH-2026-MAIN',
  admin_wa TEXT NOT NULL DEFAULT '081234567890',
  bank_name TEXT NOT NULL DEFAULT 'BCA',
  bank_account_no TEXT NOT NULL DEFAULT '1234567890',
  bank_account_name TEXT NOT NULL DEFAULT 'PT Coin Server Nusantara',
  qr_code_url TEXT NOT NULL DEFAULT '',
  default_free_coins INT NOT NULL DEFAULT 300 CHECK (default_free_coins >= 0),
  default_cadangan_coins INT NOT NULL DEFAULT 100 CHECK (default_cadangan_coins >= 0),
  maintenance_mode BOOLEAN NOT NULL DEFAULT FALSE,
  block_unauthorized_client BOOLEAN NOT NULL DEFAULT FALSE,
  client_app_signature TEXT NOT NULL DEFAULT 'CS-WEB-APK-2026-SIG',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.server_settings ADD COLUMN IF NOT EXISTS server_code TEXT NOT NULL DEFAULT 'SRV-CSH-2026-MAIN';

INSERT INTO public.server_settings (id)
VALUES (1)
ON CONFLICT (id) DO NOTHING;

CREATE TABLE IF NOT EXISTS public.admin_credentials (
  id SMALLINT PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  username TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Kredensial default: username = 'admin', password = 'admin123' (di-hash bcrypt)
INSERT INTO public.admin_credentials (id, username, password_hash)
VALUES (1, 'admin', crypt('admin123', gen_salt('bf', 10)))
ON CONFLICT (id) DO NOTHING;

CREATE TABLE IF NOT EXISTS public.admin_sessions (
  token_hash TEXT PRIMARY KEY,
  admin_username TEXT NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.admin_login_attempts (
  attempt_key TEXT PRIMARY KEY,
  fail_count INT NOT NULL DEFAULT 0,
  locked_until TIMESTAMPTZ,
  last_attempt_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.coin_packages (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  package_type TEXT NOT NULL CHECK (package_type IN ('COIN', 'UNLIMITED', 'NEGO')),
  coin_amount INT NOT NULL DEFAULT 0 CHECK (coin_amount >= 0),
  duration_months INT NOT NULL DEFAULT 0 CHECK (duration_months >= 0),
  price_idr BIGINT NOT NULL DEFAULT 0 CHECK (price_idr >= 0),
  service_fee_percent NUMERIC(5,2) NOT NULL DEFAULT 0 CHECK (service_fee_percent >= 0 AND service_fee_percent <= 100),
  tax_percent NUMERIC(5,2) NOT NULL DEFAULT 0 CHECK (tax_percent >= 0 AND tax_percent <= 100),
  discount_percent NUMERIC(5,2) NOT NULL DEFAULT 0 CHECK (discount_percent >= 0 AND discount_percent <= 100),
  promo_active BOOLEAN NOT NULL DEFAULT FALSE,
  promo_poster_url TEXT NOT NULL DEFAULT '',
  promo_interval_minutes INT NOT NULL DEFAULT 0 CHECK (promo_interval_minutes >= 0),
  description TEXT NOT NULL DEFAULT '',
  qr_code_url TEXT NOT NULL DEFAULT '',
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INT NOT NULL DEFAULT 10,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.coin_packages ADD COLUMN IF NOT EXISTS qr_code_url TEXT NOT NULL DEFAULT '';
ALTER TABLE public.coin_packages ADD COLUMN IF NOT EXISTS service_fee_percent NUMERIC(5,2) NOT NULL DEFAULT 0;
ALTER TABLE public.coin_packages ADD COLUMN IF NOT EXISTS tax_percent NUMERIC(5,2) NOT NULL DEFAULT 0;
ALTER TABLE public.coin_packages ADD COLUMN IF NOT EXISTS discount_percent NUMERIC(5,2) NOT NULL DEFAULT 0;
ALTER TABLE public.coin_packages ADD COLUMN IF NOT EXISTS promo_active BOOLEAN NOT NULL DEFAULT FALSE;
ALTER TABLE public.coin_packages ADD COLUMN IF NOT EXISTS promo_poster_url TEXT NOT NULL DEFAULT '';
ALTER TABLE public.coin_packages ADD COLUMN IF NOT EXISTS promo_interval_minutes INT NOT NULL DEFAULT 0;

INSERT INTO public.coin_packages (id, name, package_type, coin_amount, duration_months, price_idr, description, is_active, sort_order)
VALUES
  ('pkg-300', 'Paket 300 Coin', 'COIN', 300, 0, 30000, '300 Coin Reguler aktif bulanan tanpa masa hangus', TRUE, 1),
  ('pkg-600', 'Paket 600 Coin', 'COIN', 600, 0, 50000, '600 Coin Reguler hemat untuk operasional rutin', TRUE, 2),
  ('pkg-1200', 'Paket 1.200 Coin', 'COIN', 1200, 0, 100000, '1.200 Coin Reguler kapasitas besar dan ekonomis', TRUE, 3),
  ('pkg-unl-1m', 'Paket 1 Bulan Unlimited Coin', 'UNLIMITED', 0, 1, 45000, 'Transaksi & ekspor tanpa potong saldo selama 1 bulan', TRUE, 4),
  ('pkg-unl-3m', 'Paket 3 Bulan Unlimited Coin', 'UNLIMITED', 0, 3, 149000, 'Transaksi & ekspor tanpa batas selama 3 bulan penuh', TRUE, 5),
  ('pkg-unl-1y', 'Paket 1 Tahun Unlimited Coin', 'NEGO', 0, 12, 0, 'Nego langsung via WhatsApp Admin Server. Harga pasti lebih terjangkau dibanding langganan jangka pendek berulang.', TRUE, 6)
ON CONFLICT (id) DO NOTHING;

-- ============================================================================
-- 4. TABEL BERTUMBUH BESAR (INDEXED UNTUK QUERY CEPAT & HEMAT EGRESS)
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.clients (
  no_wa TEXT PRIMARY KEY,
  customer_name TEXT NOT NULL DEFAULT '',
  customer_notes TEXT NOT NULL DEFAULT '',
  coin_free INT NOT NULL DEFAULT 300 CHECK (coin_free >= 0),
  coin_reguler INT NOT NULL DEFAULT 0 CHECK (coin_reguler >= 0),
  coin_cadangan INT NOT NULL DEFAULT 100 CHECK (coin_cadangan >= 0),
  cadangan_terpakai INT NOT NULL DEFAULT 0 CHECK (cadangan_terpakai >= 0),
  reguler_monthly_quota INT NOT NULL DEFAULT 0 CHECK (reguler_monthly_quota >= 0),
  free_reset_month TEXT NOT NULL DEFAULT to_char(now() AT TIME ZONE 'Asia/Jakarta', 'YYYY-MM'),
  reguler_reset_month TEXT NOT NULL DEFAULT to_char(now() AT TIME ZONE 'Asia/Jakarta', 'YYYY-MM'),
  cadangan_reset_at DATE NOT NULL DEFAULT (now() AT TIME ZONE 'Asia/Jakarta')::date,
  unlimited_until TIMESTAMPTZ,
  stop_next_day BOOLEAN NOT NULL DEFAULT FALSE,
  stop_triggered_date DATE,
  used_coin_accumulator INT NOT NULL DEFAULT 0 CHECK (used_coin_accumulator >= 0),
  server_purchase_units INT NOT NULL DEFAULT 0 CHECK (server_purchase_units >= 0),
  is_blocked BOOLEAN NOT NULL DEFAULT FALSE,
  block_reason TEXT NOT NULL DEFAULT '',
  client_email TEXT NOT NULL DEFAULT '',
  email_bound_at TIMESTAMPTZ,
  active_device_id TEXT NOT NULL DEFAULT '',
  device_bound_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.clients ADD COLUMN IF NOT EXISTS customer_name TEXT NOT NULL DEFAULT '';
ALTER TABLE public.clients ADD COLUMN IF NOT EXISTS customer_notes TEXT NOT NULL DEFAULT '';
ALTER TABLE public.clients ADD COLUMN IF NOT EXISTS client_email TEXT NOT NULL DEFAULT '';
ALTER TABLE public.clients ADD COLUMN IF NOT EXISTS email_bound_at TIMESTAMPTZ;
ALTER TABLE public.clients ADD COLUMN IF NOT EXISTS active_device_id TEXT NOT NULL DEFAULT '';
ALTER TABLE public.clients ADD COLUMN IF NOT EXISTS device_bound_at TIMESTAMPTZ;

CREATE INDEX IF NOT EXISTS idx_clients_blocked ON public.clients (is_blocked);
CREATE INDEX IF NOT EXISTS idx_clients_updated ON public.clients (updated_at DESC);
CREATE UNIQUE INDEX IF NOT EXISTS idx_clients_unique_email ON public.clients (lower(client_email)) WHERE client_email <> '';

CREATE TABLE IF NOT EXISTS public.coin_orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_code TEXT NOT NULL UNIQUE,
  no_wa TEXT NOT NULL REFERENCES public.clients(no_wa) ON DELETE CASCADE,
  package_id TEXT NOT NULL REFERENCES public.coin_packages(id),
  package_name TEXT NOT NULL,
  package_type TEXT NOT NULL,
  coin_amount INT NOT NULL DEFAULT 0,
  duration_months INT NOT NULL DEFAULT 0,
  amount_idr BIGINT NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'APPROVED', 'REJECTED', 'EXPIRED')),
  expires_at TIMESTAMPTZ NOT NULL DEFAULT (now() + interval '24 hours'),
  processed_at TIMESTAMPTZ,
  processed_by TEXT,
  notes TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_orders_status_created ON public.coin_orders (status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_orders_no_wa_created ON public.coin_orders (no_wa, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_orders_pending_exp ON public.coin_orders (expires_at) WHERE status = 'PENDING';

CREATE TABLE IF NOT EXISTS public.coin_logs (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  no_wa TEXT NOT NULL REFERENCES public.clients(no_wa) ON DELETE CASCADE,
  tipe_mutasi TEXT NOT NULL,
  perubahan_coin INT NOT NULL,
  saldo_setelah INT NOT NULL,
  referensi_kode TEXT NOT NULL DEFAULT '',
  waktu TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_logs_no_wa_waktu ON public.coin_logs (no_wa, waktu DESC);
CREATE INDEX IF NOT EXISTS idx_logs_waktu ON public.coin_logs (waktu DESC);

CREATE TABLE IF NOT EXISTS public.order_push_signals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL,
  order_code TEXT NOT NULL,
  package_name TEXT NOT NULL,
  amount_idr BIGINT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_order_push_signals_created ON public.order_push_signals (created_at DESC);

-- ============================================================================
-- 5. ROW LEVEL SECURITY (RLS) - STRICT DENY BY DEFAULT
-- ============================================================================

ALTER TABLE public.server_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_credentials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_login_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.coin_packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.coin_orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.coin_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_push_signals ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_active_packages" ON public.coin_packages;
CREATE POLICY "public_read_active_packages"
  ON public.coin_packages FOR SELECT
  TO anon, authenticated
  USING (is_active = TRUE);

DROP POLICY IF EXISTS "public_read_order_push_signals" ON public.order_push_signals;
CREATE POLICY "public_read_order_push_signals"
  ON public.order_push_signals FOR SELECT
  TO anon, authenticated
  USING (created_at >= now() - interval '24 hours');

CREATE OR REPLACE FUNCTION public.fn_notify_new_order_signal()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
BEGIN
  IF NEW.status = 'PENDING' THEN
    DELETE FROM public.order_push_signals WHERE created_at < now() - interval '24 hours';
    INSERT INTO public.order_push_signals (order_id, order_code, package_name, amount_idr)
    VALUES (NEW.id, NEW.order_code, NEW.package_name, coalesce(NEW.amount_idr, 0));
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_coin_orders_push_signal ON public.coin_orders;
CREATE TRIGGER trg_coin_orders_push_signal
  AFTER INSERT ON public.coin_orders
  FOR EACH ROW
  EXECUTE FUNCTION public.fn_notify_new_order_signal();

-- ============================================================================
-- 6. INTERNAL SECURITY & CYCLE FUNCTIONS
-- ============================================================================

-- Bersihkan seluruh overload signature lama agar tidak pernah terjadi error PGRST203
DO $$
DECLARE
  v_sig RECORD;
BEGIN
  FOR v_sig IN
    SELECT n.nspname AS schema_name,
           p.proname AS func_name,
           pg_get_function_identity_arguments(p.oid) AS args
    FROM pg_proc p
    JOIN pg_namespace n ON n.oid = p.pronamespace
    WHERE n.nspname = 'public'
      AND p.proname = ANY (ARRAY[
        'fn_normalize_email',
        'fn_verify_admin_token',
        'fn_check_client_integrity',
        'fn_verify_client_device',
        'fn_bind_client_device_if_empty',
        'fn_check_client_email_policy',
        'fn_bind_client_email_if_empty',
        'fn_refresh_client_cycles',
        'fn_compute_package_final_price',
        'rpc_client_get_status',
        'rpc_client_consume_coins',
        'rpc_client_create_order',
        'rpc_client_get_logs',
        'rpc_admin_login',
        'rpc_admin_change_credentials',
        'rpc_admin_get_overview',
        'rpc_admin_get_orders',
        'rpc_admin_approve_order',
        'rpc_admin_reject_order',
        'rpc_admin_expire_stale_orders',
        'rpc_admin_toggle_kill_switch',
        'rpc_admin_update_settings',
        'rpc_admin_manage_package',
        'rpc_admin_toggle_client_block',
        'rpc_admin_set_client_access',
        'rpc_admin_reset_client_device',
        'rpc_admin_reset_client_email',
        'rpc_admin_get_customers',
        'rpc_admin_upsert_customer',
        'rpc_admin_delete_customer',
        'rpc_admin_prune_inactive_customers',
        'rpc_admin_adjust_customer_coins',
        'rpc_admin_set_customer_unlimited',
        'rpc_admin_get_customer_detail',
        'rpc_admin_get_dashboard',
        'rpc_keepalive_ping'
      ])
  LOOP
    EXECUTE format(
      'DROP FUNCTION IF EXISTS %I.%I(%s) CASCADE;',
      v_sig.schema_name,
      v_sig.func_name,
      v_sig.args
    );
  END LOOP;
END $$;

CREATE OR REPLACE FUNCTION public.fn_verify_admin_token(p_token TEXT)
RETURNS TEXT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_hash TEXT;
  v_user TEXT;
BEGIN
  IF p_token IS NOT NULL AND length(p_token) >= 16 THEN
    v_hash := encode(digest(p_token, 'sha256'), 'hex');
    DELETE FROM public.admin_sessions WHERE expires_at <= now();
    SELECT admin_username INTO v_user
    FROM public.admin_sessions
    WHERE token_hash = v_hash AND expires_at > now();
    IF v_user IS NOT NULL THEN
      UPDATE public.admin_sessions
      SET expires_at = now() + interval '365 days'
      WHERE token_hash = v_hash;
    END IF;
  END IF;

  IF v_user IS NULL THEN
    RAISE EXCEPTION 'UNAUTHORIZED_ADMIN_SESSION: Sesi admin tidak valid atau sudah berakhir. Silakan login ulang.';
  END IF;
  RETURN v_user;
END;
$$;

CREATE OR REPLACE FUNCTION public.fn_check_client_integrity(p_no_wa TEXT, p_app_signature TEXT)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_settings public.server_settings%ROWTYPE;
  v_blocked BOOLEAN;
  v_reason TEXT;
BEGIN
  SELECT * INTO v_settings FROM public.server_settings WHERE id = 1;

  -- Catatan: Ketika maintenance_mode aktif, transaksi client TIDAK dihentikan melainkan dibebaskan (0 coin)
  IF v_settings.block_unauthorized_client AND coalesce(p_app_signature, '') <> v_settings.client_app_signature THEN
    RAISE EXCEPTION 'UNAUTHORIZED_CLIENT_BUILD: Aplikasi tidak terotorisasi atau signature integritas tidak valid.';
  END IF;

  IF p_no_wa IS NOT NULL THEN
    SELECT is_blocked, block_reason INTO v_blocked, v_reason
    FROM public.clients WHERE no_wa = p_no_wa;
    IF coalesce(v_blocked, FALSE) THEN
      RAISE EXCEPTION 'CLIENT_BLOCKED: Akun client diblokir (%).', coalesce(nullif(v_reason, ''), 'Hubungi Admin Server');
    END IF;
  END IF;
END;
$$;

CREATE OR REPLACE FUNCTION public.fn_check_client_email_policy(p_no_wa TEXT, p_email TEXT DEFAULT '')
RETURNS TEXT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_email TEXT := public.fn_normalize_email(p_email);
  v_bound_email TEXT;
  v_other_wa TEXT;
BEGIN
  IF v_email IS NULL THEN
    RAISE EXCEPTION 'INVALID_CLIENT_EMAIL: Format alamat email tidak valid.';
  END IF;

  IF p_no_wa IS NULL OR v_email = '' THEN
    RETURN '';
  END IF;

  SELECT client_email INTO v_bound_email
  FROM public.clients
  WHERE no_wa = p_no_wa
  FOR UPDATE;

  IF FOUND AND coalesce(v_bound_email, '') <> '' AND lower(v_bound_email) <> v_email THEN
    RAISE EXCEPTION 'WA_BOUND_TO_OTHER_EMAIL: Nomor HP/WA ini sudah terikat dengan email lain. Gunakan email yang terdaftar atau hubungi Admin Server untuk reset email.';
  END IF;

  SELECT no_wa INTO v_other_wa
  FROM public.clients
  WHERE lower(client_email) = v_email AND no_wa <> p_no_wa
  LIMIT 1;

  IF FOUND THEN
    RAISE EXCEPTION 'EMAIL_ALREADY_BOUND: Email ini sudah terhubung dengan nomor HP/WA lain. Ketentuan: 1 Email hanya untuk 1 Nomor HP/WA.';
  END IF;

  RETURN v_email;
END;
$$;

CREATE OR REPLACE FUNCTION public.fn_bind_client_email_if_empty(p_no_wa TEXT, p_email TEXT DEFAULT '')
RETURNS TEXT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_email TEXT;
  v_bound_email TEXT;
BEGIN
  IF p_no_wa IS NULL THEN
    RETURN '';
  END IF;

  v_email := public.fn_check_client_email_policy(p_no_wa, p_email);

  SELECT client_email INTO v_bound_email
  FROM public.clients
  WHERE no_wa = p_no_wa
  FOR UPDATE;

  IF NOT FOUND THEN
    RETURN '';
  END IF;

  IF coalesce(v_bound_email, '') = '' AND v_email <> '' THEN
    UPDATE public.clients
    SET client_email = v_email,
        email_bound_at = now(),
        updated_at = now()
    WHERE no_wa = p_no_wa;
    RETURN v_email;
  END IF;

  RETURN coalesce(v_bound_email, '');
END;
$$;

CREATE OR REPLACE FUNCTION public.fn_refresh_client_cycles(p_no_wa TEXT)
RETURNS public.clients
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_settings public.server_settings%ROWTYPE;
  v_client public.clients%ROWTYPE;
  v_ym TEXT := public.fn_jakarta_ym();
  v_today DATE := public.fn_jakarta_date();
  v_settle INT;
  v_total INT;
BEGIN
  SELECT * INTO v_settings FROM public.server_settings WHERE id = 1;

  INSERT INTO public.clients (
    no_wa, coin_free, coin_reguler, coin_cadangan,
    free_reset_month, reguler_reset_month, cadangan_reset_at
  )
  VALUES (
    p_no_wa, v_settings.default_free_coins, 0, v_settings.default_cadangan_coins,
    v_ym, v_ym, v_today
  )
  ON CONFLICT (no_wa) DO NOTHING;

  SELECT * INTO v_client FROM public.clients WHERE no_wa = p_no_wa FOR UPDATE;

  IF v_client.free_reset_month <> v_ym THEN
    v_client.coin_free := v_settings.default_free_coins;
    v_client.free_reset_month := v_ym;
    v_total := v_client.coin_free + v_client.coin_reguler + v_client.coin_cadangan;
    INSERT INTO public.coin_logs (no_wa, tipe_mutasi, perubahan_coin, saldo_setelah, referensi_kode)
    VALUES (p_no_wa, 'RESET_BULANAN_FREE', v_settings.default_free_coins, v_total, 'CYCLE-' || v_ym);
  END IF;

  IF v_client.reguler_reset_month <> v_ym THEN
    v_client.reguler_reset_month := v_ym;
    IF v_client.reguler_monthly_quota > 0 THEN
      v_client.coin_reguler := v_client.coin_reguler + v_client.reguler_monthly_quota;
      IF v_client.cadangan_terpakai > 0 THEN
        v_settle := LEAST(v_client.cadangan_terpakai, v_client.coin_reguler);
        v_client.coin_reguler := v_client.coin_reguler - v_settle;
        v_client.cadangan_terpakai := v_client.cadangan_terpakai - v_settle;
        v_client.coin_cadangan := LEAST(v_settings.default_cadangan_coins, v_client.coin_cadangan + v_settle);
        IF v_settle > 0 THEN
          v_total := v_client.coin_free + v_client.coin_reguler + v_client.coin_cadangan;
          INSERT INTO public.coin_logs (no_wa, tipe_mutasi, perubahan_coin, saldo_setelah, referensi_kode)
          VALUES (p_no_wa, 'PELUNASAN_CADANGAN', -v_settle, v_total, 'CYCLE-' || v_ym);
        END IF;
      END IF;
    END IF;
  END IF;

  IF v_today >= (v_client.cadangan_reset_at + interval '3 months')::date THEN
    v_client.coin_cadangan := v_settings.default_cadangan_coins;
    v_client.cadangan_reset_at := v_today;
    v_total := v_client.coin_free + v_client.coin_reguler + v_client.coin_cadangan;
    INSERT INTO public.coin_logs (no_wa, tipe_mutasi, perubahan_coin, saldo_setelah, referensi_kode)
    VALUES (p_no_wa, 'RESET_3BULAN_CADANGAN', v_settings.default_cadangan_coins, v_total, 'QTR-' || v_today::text);
  END IF;

  v_total := v_client.coin_free + v_client.coin_reguler + v_client.coin_cadangan;
  IF v_total > 0 OR (v_client.unlimited_until IS NOT NULL AND v_client.unlimited_until > now()) THEN
    v_client.stop_next_day := FALSE;
    v_client.stop_triggered_date := NULL;
  END IF;

  UPDATE public.clients
  SET
    coin_free = v_client.coin_free,
    coin_reguler = v_client.coin_reguler,
    coin_cadangan = v_client.coin_cadangan,
    cadangan_terpakai = v_client.cadangan_terpakai,
    free_reset_month = v_client.free_reset_month,
    reguler_reset_month = v_client.reguler_reset_month,
    cadangan_reset_at = v_client.cadangan_reset_at,
    stop_next_day = v_client.stop_next_day,
    stop_triggered_date = v_client.stop_triggered_date,
    updated_at = now()
  WHERE no_wa = p_no_wa;

  RETURN v_client;
END;
$$;

-- ============================================================================
-- 7. CLIENT RPCs (HEMAT EGRESS, TRANSAKSI ATOMIK)
-- ============================================================================

CREATE OR REPLACE FUNCTION public.rpc_client_get_status(
  p_no_wa TEXT,
  p_app_signature TEXT DEFAULT '',
  p_device_id TEXT DEFAULT '',
  p_email TEXT DEFAULT ''
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_wa TEXT := public.fn_normalize_wa(p_no_wa);
  v_client public.clients%ROWTYPE;
  v_settings public.server_settings%ROWTYPE;
  v_today DATE := public.fn_jakarta_date();
  v_total INT;
  v_is_unlimited BOOLEAN;
  v_blocked_next_day BOOLEAN;
  v_orders JSONB;
  v_bound_email TEXT;
BEGIN
  IF v_wa IS NULL THEN
    RAISE EXCEPTION 'INVALID_WA_NUMBER: Nomor HP/WA harus diawali 08 (10-14 digit).';
  END IF;

  PERFORM public.fn_check_client_integrity(v_wa, p_app_signature);
  PERFORM public.fn_check_client_email_policy(v_wa, p_email);

  UPDATE public.coin_orders
  SET status = 'EXPIRED', processed_at = now(), notes = 'Kedaluwarsa otomatis (>24 jam)'
  WHERE no_wa = v_wa AND status = 'PENDING' AND expires_at <= now();

  v_client := public.fn_refresh_client_cycles(v_wa);
  v_bound_email := public.fn_bind_client_email_if_empty(v_wa, p_email);
  SELECT * INTO v_settings FROM public.server_settings WHERE id = 1;

  v_total := v_client.coin_free + v_client.coin_reguler + v_client.coin_cadangan;
  v_is_unlimited := (v_client.unlimited_until IS NOT NULL AND v_client.unlimited_until > now());
  v_blocked_next_day := (v_client.stop_next_day AND v_client.stop_triggered_date IS NOT NULL AND v_today > v_client.stop_triggered_date AND NOT v_is_unlimited AND v_total <= 0);

  SELECT coalesce(jsonb_agg(row_to_json(o)), '[]'::jsonb) INTO v_orders
  FROM (
    SELECT id, order_code, package_id, package_name, package_type, coin_amount, duration_months, amount_idr, status, expires_at, created_at
    FROM public.coin_orders
    WHERE no_wa = v_wa
    ORDER BY created_at DESC
    LIMIT 5
  ) o;

  RETURN jsonb_build_object(
    'client', jsonb_build_object(
      'no_wa', v_client.no_wa,
      'customer_name', v_client.customer_name,
      'client_email', v_bound_email,
      'email_bound', (coalesce(v_bound_email, '') <> ''),
      'bebas_device', TRUE,
      'coin_free', v_client.coin_free,
      'coin_reguler', v_client.coin_reguler,
      'coin_cadangan', v_client.coin_cadangan,
      'total_coins', v_total,
      'cadangan_terpakai', v_client.cadangan_terpakai,
      'unlimited_until', v_client.unlimited_until,
      'is_unlimited', v_is_unlimited,
      'stop_next_day', v_client.stop_next_day,
      'stop_triggered_date', v_client.stop_triggered_date,
      'is_blocked_next_day', v_blocked_next_day,
      'low_coin_warning', (NOT v_is_unlimited AND v_total <= 15),
      'used_coin_accumulator', v_client.used_coin_accumulator,
      'server_purchase_units', v_client.server_purchase_units,
      'free_reset_month', v_client.free_reset_month,
      'cadangan_reset_at', v_client.cadangan_reset_at,
      'maintenance_mode', v_settings.maintenance_mode
    ),
    'maintenance_mode', v_settings.maintenance_mode,
    'payment_info', jsonb_build_object(
      'admin_wa', v_settings.admin_wa,
      'bank_name', v_settings.bank_name,
      'bank_account_no', v_settings.bank_account_no,
      'bank_account_name', v_settings.bank_account_name,
      'qr_code_url', v_settings.qr_code_url,
      'default_free_coins', v_settings.default_free_coins,
      'default_cadangan_coins', v_settings.default_cadangan_coins,
      'config_updated_at', v_settings.updated_at
    ),
    'recent_orders', v_orders,
    'server_time_jakarta', to_char(now() AT TIME ZONE 'Asia/Jakarta', 'YYYY-MM-DD HH24:MI:SS')
  );
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_client_consume_coins(
  p_no_wa TEXT,
  p_action_type TEXT,
  p_ref_code TEXT DEFAULT '',
  p_app_signature TEXT DEFAULT '',
  p_device_id TEXT DEFAULT '',
  p_email TEXT DEFAULT ''
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_wa TEXT := public.fn_normalize_wa(p_no_wa);
  v_cost INT;
  v_settings public.server_settings%ROWTYPE;
  v_client public.clients%ROWTYPE;
  v_today DATE := public.fn_jakarta_date();
  v_is_unlimited BOOLEAN;
  v_total INT;
  v_rem INT;
  v_take_free INT := 0;
  v_take_reg INT := 0;
  v_take_cad INT := 0;
  v_new_acc INT;
  v_added_units INT;
BEGIN
  IF v_wa IS NULL THEN
    RAISE EXCEPTION 'INVALID_WA_NUMBER: Nomor HP/WA tidak valid.';
  END IF;

  IF p_action_type = 'TRANSAKSI' THEN
    v_cost := 1;
  ELSIF p_action_type = 'EKSPOR' THEN
    v_cost := 50;
  ELSE
    RAISE EXCEPTION 'INVALID_ACTION_TYPE: Gunakan TRANSAKSI atau EKSPOR.';
  END IF;

  PERFORM public.fn_check_client_integrity(v_wa, p_app_signature);
  PERFORM public.fn_check_client_email_policy(v_wa, p_email);
  SELECT * INTO v_settings FROM public.server_settings WHERE id = 1;
  v_client := public.fn_refresh_client_cycles(v_wa);
  PERFORM public.fn_bind_client_email_if_empty(v_wa, p_email);

  v_is_unlimited := (v_client.unlimited_until IS NOT NULL AND v_client.unlimited_until > now());
  v_total := v_client.coin_free + v_client.coin_reguler + v_client.coin_cadangan;

  -- Jika Maintenance Mode aktif: transaksi client dibebaskan (0 coin) tanpa mengganggu operasional client
  IF v_settings.maintenance_mode THEN
    INSERT INTO public.coin_logs (no_wa, tipe_mutasi, perubahan_coin, saldo_setelah, referensi_kode)
    VALUES (v_wa, 'MAINTENANCE_FREE_' || p_action_type, 0, v_total, coalesce(nullif(p_ref_code, ''), p_action_type));

    RETURN jsonb_build_object(
      'success', TRUE,
      'cost', 0,
      'maintenance_free', TRUE,
      'is_unlimited', v_is_unlimited,
      'total_coins', v_total,
      'added_server_units', 0,
      'server_purchase_units', v_client.server_purchase_units
    );
  END IF;

  IF v_client.stop_next_day AND v_client.stop_triggered_date IS NOT NULL AND v_today > v_client.stop_triggered_date AND NOT v_is_unlimited AND v_total < v_cost THEN
    RAISE EXCEPTION 'NEXT_DAY_STOPPED: Transaksi dihentikan mulai hari berikutnya karena saldo coin habis. Silakan beli paket coin.';
  END IF;

  v_new_acc := v_client.used_coin_accumulator + v_cost;
  v_added_units := floor(v_new_acc / 3);
  v_client.used_coin_accumulator := v_new_acc % 3;
  v_client.server_purchase_units := v_client.server_purchase_units + v_added_units;

  IF v_is_unlimited THEN
    UPDATE public.clients
    SET used_coin_accumulator = v_client.used_coin_accumulator,
        server_purchase_units = v_client.server_purchase_units,
        updated_at = now()
    WHERE no_wa = v_wa;

    INSERT INTO public.coin_logs (no_wa, tipe_mutasi, perubahan_coin, saldo_setelah, referensi_kode)
    VALUES (v_wa, 'UNLIMITED_' || p_action_type, 0, v_total, coalesce(nullif(p_ref_code, ''), p_action_type));

    RETURN jsonb_build_object(
      'success', TRUE,
      'cost', 0,
      'is_unlimited', TRUE,
      'total_coins', v_total,
      'added_server_units', v_added_units,
      'server_purchase_units', v_client.server_purchase_units
    );
  END IF;

  IF v_total < v_cost THEN
    UPDATE public.clients
    SET stop_next_day = TRUE,
        stop_triggered_date = coalesce(stop_triggered_date, v_today),
        updated_at = now()
    WHERE no_wa = v_wa;

    RAISE EXCEPTION 'INSUFFICIENT_COINS: Saldo coin tidak mencukupi (butuh %, sisa %). Transaksi akan dihentikan mulai hari berikutnya bila saldo belum diisi.', v_cost, v_total;
  END IF;

  v_rem := v_cost;
  IF v_client.coin_free > 0 AND v_rem > 0 THEN
    v_take_free := LEAST(v_client.coin_free, v_rem);
    v_client.coin_free := v_client.coin_free - v_take_free;
    v_rem := v_rem - v_take_free;
  END IF;

  IF v_client.coin_reguler > 0 AND v_rem > 0 THEN
    v_take_reg := LEAST(v_client.coin_reguler, v_rem);
    v_client.coin_reguler := v_client.coin_reguler - v_take_reg;
    v_rem := v_rem - v_take_reg;
  END IF;

  IF v_client.coin_cadangan > 0 AND v_rem > 0 THEN
    v_take_cad := LEAST(v_client.coin_cadangan, v_rem);
    v_client.coin_cadangan := v_client.coin_cadangan - v_take_cad;
    v_client.cadangan_terpakai := v_client.cadangan_terpakai + v_take_cad;
    v_rem := v_rem - v_take_cad;
  END IF;

  v_total := v_client.coin_free + v_client.coin_reguler + v_client.coin_cadangan;
  IF v_total = 0 THEN
    v_client.stop_next_day := TRUE;
    v_client.stop_triggered_date := coalesce(v_client.stop_triggered_date, v_today);
  END IF;

  UPDATE public.clients
  SET coin_free = v_client.coin_free,
      coin_reguler = v_client.coin_reguler,
      coin_cadangan = v_client.coin_cadangan,
      cadangan_terpakai = v_client.cadangan_terpakai,
      stop_next_day = v_client.stop_next_day,
      stop_triggered_date = v_client.stop_triggered_date,
      used_coin_accumulator = v_client.used_coin_accumulator,
      server_purchase_units = v_client.server_purchase_units,
      updated_at = now()
  WHERE no_wa = v_wa;

  INSERT INTO public.coin_logs (no_wa, tipe_mutasi, perubahan_coin, saldo_setelah, referensi_kode)
  VALUES (v_wa, p_action_type, -v_cost, v_total, coalesce(nullif(p_ref_code, ''), p_action_type));

  RETURN jsonb_build_object(
    'success', TRUE,
    'cost', v_cost,
    'deducted_free', v_take_free,
    'deducted_reguler', v_take_reg,
    'deducted_cadangan', v_take_cad,
    'coin_free', v_client.coin_free,
    'coin_reguler', v_client.coin_reguler,
    'coin_cadangan', v_client.coin_cadangan,
    'cadangan_terpakai', v_client.cadangan_terpakai,
    'total_coins', v_total,
    'low_coin_warning', (v_total <= 15),
    'stop_next_day', v_client.stop_next_day,
    'added_server_units', v_added_units,
    'server_purchase_units', v_client.server_purchase_units
  );
END;
$$;

CREATE OR REPLACE FUNCTION public.fn_compute_package_final_price(
  p_price_idr BIGINT,
  p_service_fee_percent NUMERIC DEFAULT 0,
  p_tax_percent NUMERIC DEFAULT 0,
  p_discount_percent NUMERIC DEFAULT 0
)
RETURNS BIGINT
LANGUAGE plpgsql
IMMUTABLE
AS $$
DECLARE
  v_base NUMERIC := GREATEST(coalesce(p_price_idr, 0), 0);
  v_disc NUMERIC := LEAST(GREATEST(coalesce(p_discount_percent, 0), 0), 100);
  v_serv NUMERIC := LEAST(GREATEST(coalesce(p_service_fee_percent, 0), 0), 100);
  v_tax  NUMERIC := LEAST(GREATEST(coalesce(p_tax_percent, 0), 0), 100);
  v_disc_amt BIGINT := round(v_base * (v_disc / 100.0))::bigint;
  v_serv_amt BIGINT := round(v_base * (v_serv / 100.0))::bigint;
  v_tax_amt  BIGINT := round(v_base * (v_tax / 100.0))::bigint;
BEGIN
  RETURN GREATEST(0, p_price_idr - v_disc_amt + v_serv_amt + v_tax_amt);
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_client_create_order(
  p_no_wa TEXT,
  p_package_id TEXT,
  p_app_signature TEXT DEFAULT '',
  p_device_id TEXT DEFAULT '',
  p_email TEXT DEFAULT ''
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_wa TEXT := public.fn_normalize_wa(p_no_wa);
  v_pkg public.coin_packages%ROWTYPE;
  v_settings public.server_settings%ROWTYPE;
  v_order_code TEXT;
  v_order_id UUID;
  v_date_str TEXT := to_char(now() AT TIME ZONE 'Asia/Jakarta', 'YYYYMMDD');
  v_rand TEXT;
  v_effective_qr TEXT;
  v_final_amount_idr BIGINT;
BEGIN
  IF v_wa IS NULL THEN
    RAISE EXCEPTION 'INVALID_WA_NUMBER: Nomor HP/WA harus diawali 08.';
  END IF;

  PERFORM public.fn_check_client_integrity(v_wa, p_app_signature);
  PERFORM public.fn_check_client_email_policy(v_wa, p_email);
  PERFORM public.fn_refresh_client_cycles(v_wa);
  PERFORM public.fn_bind_client_email_if_empty(v_wa, p_email);

  SELECT * INTO v_pkg FROM public.coin_packages WHERE id = p_package_id AND is_active = TRUE;
  IF v_pkg.id IS NULL THEN
    RAISE EXCEPTION 'PACKAGE_NOT_FOUND: Paket tidak ditemukan atau nonaktif.';
  END IF;

  SELECT * INTO v_settings FROM public.server_settings WHERE id = 1;
  v_effective_qr := coalesce(nullif(v_pkg.qr_code_url, ''), v_settings.qr_code_url);

  IF v_pkg.package_type = 'NEGO' THEN
    v_final_amount_idr := 0;
  ELSE
    v_final_amount_idr := public.fn_compute_package_final_price(
      v_pkg.price_idr,
      v_pkg.service_fee_percent,
      v_pkg.tax_percent,
      v_pkg.discount_percent
    );
  END IF;

  v_rand := upper(substr(md5(gen_random_uuid()::text), 1, 4));
  v_order_code := 'ORD-' || v_date_str || '-' || v_rand;

  INSERT INTO public.coin_orders (
    order_code, no_wa, package_id, package_name, package_type,
    coin_amount, duration_months, amount_idr, status, expires_at
  )
  VALUES (
    v_order_code, v_wa, v_pkg.id, v_pkg.name, v_pkg.package_type,
    v_pkg.coin_amount, v_pkg.duration_months, v_final_amount_idr, 'PENDING', now() + interval '24 hours'
  )
  RETURNING id INTO v_order_id;

  RETURN jsonb_build_object(
    'order', jsonb_build_object(
      'id', v_order_id,
      'order_code', v_order_code,
      'no_wa', v_wa,
      'package_id', v_pkg.id,
      'package_name', v_pkg.name,
      'package_type', v_pkg.package_type,
      'coin_amount', v_pkg.coin_amount,
      'duration_months', v_pkg.duration_months,
      'amount_idr', v_final_amount_idr,
      'qr_code_url', v_effective_qr,
      'status', 'PENDING',
      'expires_at', now() + interval '24 hours'
    ),
    'payment_info', jsonb_build_object(
      'admin_wa', v_settings.admin_wa,
      'bank_name', v_settings.bank_name,
      'bank_account_no', v_settings.bank_account_no,
      'bank_account_name', v_settings.bank_account_name,
      'qr_code_url', v_effective_qr
    )
  );
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_client_get_logs(
  p_no_wa TEXT,
  p_limit INT DEFAULT 20,
  p_offset INT DEFAULT 0,
  p_app_signature TEXT DEFAULT '',
  p_device_id TEXT DEFAULT '',
  p_email TEXT DEFAULT ''
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_wa TEXT := public.fn_normalize_wa(p_no_wa);
  v_rows JSONB;
BEGIN
  IF v_wa IS NULL THEN
    RAISE EXCEPTION 'INVALID_WA_NUMBER';
  END IF;
  PERFORM public.fn_check_client_integrity(v_wa, p_app_signature);
  PERFORM public.fn_check_client_email_policy(v_wa, p_email);
  PERFORM public.fn_bind_client_email_if_empty(v_wa, p_email);

  SELECT coalesce(jsonb_agg(row_to_json(l)), '[]'::jsonb) INTO v_rows
  FROM (
    SELECT id, tipe_mutasi, perubahan_coin, saldo_setelah, referensi_kode, waktu
    FROM public.coin_logs
    WHERE no_wa = v_wa
    ORDER BY waktu DESC
    LIMIT LEAST(GREATEST(p_limit, 1), 50)
    OFFSET GREATEST(p_offset, 0)
  ) l;

  RETURN v_rows;
END;
$$;

-- ============================================================================
-- 8. ADMIN SERVER RPCs & MANAJEMEN PELANGGAN PROFESIONAL
-- ============================================================================

CREATE OR REPLACE FUNCTION public.rpc_admin_login(
  p_username TEXT,
  p_password TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_cred public.admin_credentials%ROWTYPE;
  v_token TEXT;
  v_hash TEXT;
  v_expires TIMESTAMPTZ := now() + interval '365 days';
BEGIN
  SELECT * INTO v_cred FROM public.admin_credentials WHERE id = 1;

  IF v_cred.username = trim(coalesce(p_username, ''))
     AND crypt(coalesce(p_password, ''), v_cred.password_hash) = v_cred.password_hash THEN
    v_token := encode(gen_random_bytes(32), 'hex');
    v_hash := encode(digest(v_token, 'sha256'), 'hex');
    INSERT INTO public.admin_sessions (token_hash, admin_username, expires_at)
    VALUES (v_hash, v_cred.username, v_expires);

    RETURN jsonb_build_object(
      'token', v_token,
      'username', v_cred.username,
      'expires_at', v_expires
    );
  ELSE
    RAISE EXCEPTION 'INVALID_CREDENTIALS: Username atau password salah.';
  END IF;
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_admin_change_credentials(
  p_admin_token TEXT,
  p_old_password TEXT,
  p_new_username TEXT,
  p_new_password TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_cred public.admin_credentials%ROWTYPE;
BEGIN
  PERFORM public.fn_verify_admin_token(p_admin_token);
  SELECT * INTO v_cred FROM public.admin_credentials WHERE id = 1 FOR UPDATE;

  IF crypt(p_old_password, v_cred.password_hash) <> v_cred.password_hash THEN
    RAISE EXCEPTION 'INVALID_OLD_PASSWORD: Password lama tidak sesuai.';
  END IF;

  IF length(trim(p_new_username)) < 3 OR length(p_new_password) < 6 THEN
    RAISE EXCEPTION 'WEAK_CREDENTIALS: Username minimal 3 karakter dan password minimal 6 karakter.';
  END IF;

  UPDATE public.admin_credentials
  SET username = trim(p_new_username),
      password_hash = crypt(p_new_password, gen_salt('bf', 10)),
      updated_at = now()
  WHERE id = 1;

  RETURN jsonb_build_object('success', TRUE, 'username', trim(p_new_username));
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_admin_get_overview(
  p_admin_token TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_pending_count INT;
  v_total_units INT;
  v_settings public.server_settings%ROWTYPE;
  v_packages JSONB;
  v_clients JSONB;
BEGIN
  PERFORM public.fn_verify_admin_token(p_admin_token);

  UPDATE public.coin_orders
  SET status = 'EXPIRED', processed_at = now(), notes = 'Kedaluwarsa otomatis (>24 jam)'
  WHERE status = 'PENDING' AND expires_at <= now();

  SELECT count(*) INTO v_pending_count FROM public.coin_orders WHERE status = 'PENDING';
  SELECT coalesce(sum(server_purchase_units), 0) INTO v_total_units FROM public.clients;
  SELECT * INTO v_settings FROM public.server_settings WHERE id = 1;

  SELECT coalesce(jsonb_agg(row_to_json(p)), '[]'::jsonb) INTO v_packages
  FROM (SELECT * FROM public.coin_packages ORDER BY sort_order ASC, created_at ASC) p;

  SELECT coalesce(jsonb_agg(row_to_json(c)), '[]'::jsonb) INTO v_clients
  FROM (
    SELECT no_wa, customer_name, customer_notes, client_email, email_bound_at,
           coin_free, coin_reguler, coin_cadangan, cadangan_terpakai,
           unlimited_until, stop_next_day, stop_triggered_date, server_purchase_units, used_coin_accumulator,
           is_blocked, block_reason, updated_at
    FROM public.clients
    ORDER BY updated_at DESC
    LIMIT 20
  ) c;

  RETURN jsonb_build_object(
    'pending_count', v_pending_count,
    'total_server_purchase_units', v_total_units,
    'settings', row_to_json(v_settings),
    'packages', v_packages,
    'clients', v_clients
  );
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_admin_get_orders(
  p_admin_token TEXT,
  p_status TEXT DEFAULT 'ALL',
  p_limit INT DEFAULT 20,
  p_offset INT DEFAULT 0
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_orders JSONB;
  v_pending_count INT;
BEGIN
  PERFORM public.fn_verify_admin_token(p_admin_token);

  UPDATE public.coin_orders
  SET status = 'EXPIRED', processed_at = now(), notes = 'Kedaluwarsa otomatis (>24 jam)'
  WHERE status = 'PENDING' AND expires_at <= now();

  SELECT count(*) INTO v_pending_count FROM public.coin_orders WHERE status = 'PENDING';

  SELECT coalesce(jsonb_agg(row_to_json(o)), '[]'::jsonb) INTO v_orders
  FROM (
    SELECT id, order_code, no_wa, package_id, package_name, package_type,
           coin_amount, duration_months, amount_idr, status, expires_at,
           processed_at, processed_by, notes, created_at
    FROM public.coin_orders
    WHERE (p_status = 'ALL' OR status = p_status)
    ORDER BY created_at DESC
    LIMIT LEAST(GREATEST(p_limit, 1), 50)
    OFFSET GREATEST(p_offset, 0)
  ) o;

  RETURN jsonb_build_object(
    'pending_count', v_pending_count,
    'orders', v_orders
  );
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_admin_approve_order(
  p_admin_token TEXT,
  p_order_id UUID
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_admin TEXT;
  v_order public.coin_orders%ROWTYPE;
  v_client public.clients%ROWTYPE;
  v_settings public.server_settings%ROWTYPE;
  v_settle INT := 0;
  v_total INT;
BEGIN
  v_admin := public.fn_verify_admin_token(p_admin_token);
  SELECT * INTO v_settings FROM public.server_settings WHERE id = 1;

  SELECT * INTO v_order
  FROM public.coin_orders
  WHERE id = p_order_id AND status = 'PENDING'
  FOR UPDATE;

  IF v_order.id IS NULL THEN
    RAISE EXCEPTION 'ORDER_ALREADY_PROCESSED: Order tidak ditemukan atau sudah diproses sebelumnya.';
  END IF;

  IF v_order.expires_at <= now() THEN
    UPDATE public.coin_orders
    SET status = 'EXPIRED', processed_at = now(), processed_by = v_admin
    WHERE id = p_order_id;
    RAISE EXCEPTION 'ORDER_EXPIRED: Order sudah melewati batas waktu 24 jam.';
  END IF;

  v_client := public.fn_refresh_client_cycles(v_order.no_wa);

  IF v_order.package_type = 'COIN' THEN
    v_client.coin_reguler := v_client.coin_reguler + v_order.coin_amount;

    IF v_client.cadangan_terpakai > 0 THEN
      v_settle := LEAST(v_client.cadangan_terpakai, v_client.coin_reguler);
      v_client.coin_reguler := v_client.coin_reguler - v_settle;
      v_client.cadangan_terpakai := v_client.cadangan_terpakai - v_settle;
      v_client.coin_cadangan := LEAST(v_settings.default_cadangan_coins, v_client.coin_cadangan + v_settle);
    END IF;

    UPDATE public.clients
    SET coin_reguler = v_client.coin_reguler,
        cadangan_terpakai = v_client.cadangan_terpakai,
        coin_cadangan = v_client.coin_cadangan,
        stop_next_day = FALSE,
        stop_triggered_date = NULL,
        updated_at = now()
    WHERE no_wa = v_order.no_wa;

    v_total := v_client.coin_free + v_client.coin_reguler + v_client.coin_cadangan;
    INSERT INTO public.coin_logs (no_wa, tipe_mutasi, perubahan_coin, saldo_setelah, referensi_kode)
    VALUES (v_order.no_wa, 'TOPUP_REGULER', v_order.coin_amount, v_total, v_order.order_code);

    IF v_settle > 0 THEN
      INSERT INTO public.coin_logs (no_wa, tipe_mutasi, perubahan_coin, saldo_setelah, referensi_kode)
      VALUES (v_order.no_wa, 'PELUNASAN_CADANGAN', -v_settle, v_total, v_order.order_code);
    END IF;

  ELSIF v_order.package_type IN ('UNLIMITED', 'NEGO') THEN
    v_client.unlimited_until := GREATEST(coalesce(v_client.unlimited_until, now()), now()) + (v_order.duration_months || ' months')::interval;
    UPDATE public.clients
    SET unlimited_until = v_client.unlimited_until,
        stop_next_day = FALSE,
        stop_triggered_date = NULL,
        updated_at = now()
    WHERE no_wa = v_order.no_wa;

    v_total := v_client.coin_free + v_client.coin_reguler + v_client.coin_cadangan;
    INSERT INTO public.coin_logs (no_wa, tipe_mutasi, perubahan_coin, saldo_setelah, referensi_kode)
    VALUES (v_order.no_wa, 'AKTIVASI_UNLIMITED', 0, v_total, v_order.order_code);
  END IF;

  UPDATE public.coin_orders
  SET status = 'APPROVED', processed_at = now(), processed_by = v_admin
  WHERE id = p_order_id AND status = 'PENDING';

  RETURN jsonb_build_object(
    'success', TRUE,
    'order_code', v_order.order_code,
    'no_wa', v_order.no_wa,
    'settled_cadangan', v_settle,
    'package_name', v_order.package_name,
    'package_type', v_order.package_type,
    'coin_amount', v_order.coin_amount,
    'duration_months', v_order.duration_months,
    'total_coins', v_total
  );
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_admin_reject_order(
  p_admin_token TEXT,
  p_order_id UUID,
  p_notes TEXT DEFAULT ''
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_admin TEXT;
  v_updated INT;
BEGIN
  v_admin := public.fn_verify_admin_token(p_admin_token);
  UPDATE public.coin_orders
  SET status = 'REJECTED', processed_at = now(), processed_by = v_admin, notes = coalesce(p_notes, '')
  WHERE id = p_order_id AND status = 'PENDING';

  GET DIAGNOSTICS v_updated = ROW_COUNT;
  IF v_updated = 0 THEN
    RAISE EXCEPTION 'ORDER_ALREADY_PROCESSED';
  END IF;
  RETURN jsonb_build_object('success', TRUE);
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_admin_expire_stale_orders(
  p_admin_token TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_count INT := 0;
BEGIN
  PERFORM public.fn_verify_admin_token(p_admin_token);
  UPDATE public.coin_orders
  SET status = 'EXPIRED', processed_at = now(), notes = 'Kedaluwarsa otomatis (>24 jam)'
  WHERE status = 'PENDING' AND expires_at <= now();
  GET DIAGNOSTICS v_count = ROW_COUNT;
  RETURN jsonb_build_object('success', TRUE, 'expired_count', v_count);
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_admin_toggle_kill_switch(
  p_admin_token TEXT,
  p_maintenance_mode BOOLEAN,
  p_block_unauthorized_client BOOLEAN
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
BEGIN
  PERFORM public.fn_verify_admin_token(p_admin_token);
  UPDATE public.server_settings
  SET maintenance_mode = coalesce(p_maintenance_mode, FALSE),
      block_unauthorized_client = coalesce(p_block_unauthorized_client, FALSE),
      updated_at = now()
  WHERE id = 1;
  RETURN jsonb_build_object(
    'success', TRUE,
    'maintenance_mode', coalesce(p_maintenance_mode, FALSE),
    'block_unauthorized_client', coalesce(p_block_unauthorized_client, FALSE)
  );
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_admin_update_settings(
  p_admin_token TEXT,
  p_admin_wa TEXT,
  p_bank_name TEXT,
  p_bank_account_no TEXT,
  p_bank_account_name TEXT,
  p_qr_code_url TEXT,
  p_default_free_coins INT,
  p_default_cadangan_coins INT,
  p_maintenance_mode BOOLEAN,
  p_block_unauthorized_client BOOLEAN,
  p_client_app_signature TEXT,
  p_server_code TEXT DEFAULT 'SRV-CSH-2026-MAIN'
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_wa TEXT := public.fn_normalize_wa(p_admin_wa);
BEGIN
  PERFORM public.fn_verify_admin_token(p_admin_token);
  IF v_wa IS NULL THEN
    RAISE EXCEPTION 'INVALID_ADMIN_WA: Nomor WhatsApp Admin harus berformat 08xxxxxxxxxx.';
  END IF;
  IF length(coalesce(p_qr_code_url, '')) > 450000 THEN
    RAISE EXCEPTION 'QR_IMAGE_TOO_LARGE: Maksimal ukuran QR Code 300 KB.';
  END IF;

  UPDATE public.server_settings
  SET server_code = coalesce(nullif(trim(p_server_code), ''), 'SRV-CSH-2026-MAIN'),
      admin_wa = v_wa,
      bank_name = trim(p_bank_name),
      bank_account_no = trim(p_bank_account_no),
      bank_account_name = trim(p_bank_account_name),
      qr_code_url = coalesce(p_qr_code_url, ''),
      default_free_coins = GREATEST(p_default_free_coins, 0),
      default_cadangan_coins = GREATEST(p_default_cadangan_coins, 0),
      maintenance_mode = coalesce(p_maintenance_mode, FALSE),
      block_unauthorized_client = coalesce(p_block_unauthorized_client, FALSE),
      client_app_signature = trim(p_client_app_signature),
      updated_at = now()
  WHERE id = 1;

  RETURN jsonb_build_object('success', TRUE, 'synced_at', now());
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_admin_manage_package(
  p_admin_token TEXT,
  p_id TEXT,
  p_name TEXT,
  p_package_type TEXT,
  p_coin_amount INT,
  p_duration_months INT,
  p_price_idr BIGINT,
  p_description TEXT,
  p_qr_code_url TEXT DEFAULT '',
  p_is_active BOOLEAN DEFAULT TRUE,
  p_sort_order INT DEFAULT 10,
  p_service_fee_percent NUMERIC DEFAULT 0,
  p_tax_percent NUMERIC DEFAULT 0,
  p_discount_percent NUMERIC DEFAULT 0,
  p_promo_active BOOLEAN DEFAULT FALSE,
  p_promo_poster_url TEXT DEFAULT '',
  p_promo_interval_minutes INT DEFAULT 0
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
BEGIN
  PERFORM public.fn_verify_admin_token(p_admin_token);
  IF length(coalesce(p_qr_code_url, '')) > 450000 THEN
    RAISE EXCEPTION 'QR_IMAGE_TOO_LARGE: Maksimal ukuran QR Code paket 300 KB.';
  END IF;
  IF length(coalesce(p_promo_poster_url, '')) > 600000 THEN
    RAISE EXCEPTION 'POSTER_IMAGE_TOO_LARGE: Maksimal ukuran Poster Promosi 400 KB.';
  END IF;

  INSERT INTO public.coin_packages (
    id, name, package_type, coin_amount, duration_months, price_idr,
    service_fee_percent, tax_percent, discount_percent, promo_active, promo_poster_url, promo_interval_minutes,
    description, qr_code_url, is_active, sort_order
  )
  VALUES (
    p_id,
    trim(p_name),
    p_package_type,
    GREATEST(p_coin_amount, 0),
    GREATEST(p_duration_months, 0),
    GREATEST(p_price_idr, 0),
    LEAST(GREATEST(coalesce(p_service_fee_percent, 0), 0), 100),
    LEAST(GREATEST(coalesce(p_tax_percent, 0), 0), 100),
    LEAST(GREATEST(coalesce(p_discount_percent, 0), 0), 100),
    coalesce(p_promo_active, FALSE),
    coalesce(p_promo_poster_url, ''),
    GREATEST(coalesce(p_promo_interval_minutes, 0), 0),
    coalesce(p_description, ''),
    coalesce(p_qr_code_url, ''),
    coalesce(p_is_active, TRUE),
    coalesce(p_sort_order, 10)
  )
  ON CONFLICT (id) DO UPDATE
  SET name = EXCLUDED.name,
      package_type = EXCLUDED.package_type,
      coin_amount = EXCLUDED.coin_amount,
      duration_months = EXCLUDED.duration_months,
      price_idr = EXCLUDED.price_idr,
      service_fee_percent = EXCLUDED.service_fee_percent,
      tax_percent = EXCLUDED.tax_percent,
      discount_percent = EXCLUDED.discount_percent,
      promo_active = EXCLUDED.promo_active,
      promo_poster_url = EXCLUDED.promo_poster_url,
      promo_interval_minutes = EXCLUDED.promo_interval_minutes,
      description = EXCLUDED.description,
      qr_code_url = EXCLUDED.qr_code_url,
      is_active = EXCLUDED.is_active,
      sort_order = EXCLUDED.sort_order;

  UPDATE public.server_settings SET updated_at = now() WHERE id = 1;

  RETURN jsonb_build_object('success', TRUE, 'id', p_id, 'synced_at', now());
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_admin_toggle_client_block(
  p_admin_token TEXT,
  p_no_wa TEXT,
  p_is_blocked BOOLEAN,
  p_block_reason TEXT DEFAULT ''
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_wa TEXT := public.fn_normalize_wa(p_no_wa);
BEGIN
  PERFORM public.fn_verify_admin_token(p_admin_token);
  UPDATE public.clients
  SET is_blocked = p_is_blocked,
      block_reason = coalesce(p_block_reason, ''),
      updated_at = now()
  WHERE no_wa = v_wa;

  RETURN jsonb_build_object('success', TRUE, 'no_wa', v_wa, 'is_blocked', p_is_blocked);
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_admin_set_client_access(
  p_admin_token TEXT,
  p_no_wa TEXT,
  p_is_blocked BOOLEAN,
  p_block_reason TEXT DEFAULT ''
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
BEGIN
  RETURN public.rpc_admin_toggle_client_block(p_admin_token, p_no_wa, p_is_blocked, p_block_reason);
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_admin_reset_client_email(
  p_admin_token TEXT,
  p_no_wa TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_admin TEXT := public.fn_verify_admin_token(p_admin_token);
  v_wa TEXT := public.fn_normalize_wa(p_no_wa);
  v_client public.clients%ROWTYPE;
  v_total INT;
BEGIN
  IF v_wa IS NULL THEN
    RAISE EXCEPTION 'INVALID_WA_NUMBER: Nomor HP/WA harus diawali 08.';
  END IF;

  SELECT * INTO v_client FROM public.clients WHERE no_wa = v_wa FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'CUSTOMER_NOT_FOUND: Data pelanggan tidak ditemukan.';
  END IF;

  UPDATE public.clients
  SET client_email = '',
      email_bound_at = NULL,
      updated_at = now()
  WHERE no_wa = v_wa;

  v_total := v_client.coin_free + v_client.coin_reguler + v_client.coin_cadangan;
  INSERT INTO public.coin_logs (no_wa, tipe_mutasi, perubahan_coin, saldo_setelah, referensi_kode)
  VALUES (v_wa, 'ADMIN_RESET_EMAIL', 0, v_total, 'BY-' || v_admin);

  RETURN jsonb_build_object('success', TRUE, 'no_wa', v_wa);
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_admin_get_customers(
  p_admin_token TEXT,
  p_search TEXT DEFAULT '',
  p_filter TEXT DEFAULT 'ALL',
  p_limit INT DEFAULT 20,
  p_offset INT DEFAULT 0
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_q TEXT := lower(trim(coalesce(p_search, '')));
  v_stats JSONB;
  v_rows JSONB;
BEGIN
  PERFORM public.fn_verify_admin_token(p_admin_token);

  SELECT jsonb_build_object(
    'total_customers', count(*),
    'active_unlimited', count(*) FILTER (WHERE unlimited_until IS NOT NULL AND unlimited_until > now()),
    'low_coin_count', count(*) FILTER (WHERE (unlimited_until IS NULL OR unlimited_until <= now()) AND (coin_free + coin_reguler + coin_cadangan) <= 15),
    'blocked_count', count(*) FILTER (WHERE is_blocked = TRUE),
    'total_server_units', coalesce(sum(server_purchase_units), 0)
  ) INTO v_stats
  FROM public.clients;

  SELECT coalesce(jsonb_agg(row_to_json(c)), '[]'::jsonb) INTO v_rows
  FROM (
    SELECT no_wa, customer_name, customer_notes, client_email, email_bound_at,
           coin_free, coin_reguler, coin_cadangan,
           cadangan_terpakai, unlimited_until, stop_next_day, stop_triggered_date,
           server_purchase_units, used_coin_accumulator, is_blocked, block_reason,
           created_at, updated_at
    FROM public.clients
    WHERE (
      v_q = '' OR no_wa ILIKE '%' || v_q || '%' OR lower(customer_name) ILIKE '%' || v_q || '%' OR lower(customer_notes) ILIKE '%' || v_q || '%' OR lower(client_email) ILIKE '%' || v_q || '%'
    )
    AND (
      p_filter = 'ALL'
      OR (p_filter = 'ACTIVE' AND is_blocked = FALSE AND stop_next_day = FALSE)
      OR (p_filter = 'UNLIMITED' AND unlimited_until IS NOT NULL AND unlimited_until > now())
      OR (p_filter = 'LOW_COIN' AND (unlimited_until IS NULL OR unlimited_until <= now()) AND (coin_free + coin_reguler + coin_cadangan) <= 15)
      OR (p_filter = 'STOP_NEXT_DAY' AND stop_next_day = TRUE)
      OR (p_filter = 'BLOCKED' AND is_blocked = TRUE)
    )
    ORDER BY updated_at DESC
    LIMIT LEAST(GREATEST(p_limit, 1), 50)
    OFFSET GREATEST(p_offset, 0)
  ) c;

  RETURN jsonb_build_object('stats', v_stats, 'customers', v_rows);
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_admin_upsert_customer(
  p_admin_token TEXT,
  p_no_wa TEXT,
  p_customer_name TEXT DEFAULT '',
  p_customer_notes TEXT DEFAULT '',
  p_client_email TEXT DEFAULT NULL
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_wa TEXT := public.fn_normalize_wa(p_no_wa);
  v_email TEXT;
  v_other_wa TEXT;
BEGIN
  PERFORM public.fn_verify_admin_token(p_admin_token);
  IF v_wa IS NULL THEN
    RAISE EXCEPTION 'INVALID_WA_NUMBER: Nomor HP/WA harus diawali 08.';
  END IF;

  IF p_client_email IS NOT NULL THEN
    v_email := public.fn_normalize_email(p_client_email);
    IF v_email IS NULL THEN
      RAISE EXCEPTION 'INVALID_CLIENT_EMAIL: Format alamat email tidak valid.';
    END IF;
    IF v_email <> '' THEN
      SELECT no_wa INTO v_other_wa
      FROM public.clients
      WHERE lower(client_email) = v_email AND no_wa <> v_wa
      LIMIT 1;
      IF FOUND THEN
        RAISE EXCEPTION 'EMAIL_ALREADY_BOUND: Email ini sudah terhubung dengan nomor HP/WA lain (%). Ketentuan: 1 Email hanya untuk 1 Nomor HP/WA.', v_other_wa;
      END IF;
    END IF;
  END IF;

  PERFORM public.fn_refresh_client_cycles(v_wa);

  IF p_client_email IS NULL THEN
    UPDATE public.clients
    SET customer_name = trim(coalesce(p_customer_name, '')),
        customer_notes = trim(coalesce(p_customer_notes, '')),
        updated_at = now()
    WHERE no_wa = v_wa;
  ELSE
    UPDATE public.clients
    SET customer_name = trim(coalesce(p_customer_name, '')),
        customer_notes = trim(coalesce(p_customer_notes, '')),
        client_email = v_email,
        email_bound_at = CASE WHEN v_email = '' THEN NULL ELSE coalesce(email_bound_at, now()) END,
        updated_at = now()
    WHERE no_wa = v_wa;
  END IF;

  RETURN jsonb_build_object('success', TRUE, 'no_wa', v_wa);
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_admin_delete_customer(
  p_admin_token TEXT,
  p_no_wa TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_wa TEXT := public.fn_normalize_wa(p_no_wa);
  v_deleted INT := 0;
BEGIN
  PERFORM public.fn_verify_admin_token(p_admin_token);
  IF v_wa IS NULL THEN
    RAISE EXCEPTION 'INVALID_WA_NUMBER: Nomor HP/WA harus diawali 08.';
  END IF;

  DELETE FROM public.order_push_signals
  WHERE order_id IN (SELECT id FROM public.coin_orders WHERE no_wa = v_wa);
  DELETE FROM public.coin_orders WHERE no_wa = v_wa;
  DELETE FROM public.coin_logs WHERE no_wa = v_wa;
  DELETE FROM public.clients WHERE no_wa = v_wa;
  GET DIAGNOSTICS v_deleted = ROW_COUNT;

  IF v_deleted = 0 THEN
    RAISE EXCEPTION 'CUSTOMER_NOT_FOUND: Data pelanggan tidak ditemukan.';
  END IF;

  RETURN jsonb_build_object('success', TRUE, 'no_wa', v_wa);
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_admin_prune_inactive_customers(
  p_admin_token TEXT,
  p_inactive_days INT DEFAULT 30
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_days INT := GREATEST(coalesce(p_inactive_days, 30), 1);
  v_cutoff TIMESTAMPTZ := now() - (v_days || ' days')::interval;
  v_target_was TEXT[] := ARRAY[]::TEXT[];
  v_deleted INT := 0;
BEGIN
  PERFORM public.fn_verify_admin_token(p_admin_token);

  SELECT coalesce(array_agg(c.no_wa), ARRAY[]::TEXT[])
  INTO v_target_was
  FROM public.clients c
  WHERE coalesce(c.created_at, c.updated_at) < v_cutoff
    AND (c.unlimited_until IS NULL OR c.unlimited_until < v_cutoff)
    AND NOT EXISTS (
      SELECT 1 FROM public.coin_orders o
      WHERE o.no_wa = c.no_wa
        AND o.created_at >= v_cutoff
    )
    AND NOT EXISTS (
      SELECT 1 FROM public.coin_logs l
      WHERE l.no_wa = c.no_wa
        AND l.waktu >= v_cutoff
        AND (
          l.tipe_mutasi IN (
            'TRANSAKSI',
            'EKSPOR',
            'TOPUP_REGULER',
            'AKTIVASI_UNLIMITED',
            'ADMIN_AKTIF_UNLIMITED',
            'PELUNASAN_CADANGAN'
          )
          OR l.tipe_mutasi LIKE 'UNLIMITED_%'
          OR l.tipe_mutasi LIKE 'MAINTENANCE_FREE_%'
        )
    );

  IF array_length(v_target_was, 1) IS NOT NULL AND array_length(v_target_was, 1) > 0 THEN
    DELETE FROM public.order_push_signals
    WHERE order_id IN (SELECT id FROM public.coin_orders WHERE no_wa = ANY(v_target_was));
    DELETE FROM public.coin_orders WHERE no_wa = ANY(v_target_was);
    DELETE FROM public.coin_logs WHERE no_wa = ANY(v_target_was);
    DELETE FROM public.clients WHERE no_wa = ANY(v_target_was);
    GET DIAGNOSTICS v_deleted = ROW_COUNT;
  END IF;

  RETURN jsonb_build_object(
    'success', TRUE,
    'deleted_count', v_deleted,
    'deleted_was', to_jsonb(v_target_was),
    'inactive_days', v_days
  );
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_admin_adjust_customer_coins(
  p_admin_token TEXT,
  p_no_wa TEXT,
  p_bucket TEXT, -- 'FREE' | 'REGULER' | 'CADANGAN'
  p_delta INT,
  p_reason TEXT DEFAULT ''
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_admin TEXT := public.fn_verify_admin_token(p_admin_token);
  v_wa TEXT := public.fn_normalize_wa(p_no_wa);
  v_client public.clients%ROWTYPE;
  v_total INT;
BEGIN
  IF v_wa IS NULL THEN
    RAISE EXCEPTION 'INVALID_WA_NUMBER';
  END IF;
  IF p_delta = 0 THEN
    RAISE EXCEPTION 'INVALID_DELTA: Perubahan coin tidak boleh 0.';
  END IF;

  v_client := public.fn_refresh_client_cycles(v_wa);

  IF p_bucket = 'FREE' THEN
    v_client.coin_free := GREATEST(v_client.coin_free + p_delta, 0);
  ELSIF p_bucket = 'REGULER' THEN
    v_client.coin_reguler := GREATEST(v_client.coin_reguler + p_delta, 0);
  ELSIF p_bucket = 'CADANGAN' THEN
    v_client.coin_cadangan := GREATEST(v_client.coin_cadangan + p_delta, 0);
  ELSE
    RAISE EXCEPTION 'INVALID_BUCKET';
  END IF;

  v_total := v_client.coin_free + v_client.coin_reguler + v_client.coin_cadangan;
  IF v_total > 0 THEN
    v_client.stop_next_day := FALSE;
    v_client.stop_triggered_date := NULL;
  END IF;

  UPDATE public.clients
  SET coin_free = v_client.coin_free,
      coin_reguler = v_client.coin_reguler,
      coin_cadangan = v_client.coin_cadangan,
      stop_next_day = v_client.stop_next_day,
      stop_triggered_date = v_client.stop_triggered_date,
      updated_at = now()
  WHERE no_wa = v_wa;

  INSERT INTO public.coin_logs (no_wa, tipe_mutasi, perubahan_coin, saldo_setelah, referensi_kode)
  VALUES (v_wa, 'ADMIN_ADJUST_' || p_bucket, p_delta, v_total, coalesce(nullif(trim(p_reason), ''), 'BY-' || v_admin));

  RETURN jsonb_build_object('success', TRUE, 'total_coins', v_total);
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_admin_set_customer_unlimited(
  p_admin_token TEXT,
  p_no_wa TEXT,
  p_months INT DEFAULT 1,
  p_clear BOOLEAN DEFAULT FALSE
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_admin TEXT := public.fn_verify_admin_token(p_admin_token);
  v_wa TEXT := public.fn_normalize_wa(p_no_wa);
  v_client public.clients%ROWTYPE;
  v_total INT;
BEGIN
  IF v_wa IS NULL THEN
    RAISE EXCEPTION 'INVALID_WA_NUMBER';
  END IF;
  v_client := public.fn_refresh_client_cycles(v_wa);

  IF p_clear THEN
    v_client.unlimited_until := NULL;
  ELSE
    v_client.unlimited_until := GREATEST(coalesce(v_client.unlimited_until, now()), now()) + (GREATEST(p_months, 1) || ' months')::interval;
    v_client.stop_next_day := FALSE;
    v_client.stop_triggered_date := NULL;
  END IF;

  UPDATE public.clients
  SET unlimited_until = v_client.unlimited_until,
      stop_next_day = v_client.stop_next_day,
      stop_triggered_date = v_client.stop_triggered_date,
      updated_at = now()
  WHERE no_wa = v_wa;

  v_total := v_client.coin_free + v_client.coin_reguler + v_client.coin_cadangan;
  INSERT INTO public.coin_logs (no_wa, tipe_mutasi, perubahan_coin, saldo_setelah, referensi_kode)
  VALUES (
    v_wa,
    CASE WHEN p_clear THEN 'ADMIN_CABUT_UNLIMITED' ELSE 'ADMIN_AKTIF_UNLIMITED' END,
    0,
    v_total,
    CASE WHEN p_clear THEN 'BY-' || v_admin ELSE p_months || 'BLN-' || v_admin END
  );

  RETURN jsonb_build_object('success', TRUE, 'unlimited_until', v_client.unlimited_until);
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_admin_get_customer_detail(
  p_admin_token TEXT,
  p_no_wa TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_wa TEXT := public.fn_normalize_wa(p_no_wa);
  v_client public.clients%ROWTYPE;
  v_orders JSONB;
  v_logs JSONB;
BEGIN
  PERFORM public.fn_verify_admin_token(p_admin_token);
  IF v_wa IS NULL THEN
    RAISE EXCEPTION 'INVALID_WA_NUMBER';
  END IF;
  v_client := public.fn_refresh_client_cycles(v_wa);

  SELECT coalesce(jsonb_agg(row_to_json(o)), '[]'::jsonb) INTO v_orders
  FROM (
    SELECT id, order_code, package_name, package_type, coin_amount, duration_months, amount_idr, status, expires_at, created_at
    FROM public.coin_orders WHERE no_wa = v_wa ORDER BY created_at DESC LIMIT 10
  ) o;

  SELECT coalesce(jsonb_agg(row_to_json(l)), '[]'::jsonb) INTO v_logs
  FROM (
    SELECT id, tipe_mutasi, perubahan_coin, saldo_setelah, referensi_kode, waktu
    FROM public.coin_logs WHERE no_wa = v_wa ORDER BY waktu DESC LIMIT 20
  ) l;

  RETURN jsonb_build_object(
    'customer', row_to_json(v_client),
    'orders', v_orders,
    'logs', v_logs
  );
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_admin_get_dashboard(
  p_admin_token TEXT,
  p_include_lists BOOLEAN DEFAULT FALSE
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_cur_week_start DATE := date_trunc('week', (now() AT TIME ZONE 'Asia/Jakarta'))::date;
  v_cur_month_start DATE := date_trunc('month', (now() AT TIME ZONE 'Asia/Jakarta'))::date;
  v_stats JSONB;
  v_weekly JSONB;
  v_monthly JSONB;
  v_clients JSONB := '[]'::jsonb;
  v_orders JSONB := '[]'::jsonb;
BEGIN
  PERFORM public.fn_verify_admin_token(p_admin_token);

  UPDATE public.coin_orders
  SET status = 'EXPIRED', processed_at = now(), notes = 'Kedaluwarsa otomatis (>24 jam)'
  WHERE status = 'PENDING' AND expires_at <= now();

  SELECT jsonb_build_object(
    'total_customers', count(*),
    'active_customers', count(*) FILTER (WHERE NOT is_blocked AND NOT stop_next_day),
    'active_unlimited', count(*) FILTER (WHERE unlimited_until IS NOT NULL AND unlimited_until > now()),
    'low_coin_count', count(*) FILTER (
      WHERE (unlimited_until IS NULL OR unlimited_until <= now())
        AND (coin_free + coin_reguler + coin_cadangan) <= 15
    ),
    'blocked_or_stopped_count', count(*) FILTER (WHERE is_blocked OR stop_next_day),
    'pending_orders_count', (SELECT count(*) FROM public.coin_orders WHERE status = 'PENDING'),
    'approved_orders_count', (SELECT count(*) FROM public.coin_orders WHERE status = 'APPROVED'),
    'approved_revenue_idr', (SELECT coalesce(sum(amount_idr), 0) FROM public.coin_orders WHERE status = 'APPROVED'),
    'total_server_units', coalesce(sum(server_purchase_units), 0)
  ) INTO v_stats
  FROM public.clients;

  SELECT coalesce(jsonb_agg(row_to_json(w) ORDER BY w.week_start ASC), '[]'::jsonb) INTO v_weekly
  FROM (
    SELECT
      to_char(gs.week_start::date, 'YYYY-"W"IW') AS key,
      to_char(gs.week_start::date, 'DD Mon') AS label,
      to_char(gs.week_start::date, 'DD Mon') || ' - ' || to_char((gs.week_start::date + 6), 'DD Mon') AS range_label,
      gs.week_start::date AS week_start,
      count(o.id)::int AS total,
      count(o.id) FILTER (WHERE o.status = 'APPROVED')::int AS approved,
      count(o.id) FILTER (WHERE o.status = 'PENDING')::int AS pending,
      count(o.id) FILTER (WHERE o.status IN ('REJECTED', 'EXPIRED'))::int AS other,
      coalesce(sum(o.amount_idr) FILTER (WHERE o.status = 'APPROVED'), 0)::bigint AS revenue_idr
    FROM generate_series(
      (v_cur_week_start - interval '7 weeks')::timestamp,
      v_cur_week_start::timestamp,
      interval '1 week'
    ) AS gs(week_start)
    LEFT JOIN public.coin_orders o
      ON (o.created_at AT TIME ZONE 'Asia/Jakarta')::date >= gs.week_start::date
     AND (o.created_at AT TIME ZONE 'Asia/Jakarta')::date < (gs.week_start::date + 7)
    GROUP BY gs.week_start::date
  ) w;

  SELECT coalesce(jsonb_agg(row_to_json(m) ORDER BY m.month_start ASC), '[]'::jsonb) INTO v_monthly
  FROM (
    SELECT
      to_char(gs.month_start::date, 'YYYY-MM') AS key,
      to_char(gs.month_start::date, 'Mon YY') AS label,
      trim(to_char(gs.month_start::date, 'Month')) || ' ' || to_char(gs.month_start::date, 'YYYY') AS range_label,
      gs.month_start::date AS month_start,
      count(o.id)::int AS total,
      count(o.id) FILTER (WHERE o.status = 'APPROVED')::int AS approved,
      count(o.id) FILTER (WHERE o.status = 'PENDING')::int AS pending,
      count(o.id) FILTER (WHERE o.status IN ('REJECTED', 'EXPIRED'))::int AS other,
      coalesce(sum(o.amount_idr) FILTER (WHERE o.status = 'APPROVED'), 0)::bigint AS revenue_idr
    FROM generate_series(
      (v_cur_month_start - interval '5 months')::timestamp,
      v_cur_month_start::timestamp,
      interval '1 month'
    ) AS gs(month_start)
    LEFT JOIN public.coin_orders o
      ON date_trunc('month', o.created_at AT TIME ZONE 'Asia/Jakarta')::date = gs.month_start::date
    GROUP BY gs.month_start::date
  ) m;

  IF coalesce(p_include_lists, FALSE) THEN
    SELECT coalesce(jsonb_agg(row_to_json(c)), '[]'::jsonb) INTO v_clients
    FROM (
      SELECT no_wa, customer_name, customer_notes, client_email, email_bound_at,
             coin_free, coin_reguler, coin_cadangan, cadangan_terpakai,
             unlimited_until, stop_next_day, stop_triggered_date, server_purchase_units, used_coin_accumulator,
             is_blocked, block_reason, updated_at
      FROM public.clients
      ORDER BY updated_at DESC
      LIMIT 50
    ) c;

    SELECT coalesce(jsonb_agg(row_to_json(o)), '[]'::jsonb) INTO v_orders
    FROM (
      SELECT id, order_code, no_wa, package_id, package_name, package_type, coin_amount, duration_months,
             amount_idr, status, expires_at, processed_at, processed_by, notes, created_at
      FROM public.coin_orders
      ORDER BY created_at DESC
      LIMIT 50
    ) o;
  END IF;

  RETURN jsonb_build_object(
    'stats', v_stats,
    'weekly_orders', v_weekly,
    'monthly_orders', v_monthly,
    'clients', v_clients,
    'recent_orders', v_orders
  );
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_keepalive_ping()
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_active_packages INT := 0;
  v_total_clients INT := 0;
BEGIN
  SELECT count(*)::int INTO v_active_packages FROM public.coin_packages WHERE is_active = TRUE;
  SELECT count(*)::int INTO v_total_clients FROM public.clients;
  DELETE FROM public.order_push_signals WHERE created_at < now() - interval '24 hours';

  RETURN jsonb_build_object(
    'ok', TRUE,
    'mode', 'supabase',
    'server_time_jakarta', to_char(now() AT TIME ZONE 'Asia/Jakarta', 'YYYY-MM-DD HH24:MI:SS'),
    'active_packages', v_active_packages,
    'total_clients', v_total_clients
  );
END;
$$;

GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON public.coin_packages TO anon, authenticated;
GRANT SELECT ON public.order_push_signals TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_keepalive_ping() TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_client_get_status(TEXT, TEXT, TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_client_consume_coins(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_client_create_order(TEXT, TEXT, TEXT, TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_client_get_logs(TEXT, INT, INT, TEXT, TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_login(TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_change_credentials(TEXT, TEXT, TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_get_overview(TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_get_orders(TEXT, TEXT, INT, INT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_approve_order(TEXT, UUID) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_reject_order(TEXT, UUID, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_expire_stale_orders(TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_toggle_kill_switch(TEXT, BOOLEAN, BOOLEAN) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_update_settings(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, INT, INT, BOOLEAN, BOOLEAN, TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.fn_compute_package_final_price(BIGINT, NUMERIC, NUMERIC, NUMERIC) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_manage_package(TEXT, TEXT, TEXT, TEXT, INT, INT, BIGINT, TEXT, TEXT, BOOLEAN, INT, NUMERIC, NUMERIC, NUMERIC, BOOLEAN, TEXT, INT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_toggle_client_block(TEXT, TEXT, BOOLEAN, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_set_client_access(TEXT, TEXT, BOOLEAN, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_reset_client_email(TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_get_customers(TEXT, TEXT, TEXT, INT, INT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_upsert_customer(TEXT, TEXT, TEXT, TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_delete_customer(TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_prune_inactive_customers(TEXT, INT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_adjust_customer_coins(TEXT, TEXT, TEXT, INT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_set_customer_unlimited(TEXT, TEXT, INT, BOOLEAN) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_get_customer_detail(TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_get_dashboard(TEXT, BOOLEAN) TO anon, authenticated;

DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_publication WHERE pubname = 'supabase_realtime') THEN
    BEGIN
      ALTER PUBLICATION supabase_realtime ADD TABLE public.coin_packages;
    EXCEPTION
      WHEN duplicate_object THEN NULL;
      WHEN OTHERS THEN NULL;
    END;

    BEGIN
      ALTER PUBLICATION supabase_realtime ADD TABLE public.order_push_signals;
    EXCEPTION
      WHEN duplicate_object THEN NULL;
      WHEN OTHERS THEN NULL;
    END;
  END IF;
END $$;

NOTIFY pgrst, 'reload schema';
