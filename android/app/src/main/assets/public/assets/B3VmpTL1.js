import { a as __toESM } from "./IU03mCrw.js";
import { M as BookOpen, O as Copy, T as Lock, b as Smartphone, j as Check } from "./BiIxKq4y.js";
import { b as createLucideIcon, d as isSupabaseReady, v as subscribeSupabaseConfigChange, y as Download } from "./B94sgsYO.js";
import { r as require_react, t as require_jsx_runtime } from "./C-nO3EKH.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Database = createLucideIcon("database", [
	["ellipse", {
		cx: "12",
		cy: "5",
		rx: "9",
		ry: "3",
		key: "msslwz"
	}],
	["path", {
		d: "M3 5V19A9 3 0 0 0 21 19V5",
		key: "1wlel7"
	}],
	["path", {
		d: "M3 12A9 3 0 0 0 21 12",
		key: "mv7ke4"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Workflow = createLucideIcon("workflow", [
	["rect", {
		width: "8",
		height: "8",
		x: "3",
		y: "3",
		rx: "2",
		key: "by2w9f"
	}],
	["path", {
		d: "M7 11v4a2 2 0 0 0 2 2h4",
		key: "xkn7yn"
	}],
	["rect", {
		width: "8",
		height: "8",
		x: "13",
		y: "13",
		rx: "2",
		key: "1cgmvn"
	}]
]);
// supabase/schema.sql?raw
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var schema_default = "-- ============================================================================\n-- COIN SERVER & CLIENT PLATFORM - SUPABASE COMPLETE SCHEMA & ATOMIC RPC SCRIPT\n-- Timezone Acuan: Asia/Jakarta (WIB)\n-- Format Nomor HP/WA: Standar tunggal 08xxxxxxxxxx\n-- Keamanan: pgcrypto bcrypt hashing, Admin Session Token, Rate Limit Login,\n--           RLS Ketat (Zero direct table write from anon), Atomic Row Locking\n-- ============================================================================\n\n-- 1. EXTENSIONS\nCREATE EXTENSION IF NOT EXISTS pgcrypto;\nSET search_path TO public, extensions;\n\n-- 2. HELPER FUNCTIONS (WAKTU ASIA/JAKARTA & NORMALISASI WA 08)\nCREATE OR REPLACE FUNCTION public.fn_jakarta_now()\nRETURNS TIMESTAMPTZ\nLANGUAGE sql\nSTABLE\nAS $$\n  SELECT now();\n$$;\n\nCREATE OR REPLACE FUNCTION public.fn_jakarta_date()\nRETURNS DATE\nLANGUAGE sql\nSTABLE\nAS $$\n  SELECT (now() AT TIME ZONE 'Asia/Jakarta')::date;\n$$;\n\nCREATE OR REPLACE FUNCTION public.fn_jakarta_ym()\nRETURNS TEXT\nLANGUAGE sql\nSTABLE\nAS $$\n  SELECT to_char(now() AT TIME ZONE 'Asia/Jakarta', 'YYYY-MM');\n$$;\n\nCREATE OR REPLACE FUNCTION public.fn_normalize_wa(p_raw TEXT)\nRETURNS TEXT\nLANGUAGE plpgsql\nIMMUTABLE\nAS $$\nDECLARE\n  v_clean TEXT;\nBEGIN\n  IF p_raw IS NULL THEN\n    RETURN NULL;\n  END IF;\n  -- Hapus spasi, tanda +, -, kurung, dan karakter non-angka\n  v_clean := regexp_replace(p_raw, '[^0-9]', '', 'g');\n  IF v_clean = '' THEN\n    RETURN NULL;\n  END IF;\n  -- Konversi awalan 62 atau 8 menjadi 08\n  IF left(v_clean, 2) = '62' THEN\n    v_clean := '0' || substr(v_clean, 3);\n  ELSIF left(v_clean, 1) = '8' THEN\n    v_clean := '0' || v_clean;\n  END IF;\n  -- Validasi standar 08xxxxxxxxxx (10-14 digit)\n  IF left(v_clean, 2) <> '08' OR length(v_clean) < 10 OR length(v_clean) > 14 THEN\n    RETURN NULL;\n  END IF;\n  RETURN v_clean;\nEND;\n$$;\n\nCREATE OR REPLACE FUNCTION public.fn_normalize_email(p_raw TEXT)\nRETURNS TEXT\nLANGUAGE plpgsql\nIMMUTABLE\nAS $$\nDECLARE\n  v_clean TEXT;\nBEGIN\n  v_clean := lower(trim(coalesce(p_raw, '')));\n  IF v_clean = '' THEN\n    RETURN '';\n  END IF;\n  IF length(v_clean) > 160 OR v_clean !~ '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$' THEN\n    RETURN NULL;\n  END IF;\n  RETURN v_clean;\nEND;\n$$;\n\n-- ============================================================================\n-- 3. TABEL KONFIGURASI KECIL (LOW-CHURN, CACHEABLE)\n-- ============================================================================\n\nCREATE TABLE IF NOT EXISTS public.server_settings (\n  id SMALLINT PRIMARY KEY DEFAULT 1 CHECK (id = 1),\n  server_code TEXT NOT NULL DEFAULT 'SRV-CSH-2026-MAIN',\n  admin_wa TEXT NOT NULL DEFAULT '081234567890',\n  bank_name TEXT NOT NULL DEFAULT 'BCA',\n  bank_account_no TEXT NOT NULL DEFAULT '1234567890',\n  bank_account_name TEXT NOT NULL DEFAULT 'PT Coin Server Nusantara',\n  qr_code_url TEXT NOT NULL DEFAULT '',\n  default_free_coins INT NOT NULL DEFAULT 300 CHECK (default_free_coins >= 0),\n  default_cadangan_coins INT NOT NULL DEFAULT 100 CHECK (default_cadangan_coins >= 0),\n  maintenance_mode BOOLEAN NOT NULL DEFAULT FALSE,\n  block_unauthorized_client BOOLEAN NOT NULL DEFAULT FALSE,\n  client_app_signature TEXT NOT NULL DEFAULT 'CS-WEB-APK-2026-SIG',\n  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()\n);\n\nALTER TABLE public.server_settings ADD COLUMN IF NOT EXISTS server_code TEXT NOT NULL DEFAULT 'SRV-CSH-2026-MAIN';\n\nINSERT INTO public.server_settings (id)\nVALUES (1)\nON CONFLICT (id) DO NOTHING;\n\nCREATE TABLE IF NOT EXISTS public.admin_credentials (\n  id SMALLINT PRIMARY KEY DEFAULT 1 CHECK (id = 1),\n  username TEXT NOT NULL UNIQUE,\n  password_hash TEXT NOT NULL,\n  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()\n);\n\n-- Kredensial default: username = 'admin', password = 'admin123' (di-hash bcrypt)\nINSERT INTO public.admin_credentials (id, username, password_hash)\nVALUES (1, 'admin', crypt('admin123', gen_salt('bf', 10)))\nON CONFLICT (id) DO NOTHING;\n\nCREATE TABLE IF NOT EXISTS public.admin_sessions (\n  token_hash TEXT PRIMARY KEY,\n  admin_username TEXT NOT NULL,\n  expires_at TIMESTAMPTZ NOT NULL,\n  created_at TIMESTAMPTZ NOT NULL DEFAULT now()\n);\n\nCREATE TABLE IF NOT EXISTS public.admin_login_attempts (\n  attempt_key TEXT PRIMARY KEY,\n  fail_count INT NOT NULL DEFAULT 0,\n  locked_until TIMESTAMPTZ,\n  last_attempt_at TIMESTAMPTZ NOT NULL DEFAULT now()\n);\n\nCREATE TABLE IF NOT EXISTS public.coin_packages (\n  id TEXT PRIMARY KEY,\n  name TEXT NOT NULL,\n  package_type TEXT NOT NULL CHECK (package_type IN ('COIN', 'UNLIMITED', 'NEGO')),\n  coin_amount INT NOT NULL DEFAULT 0 CHECK (coin_amount >= 0),\n  duration_months INT NOT NULL DEFAULT 0 CHECK (duration_months >= 0),\n  price_idr BIGINT NOT NULL DEFAULT 0 CHECK (price_idr >= 0),\n  service_fee_percent NUMERIC(5,2) NOT NULL DEFAULT 0 CHECK (service_fee_percent >= 0 AND service_fee_percent <= 100),\n  tax_percent NUMERIC(5,2) NOT NULL DEFAULT 0 CHECK (tax_percent >= 0 AND tax_percent <= 100),\n  discount_percent NUMERIC(5,2) NOT NULL DEFAULT 0 CHECK (discount_percent >= 0 AND discount_percent <= 100),\n  promo_active BOOLEAN NOT NULL DEFAULT FALSE,\n  promo_poster_url TEXT NOT NULL DEFAULT '',\n  promo_interval_minutes INT NOT NULL DEFAULT 0 CHECK (promo_interval_minutes >= 0),\n  description TEXT NOT NULL DEFAULT '',\n  qr_code_url TEXT NOT NULL DEFAULT '',\n  is_active BOOLEAN NOT NULL DEFAULT TRUE,\n  sort_order INT NOT NULL DEFAULT 10,\n  created_at TIMESTAMPTZ NOT NULL DEFAULT now()\n);\n\nALTER TABLE public.coin_packages ADD COLUMN IF NOT EXISTS qr_code_url TEXT NOT NULL DEFAULT '';\nALTER TABLE public.coin_packages ADD COLUMN IF NOT EXISTS service_fee_percent NUMERIC(5,2) NOT NULL DEFAULT 0;\nALTER TABLE public.coin_packages ADD COLUMN IF NOT EXISTS tax_percent NUMERIC(5,2) NOT NULL DEFAULT 0;\nALTER TABLE public.coin_packages ADD COLUMN IF NOT EXISTS discount_percent NUMERIC(5,2) NOT NULL DEFAULT 0;\nALTER TABLE public.coin_packages ADD COLUMN IF NOT EXISTS promo_active BOOLEAN NOT NULL DEFAULT FALSE;\nALTER TABLE public.coin_packages ADD COLUMN IF NOT EXISTS promo_poster_url TEXT NOT NULL DEFAULT '';\nALTER TABLE public.coin_packages ADD COLUMN IF NOT EXISTS promo_interval_minutes INT NOT NULL DEFAULT 0;\n\nINSERT INTO public.coin_packages (id, name, package_type, coin_amount, duration_months, price_idr, description, is_active, sort_order)\nVALUES\n  ('pkg-300', 'Paket 300 Coin', 'COIN', 300, 0, 30000, '300 Coin Reguler aktif bulanan tanpa masa hangus', TRUE, 1),\n  ('pkg-600', 'Paket 600 Coin', 'COIN', 600, 0, 50000, '600 Coin Reguler hemat untuk operasional rutin', TRUE, 2),\n  ('pkg-1200', 'Paket 1.200 Coin', 'COIN', 1200, 0, 100000, '1.200 Coin Reguler kapasitas besar dan ekonomis', TRUE, 3),\n  ('pkg-unl-1m', 'Paket 1 Bulan Unlimited Coin', 'UNLIMITED', 0, 1, 45000, 'Transaksi & ekspor tanpa potong saldo selama 1 bulan', TRUE, 4),\n  ('pkg-unl-3m', 'Paket 3 Bulan Unlimited Coin', 'UNLIMITED', 0, 3, 149000, 'Transaksi & ekspor tanpa batas selama 3 bulan penuh', TRUE, 5),\n  ('pkg-unl-1y', 'Paket 1 Tahun Unlimited Coin', 'NEGO', 0, 12, 0, 'Nego langsung via WhatsApp Admin Server. Harga pasti lebih terjangkau dibanding langganan jangka pendek berulang.', TRUE, 6)\nON CONFLICT (id) DO NOTHING;\n\n-- ============================================================================\n-- 4. TABEL BERTUMBUH BESAR (INDEXED UNTUK QUERY CEPAT & HEMAT EGRESS)\n-- ============================================================================\n\nCREATE TABLE IF NOT EXISTS public.clients (\n  no_wa TEXT PRIMARY KEY,\n  customer_name TEXT NOT NULL DEFAULT '',\n  customer_notes TEXT NOT NULL DEFAULT '',\n  coin_free INT NOT NULL DEFAULT 300 CHECK (coin_free >= 0),\n  coin_reguler INT NOT NULL DEFAULT 0 CHECK (coin_reguler >= 0),\n  coin_cadangan INT NOT NULL DEFAULT 100 CHECK (coin_cadangan >= 0),\n  cadangan_terpakai INT NOT NULL DEFAULT 0 CHECK (cadangan_terpakai >= 0),\n  reguler_monthly_quota INT NOT NULL DEFAULT 0 CHECK (reguler_monthly_quota >= 0),\n  free_reset_month TEXT NOT NULL DEFAULT to_char(now() AT TIME ZONE 'Asia/Jakarta', 'YYYY-MM'),\n  reguler_reset_month TEXT NOT NULL DEFAULT to_char(now() AT TIME ZONE 'Asia/Jakarta', 'YYYY-MM'),\n  cadangan_reset_at DATE NOT NULL DEFAULT (now() AT TIME ZONE 'Asia/Jakarta')::date,\n  unlimited_until TIMESTAMPTZ,\n  stop_next_day BOOLEAN NOT NULL DEFAULT FALSE,\n  stop_triggered_date DATE,\n  used_coin_accumulator INT NOT NULL DEFAULT 0 CHECK (used_coin_accumulator >= 0),\n  server_purchase_units INT NOT NULL DEFAULT 0 CHECK (server_purchase_units >= 0),\n  is_blocked BOOLEAN NOT NULL DEFAULT FALSE,\n  block_reason TEXT NOT NULL DEFAULT '',\n  client_email TEXT NOT NULL DEFAULT '',\n  email_bound_at TIMESTAMPTZ,\n  active_device_id TEXT NOT NULL DEFAULT '',\n  device_bound_at TIMESTAMPTZ,\n  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),\n  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()\n);\n\nALTER TABLE public.clients ADD COLUMN IF NOT EXISTS customer_name TEXT NOT NULL DEFAULT '';\nALTER TABLE public.clients ADD COLUMN IF NOT EXISTS customer_notes TEXT NOT NULL DEFAULT '';\nALTER TABLE public.clients ADD COLUMN IF NOT EXISTS client_email TEXT NOT NULL DEFAULT '';\nALTER TABLE public.clients ADD COLUMN IF NOT EXISTS email_bound_at TIMESTAMPTZ;\nALTER TABLE public.clients ADD COLUMN IF NOT EXISTS active_device_id TEXT NOT NULL DEFAULT '';\nALTER TABLE public.clients ADD COLUMN IF NOT EXISTS device_bound_at TIMESTAMPTZ;\n\nCREATE INDEX IF NOT EXISTS idx_clients_blocked ON public.clients (is_blocked);\nCREATE INDEX IF NOT EXISTS idx_clients_updated ON public.clients (updated_at DESC);\nCREATE UNIQUE INDEX IF NOT EXISTS idx_clients_unique_email ON public.clients (lower(client_email)) WHERE client_email <> '';\n\nCREATE TABLE IF NOT EXISTS public.coin_orders (\n  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),\n  order_code TEXT NOT NULL UNIQUE,\n  no_wa TEXT NOT NULL REFERENCES public.clients(no_wa) ON DELETE CASCADE,\n  package_id TEXT NOT NULL REFERENCES public.coin_packages(id),\n  package_name TEXT NOT NULL,\n  package_type TEXT NOT NULL,\n  coin_amount INT NOT NULL DEFAULT 0,\n  duration_months INT NOT NULL DEFAULT 0,\n  amount_idr BIGINT NOT NULL DEFAULT 0,\n  status TEXT NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'APPROVED', 'REJECTED', 'EXPIRED')),\n  expires_at TIMESTAMPTZ NOT NULL DEFAULT (now() + interval '24 hours'),\n  processed_at TIMESTAMPTZ,\n  processed_by TEXT,\n  notes TEXT NOT NULL DEFAULT '',\n  created_at TIMESTAMPTZ NOT NULL DEFAULT now()\n);\n\nCREATE INDEX IF NOT EXISTS idx_orders_status_created ON public.coin_orders (status, created_at DESC);\nCREATE INDEX IF NOT EXISTS idx_orders_no_wa_created ON public.coin_orders (no_wa, created_at DESC);\nCREATE INDEX IF NOT EXISTS idx_orders_pending_exp ON public.coin_orders (expires_at) WHERE status = 'PENDING';\n\nCREATE TABLE IF NOT EXISTS public.coin_logs (\n  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  no_wa TEXT NOT NULL REFERENCES public.clients(no_wa) ON DELETE CASCADE,\n  tipe_mutasi TEXT NOT NULL,\n  perubahan_coin INT NOT NULL,\n  saldo_setelah INT NOT NULL,\n  referensi_kode TEXT NOT NULL DEFAULT '',\n  waktu TIMESTAMPTZ NOT NULL DEFAULT now()\n);\n\nCREATE INDEX IF NOT EXISTS idx_logs_no_wa_waktu ON public.coin_logs (no_wa, waktu DESC);\nCREATE INDEX IF NOT EXISTS idx_logs_waktu ON public.coin_logs (waktu DESC);\n\nCREATE TABLE IF NOT EXISTS public.order_push_signals (\n  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),\n  order_id UUID NOT NULL,\n  order_code TEXT NOT NULL,\n  package_name TEXT NOT NULL,\n  amount_idr BIGINT NOT NULL DEFAULT 0,\n  created_at TIMESTAMPTZ NOT NULL DEFAULT now()\n);\n\nCREATE INDEX IF NOT EXISTS idx_order_push_signals_created ON public.order_push_signals (created_at DESC);\n\n-- ============================================================================\n-- 5. ROW LEVEL SECURITY (RLS) - STRICT DENY BY DEFAULT\n-- ============================================================================\n\nALTER TABLE public.server_settings ENABLE ROW LEVEL SECURITY;\nALTER TABLE public.admin_credentials ENABLE ROW LEVEL SECURITY;\nALTER TABLE public.admin_sessions ENABLE ROW LEVEL SECURITY;\nALTER TABLE public.admin_login_attempts ENABLE ROW LEVEL SECURITY;\nALTER TABLE public.coin_packages ENABLE ROW LEVEL SECURITY;\nALTER TABLE public.clients ENABLE ROW LEVEL SECURITY;\nALTER TABLE public.coin_orders ENABLE ROW LEVEL SECURITY;\nALTER TABLE public.coin_logs ENABLE ROW LEVEL SECURITY;\nALTER TABLE public.order_push_signals ENABLE ROW LEVEL SECURITY;\n\nDROP POLICY IF EXISTS \"public_read_active_packages\" ON public.coin_packages;\nCREATE POLICY \"public_read_active_packages\"\n  ON public.coin_packages FOR SELECT\n  TO anon, authenticated\n  USING (is_active = TRUE);\n\nDROP POLICY IF EXISTS \"public_read_order_push_signals\" ON public.order_push_signals;\nCREATE POLICY \"public_read_order_push_signals\"\n  ON public.order_push_signals FOR SELECT\n  TO anon, authenticated\n  USING (created_at >= now() - interval '24 hours');\n\nCREATE OR REPLACE FUNCTION public.fn_notify_new_order_signal()\nRETURNS TRIGGER\nLANGUAGE plpgsql\nSECURITY DEFINER\nSET search_path = public, extensions\nAS $$\nBEGIN\n  IF NEW.status = 'PENDING' THEN\n    DELETE FROM public.order_push_signals WHERE created_at < now() - interval '24 hours';\n    INSERT INTO public.order_push_signals (order_id, order_code, package_name, amount_idr)\n    VALUES (NEW.id, NEW.order_code, NEW.package_name, coalesce(NEW.amount_idr, 0));\n  END IF;\n  RETURN NEW;\nEND;\n$$;\n\nDROP TRIGGER IF EXISTS trg_coin_orders_push_signal ON public.coin_orders;\nCREATE TRIGGER trg_coin_orders_push_signal\n  AFTER INSERT ON public.coin_orders\n  FOR EACH ROW\n  EXECUTE FUNCTION public.fn_notify_new_order_signal();\n\n-- ============================================================================\n-- 6. INTERNAL SECURITY & CYCLE FUNCTIONS\n-- ============================================================================\n\n-- Bersihkan seluruh overload signature lama agar tidak pernah terjadi error PGRST203\nDO $$\nDECLARE\n  v_sig RECORD;\nBEGIN\n  FOR v_sig IN\n    SELECT n.nspname AS schema_name,\n           p.proname AS func_name,\n           pg_get_function_identity_arguments(p.oid) AS args\n    FROM pg_proc p\n    JOIN pg_namespace n ON n.oid = p.pronamespace\n    WHERE n.nspname = 'public'\n      AND p.proname = ANY (ARRAY[\n        'fn_normalize_email',\n        'fn_verify_admin_token',\n        'fn_check_client_integrity',\n        'fn_verify_client_device',\n        'fn_bind_client_device_if_empty',\n        'fn_check_client_email_policy',\n        'fn_bind_client_email_if_empty',\n        'fn_refresh_client_cycles',\n        'fn_compute_package_final_price',\n        'rpc_client_get_status',\n        'rpc_client_consume_coins',\n        'rpc_client_create_order',\n        'rpc_client_get_logs',\n        'rpc_admin_login',\n        'rpc_admin_change_credentials',\n        'rpc_admin_get_overview',\n        'rpc_admin_get_orders',\n        'rpc_admin_approve_order',\n        'rpc_admin_reject_order',\n        'rpc_admin_expire_stale_orders',\n        'rpc_admin_toggle_kill_switch',\n        'rpc_admin_update_settings',\n        'rpc_admin_manage_package',\n        'rpc_admin_toggle_client_block',\n        'rpc_admin_set_client_access',\n        'rpc_admin_reset_client_device',\n        'rpc_admin_reset_client_email',\n        'rpc_admin_get_customers',\n        'rpc_admin_upsert_customer',\n        'rpc_admin_delete_customer',\n        'rpc_admin_prune_inactive_customers',\n        'rpc_admin_adjust_customer_coins',\n        'rpc_admin_set_customer_unlimited',\n        'rpc_admin_get_customer_detail',\n        'rpc_admin_get_dashboard',\n        'rpc_keepalive_ping'\n      ])\n  LOOP\n    EXECUTE format(\n      'DROP FUNCTION IF EXISTS %I.%I(%s) CASCADE;',\n      v_sig.schema_name,\n      v_sig.func_name,\n      v_sig.args\n    );\n  END LOOP;\nEND $$;\n\nCREATE OR REPLACE FUNCTION public.fn_verify_admin_token(p_token TEXT)\nRETURNS TEXT\nLANGUAGE plpgsql\nSECURITY DEFINER\nSET search_path = public, extensions\nAS $$\nDECLARE\n  v_hash TEXT;\n  v_user TEXT;\nBEGIN\n  IF p_token IS NOT NULL AND length(p_token) >= 16 THEN\n    v_hash := encode(digest(p_token, 'sha256'), 'hex');\n    DELETE FROM public.admin_sessions WHERE expires_at <= now();\n    SELECT admin_username INTO v_user\n    FROM public.admin_sessions\n    WHERE token_hash = v_hash AND expires_at > now();\n    IF v_user IS NOT NULL THEN\n      UPDATE public.admin_sessions\n      SET expires_at = now() + interval '365 days'\n      WHERE token_hash = v_hash;\n    END IF;\n  END IF;\n\n  IF v_user IS NULL THEN\n    RAISE EXCEPTION 'UNAUTHORIZED_ADMIN_SESSION: Sesi admin tidak valid atau sudah berakhir. Silakan login ulang.';\n  END IF;\n  RETURN v_user;\nEND;\n$$;\n\nCREATE OR REPLACE FUNCTION public.fn_check_client_integrity(p_no_wa TEXT, p_app_signature TEXT)\nRETURNS VOID\nLANGUAGE plpgsql\nSECURITY DEFINER\nSET search_path = public, extensions\nAS $$\nDECLARE\n  v_settings public.server_settings%ROWTYPE;\n  v_blocked BOOLEAN;\n  v_reason TEXT;\nBEGIN\n  SELECT * INTO v_settings FROM public.server_settings WHERE id = 1;\n\n  -- Catatan: Ketika maintenance_mode aktif, transaksi client TIDAK dihentikan melainkan dibebaskan (0 coin)\n  IF v_settings.block_unauthorized_client AND coalesce(p_app_signature, '') <> v_settings.client_app_signature THEN\n    RAISE EXCEPTION 'UNAUTHORIZED_CLIENT_BUILD: Aplikasi tidak terotorisasi atau signature integritas tidak valid.';\n  END IF;\n\n  IF p_no_wa IS NOT NULL THEN\n    SELECT is_blocked, block_reason INTO v_blocked, v_reason\n    FROM public.clients WHERE no_wa = p_no_wa;\n    IF coalesce(v_blocked, FALSE) THEN\n      RAISE EXCEPTION 'CLIENT_BLOCKED: Akun client diblokir (%).', coalesce(nullif(v_reason, ''), 'Hubungi Admin Server');\n    END IF;\n  END IF;\nEND;\n$$;\n\nCREATE OR REPLACE FUNCTION public.fn_check_client_email_policy(p_no_wa TEXT, p_email TEXT DEFAULT '')\nRETURNS TEXT\nLANGUAGE plpgsql\nSECURITY DEFINER\nSET search_path = public, extensions\nAS $$\nDECLARE\n  v_email TEXT := public.fn_normalize_email(p_email);\n  v_bound_email TEXT;\n  v_other_wa TEXT;\nBEGIN\n  IF v_email IS NULL THEN\n    RAISE EXCEPTION 'INVALID_CLIENT_EMAIL: Format alamat email tidak valid.';\n  END IF;\n\n  IF p_no_wa IS NULL OR v_email = '' THEN\n    RETURN '';\n  END IF;\n\n  SELECT client_email INTO v_bound_email\n  FROM public.clients\n  WHERE no_wa = p_no_wa\n  FOR UPDATE;\n\n  IF FOUND AND coalesce(v_bound_email, '') <> '' AND lower(v_bound_email) <> v_email THEN\n    RAISE EXCEPTION 'WA_BOUND_TO_OTHER_EMAIL: Nomor HP/WA ini sudah terikat dengan email lain. Gunakan email yang terdaftar atau hubungi Admin Server untuk reset email.';\n  END IF;\n\n  SELECT no_wa INTO v_other_wa\n  FROM public.clients\n  WHERE lower(client_email) = v_email AND no_wa <> p_no_wa\n  LIMIT 1;\n\n  IF FOUND THEN\n    RAISE EXCEPTION 'EMAIL_ALREADY_BOUND: Email ini sudah terhubung dengan nomor HP/WA lain. Ketentuan: 1 Email hanya untuk 1 Nomor HP/WA.';\n  END IF;\n\n  RETURN v_email;\nEND;\n$$;\n\nCREATE OR REPLACE FUNCTION public.fn_bind_client_email_if_empty(p_no_wa TEXT, p_email TEXT DEFAULT '')\nRETURNS TEXT\nLANGUAGE plpgsql\nSECURITY DEFINER\nSET search_path = public, extensions\nAS $$\nDECLARE\n  v_email TEXT;\n  v_bound_email TEXT;\nBEGIN\n  IF p_no_wa IS NULL THEN\n    RETURN '';\n  END IF;\n\n  v_email := public.fn_check_client_email_policy(p_no_wa, p_email);\n\n  SELECT client_email INTO v_bound_email\n  FROM public.clients\n  WHERE no_wa = p_no_wa\n  FOR UPDATE;\n\n  IF NOT FOUND THEN\n    RETURN '';\n  END IF;\n\n  IF coalesce(v_bound_email, '') = '' AND v_email <> '' THEN\n    UPDATE public.clients\n    SET client_email = v_email,\n        email_bound_at = now(),\n        updated_at = now()\n    WHERE no_wa = p_no_wa;\n    RETURN v_email;\n  END IF;\n\n  RETURN coalesce(v_bound_email, '');\nEND;\n$$;\n\nCREATE OR REPLACE FUNCTION public.fn_refresh_client_cycles(p_no_wa TEXT)\nRETURNS public.clients\nLANGUAGE plpgsql\nSECURITY DEFINER\nSET search_path = public, extensions\nAS $$\nDECLARE\n  v_settings public.server_settings%ROWTYPE;\n  v_client public.clients%ROWTYPE;\n  v_ym TEXT := public.fn_jakarta_ym();\n  v_today DATE := public.fn_jakarta_date();\n  v_settle INT;\n  v_total INT;\nBEGIN\n  SELECT * INTO v_settings FROM public.server_settings WHERE id = 1;\n\n  INSERT INTO public.clients (\n    no_wa, coin_free, coin_reguler, coin_cadangan,\n    free_reset_month, reguler_reset_month, cadangan_reset_at\n  )\n  VALUES (\n    p_no_wa, v_settings.default_free_coins, 0, v_settings.default_cadangan_coins,\n    v_ym, v_ym, v_today\n  )\n  ON CONFLICT (no_wa) DO NOTHING;\n\n  SELECT * INTO v_client FROM public.clients WHERE no_wa = p_no_wa FOR UPDATE;\n\n  IF v_client.free_reset_month <> v_ym THEN\n    v_client.coin_free := v_settings.default_free_coins;\n    v_client.free_reset_month := v_ym;\n    v_total := v_client.coin_free + v_client.coin_reguler + v_client.coin_cadangan;\n    INSERT INTO public.coin_logs (no_wa, tipe_mutasi, perubahan_coin, saldo_setelah, referensi_kode)\n    VALUES (p_no_wa, 'RESET_BULANAN_FREE', v_settings.default_free_coins, v_total, 'CYCLE-' || v_ym);\n  END IF;\n\n  IF v_client.reguler_reset_month <> v_ym THEN\n    v_client.reguler_reset_month := v_ym;\n    IF v_client.reguler_monthly_quota > 0 THEN\n      v_client.coin_reguler := v_client.coin_reguler + v_client.reguler_monthly_quota;\n      IF v_client.cadangan_terpakai > 0 THEN\n        v_settle := LEAST(v_client.cadangan_terpakai, v_client.coin_reguler);\n        v_client.coin_reguler := v_client.coin_reguler - v_settle;\n        v_client.cadangan_terpakai := v_client.cadangan_terpakai - v_settle;\n        v_client.coin_cadangan := LEAST(v_settings.default_cadangan_coins, v_client.coin_cadangan + v_settle);\n        IF v_settle > 0 THEN\n          v_total := v_client.coin_free + v_client.coin_reguler + v_client.coin_cadangan;\n          INSERT INTO public.coin_logs (no_wa, tipe_mutasi, perubahan_coin, saldo_setelah, referensi_kode)\n          VALUES (p_no_wa, 'PELUNASAN_CADANGAN', -v_settle, v_total, 'CYCLE-' || v_ym);\n        END IF;\n      END IF;\n    END IF;\n  END IF;\n\n  IF v_today >= (v_client.cadangan_reset_at + interval '3 months')::date THEN\n    v_client.coin_cadangan := v_settings.default_cadangan_coins;\n    v_client.cadangan_reset_at := v_today;\n    v_total := v_client.coin_free + v_client.coin_reguler + v_client.coin_cadangan;\n    INSERT INTO public.coin_logs (no_wa, tipe_mutasi, perubahan_coin, saldo_setelah, referensi_kode)\n    VALUES (p_no_wa, 'RESET_3BULAN_CADANGAN', v_settings.default_cadangan_coins, v_total, 'QTR-' || v_today::text);\n  END IF;\n\n  v_total := v_client.coin_free + v_client.coin_reguler + v_client.coin_cadangan;\n  IF v_total > 0 OR (v_client.unlimited_until IS NOT NULL AND v_client.unlimited_until > now()) THEN\n    v_client.stop_next_day := FALSE;\n    v_client.stop_triggered_date := NULL;\n  END IF;\n\n  UPDATE public.clients\n  SET\n    coin_free = v_client.coin_free,\n    coin_reguler = v_client.coin_reguler,\n    coin_cadangan = v_client.coin_cadangan,\n    cadangan_terpakai = v_client.cadangan_terpakai,\n    free_reset_month = v_client.free_reset_month,\n    reguler_reset_month = v_client.reguler_reset_month,\n    cadangan_reset_at = v_client.cadangan_reset_at,\n    stop_next_day = v_client.stop_next_day,\n    stop_triggered_date = v_client.stop_triggered_date,\n    updated_at = now()\n  WHERE no_wa = p_no_wa;\n\n  RETURN v_client;\nEND;\n$$;\n\n-- ============================================================================\n-- 7. CLIENT RPCs (HEMAT EGRESS, TRANSAKSI ATOMIK)\n-- ============================================================================\n\nCREATE OR REPLACE FUNCTION public.rpc_client_get_status(\n  p_no_wa TEXT,\n  p_app_signature TEXT DEFAULT '',\n  p_device_id TEXT DEFAULT '',\n  p_email TEXT DEFAULT ''\n)\nRETURNS JSONB\nLANGUAGE plpgsql\nSECURITY DEFINER\nSET search_path = public, extensions\nAS $$\nDECLARE\n  v_wa TEXT := public.fn_normalize_wa(p_no_wa);\n  v_client public.clients%ROWTYPE;\n  v_settings public.server_settings%ROWTYPE;\n  v_today DATE := public.fn_jakarta_date();\n  v_total INT;\n  v_is_unlimited BOOLEAN;\n  v_blocked_next_day BOOLEAN;\n  v_orders JSONB;\n  v_bound_email TEXT;\nBEGIN\n  IF v_wa IS NULL THEN\n    RAISE EXCEPTION 'INVALID_WA_NUMBER: Nomor HP/WA harus diawali 08 (10-14 digit).';\n  END IF;\n\n  PERFORM public.fn_check_client_integrity(v_wa, p_app_signature);\n  PERFORM public.fn_check_client_email_policy(v_wa, p_email);\n\n  UPDATE public.coin_orders\n  SET status = 'EXPIRED', processed_at = now(), notes = 'Kedaluwarsa otomatis (>24 jam)'\n  WHERE no_wa = v_wa AND status = 'PENDING' AND expires_at <= now();\n\n  v_client := public.fn_refresh_client_cycles(v_wa);\n  v_bound_email := public.fn_bind_client_email_if_empty(v_wa, p_email);\n  SELECT * INTO v_settings FROM public.server_settings WHERE id = 1;\n\n  v_total := v_client.coin_free + v_client.coin_reguler + v_client.coin_cadangan;\n  v_is_unlimited := (v_client.unlimited_until IS NOT NULL AND v_client.unlimited_until > now());\n  v_blocked_next_day := (v_client.stop_next_day AND v_client.stop_triggered_date IS NOT NULL AND v_today > v_client.stop_triggered_date AND NOT v_is_unlimited AND v_total <= 0);\n\n  SELECT coalesce(jsonb_agg(row_to_json(o)), '[]'::jsonb) INTO v_orders\n  FROM (\n    SELECT id, order_code, package_id, package_name, package_type, coin_amount, duration_months, amount_idr, status, expires_at, created_at\n    FROM public.coin_orders\n    WHERE no_wa = v_wa\n    ORDER BY created_at DESC\n    LIMIT 5\n  ) o;\n\n  RETURN jsonb_build_object(\n    'client', jsonb_build_object(\n      'no_wa', v_client.no_wa,\n      'customer_name', v_client.customer_name,\n      'client_email', v_bound_email,\n      'email_bound', (coalesce(v_bound_email, '') <> ''),\n      'bebas_device', TRUE,\n      'coin_free', v_client.coin_free,\n      'coin_reguler', v_client.coin_reguler,\n      'coin_cadangan', v_client.coin_cadangan,\n      'total_coins', v_total,\n      'cadangan_terpakai', v_client.cadangan_terpakai,\n      'unlimited_until', v_client.unlimited_until,\n      'is_unlimited', v_is_unlimited,\n      'stop_next_day', v_client.stop_next_day,\n      'stop_triggered_date', v_client.stop_triggered_date,\n      'is_blocked_next_day', v_blocked_next_day,\n      'low_coin_warning', (NOT v_is_unlimited AND v_total <= 15),\n      'used_coin_accumulator', v_client.used_coin_accumulator,\n      'server_purchase_units', v_client.server_purchase_units,\n      'free_reset_month', v_client.free_reset_month,\n      'cadangan_reset_at', v_client.cadangan_reset_at,\n      'maintenance_mode', v_settings.maintenance_mode\n    ),\n    'maintenance_mode', v_settings.maintenance_mode,\n    'payment_info', jsonb_build_object(\n      'admin_wa', v_settings.admin_wa,\n      'bank_name', v_settings.bank_name,\n      'bank_account_no', v_settings.bank_account_no,\n      'bank_account_name', v_settings.bank_account_name,\n      'qr_code_url', v_settings.qr_code_url,\n      'default_free_coins', v_settings.default_free_coins,\n      'default_cadangan_coins', v_settings.default_cadangan_coins,\n      'config_updated_at', v_settings.updated_at\n    ),\n    'recent_orders', v_orders,\n    'server_time_jakarta', to_char(now() AT TIME ZONE 'Asia/Jakarta', 'YYYY-MM-DD HH24:MI:SS')\n  );\nEND;\n$$;\n\nCREATE OR REPLACE FUNCTION public.rpc_client_consume_coins(\n  p_no_wa TEXT,\n  p_action_type TEXT,\n  p_ref_code TEXT DEFAULT '',\n  p_app_signature TEXT DEFAULT '',\n  p_device_id TEXT DEFAULT '',\n  p_email TEXT DEFAULT ''\n)\nRETURNS JSONB\nLANGUAGE plpgsql\nSECURITY DEFINER\nSET search_path = public, extensions\nAS $$\nDECLARE\n  v_wa TEXT := public.fn_normalize_wa(p_no_wa);\n  v_cost INT;\n  v_settings public.server_settings%ROWTYPE;\n  v_client public.clients%ROWTYPE;\n  v_today DATE := public.fn_jakarta_date();\n  v_is_unlimited BOOLEAN;\n  v_total INT;\n  v_rem INT;\n  v_take_free INT := 0;\n  v_take_reg INT := 0;\n  v_take_cad INT := 0;\n  v_new_acc INT;\n  v_added_units INT;\nBEGIN\n  IF v_wa IS NULL THEN\n    RAISE EXCEPTION 'INVALID_WA_NUMBER: Nomor HP/WA tidak valid.';\n  END IF;\n\n  IF p_action_type = 'TRANSAKSI' THEN\n    v_cost := 1;\n  ELSIF p_action_type = 'EKSPOR' THEN\n    v_cost := 50;\n  ELSE\n    RAISE EXCEPTION 'INVALID_ACTION_TYPE: Gunakan TRANSAKSI atau EKSPOR.';\n  END IF;\n\n  PERFORM public.fn_check_client_integrity(v_wa, p_app_signature);\n  PERFORM public.fn_check_client_email_policy(v_wa, p_email);\n  SELECT * INTO v_settings FROM public.server_settings WHERE id = 1;\n  v_client := public.fn_refresh_client_cycles(v_wa);\n  PERFORM public.fn_bind_client_email_if_empty(v_wa, p_email);\n\n  v_is_unlimited := (v_client.unlimited_until IS NOT NULL AND v_client.unlimited_until > now());\n  v_total := v_client.coin_free + v_client.coin_reguler + v_client.coin_cadangan;\n\n  -- Jika Maintenance Mode aktif: transaksi client dibebaskan (0 coin) tanpa mengganggu operasional client\n  IF v_settings.maintenance_mode THEN\n    INSERT INTO public.coin_logs (no_wa, tipe_mutasi, perubahan_coin, saldo_setelah, referensi_kode)\n    VALUES (v_wa, 'MAINTENANCE_FREE_' || p_action_type, 0, v_total, coalesce(nullif(p_ref_code, ''), p_action_type));\n\n    RETURN jsonb_build_object(\n      'success', TRUE,\n      'cost', 0,\n      'maintenance_free', TRUE,\n      'is_unlimited', v_is_unlimited,\n      'total_coins', v_total,\n      'added_server_units', 0,\n      'server_purchase_units', v_client.server_purchase_units\n    );\n  END IF;\n\n  IF v_client.stop_next_day AND v_client.stop_triggered_date IS NOT NULL AND v_today > v_client.stop_triggered_date AND NOT v_is_unlimited AND v_total < v_cost THEN\n    RAISE EXCEPTION 'NEXT_DAY_STOPPED: Transaksi dihentikan mulai hari berikutnya karena saldo coin habis. Silakan beli paket coin.';\n  END IF;\n\n  v_new_acc := v_client.used_coin_accumulator + v_cost;\n  v_added_units := floor(v_new_acc / 3);\n  v_client.used_coin_accumulator := v_new_acc % 3;\n  v_client.server_purchase_units := v_client.server_purchase_units + v_added_units;\n\n  IF v_is_unlimited THEN\n    UPDATE public.clients\n    SET used_coin_accumulator = v_client.used_coin_accumulator,\n        server_purchase_units = v_client.server_purchase_units,\n        updated_at = now()\n    WHERE no_wa = v_wa;\n\n    INSERT INTO public.coin_logs (no_wa, tipe_mutasi, perubahan_coin, saldo_setelah, referensi_kode)\n    VALUES (v_wa, 'UNLIMITED_' || p_action_type, 0, v_total, coalesce(nullif(p_ref_code, ''), p_action_type));\n\n    RETURN jsonb_build_object(\n      'success', TRUE,\n      'cost', 0,\n      'is_unlimited', TRUE,\n      'total_coins', v_total,\n      'added_server_units', v_added_units,\n      'server_purchase_units', v_client.server_purchase_units\n    );\n  END IF;\n\n  IF v_total < v_cost THEN\n    UPDATE public.clients\n    SET stop_next_day = TRUE,\n        stop_triggered_date = coalesce(stop_triggered_date, v_today),\n        updated_at = now()\n    WHERE no_wa = v_wa;\n\n    RAISE EXCEPTION 'INSUFFICIENT_COINS: Saldo coin tidak mencukupi (butuh %, sisa %). Transaksi akan dihentikan mulai hari berikutnya bila saldo belum diisi.', v_cost, v_total;\n  END IF;\n\n  v_rem := v_cost;\n  IF v_client.coin_free > 0 AND v_rem > 0 THEN\n    v_take_free := LEAST(v_client.coin_free, v_rem);\n    v_client.coin_free := v_client.coin_free - v_take_free;\n    v_rem := v_rem - v_take_free;\n  END IF;\n\n  IF v_client.coin_reguler > 0 AND v_rem > 0 THEN\n    v_take_reg := LEAST(v_client.coin_reguler, v_rem);\n    v_client.coin_reguler := v_client.coin_reguler - v_take_reg;\n    v_rem := v_rem - v_take_reg;\n  END IF;\n\n  IF v_client.coin_cadangan > 0 AND v_rem > 0 THEN\n    v_take_cad := LEAST(v_client.coin_cadangan, v_rem);\n    v_client.coin_cadangan := v_client.coin_cadangan - v_take_cad;\n    v_client.cadangan_terpakai := v_client.cadangan_terpakai + v_take_cad;\n    v_rem := v_rem - v_take_cad;\n  END IF;\n\n  v_total := v_client.coin_free + v_client.coin_reguler + v_client.coin_cadangan;\n  IF v_total = 0 THEN\n    v_client.stop_next_day := TRUE;\n    v_client.stop_triggered_date := coalesce(v_client.stop_triggered_date, v_today);\n  END IF;\n\n  UPDATE public.clients\n  SET coin_free = v_client.coin_free,\n      coin_reguler = v_client.coin_reguler,\n      coin_cadangan = v_client.coin_cadangan,\n      cadangan_terpakai = v_client.cadangan_terpakai,\n      stop_next_day = v_client.stop_next_day,\n      stop_triggered_date = v_client.stop_triggered_date,\n      used_coin_accumulator = v_client.used_coin_accumulator,\n      server_purchase_units = v_client.server_purchase_units,\n      updated_at = now()\n  WHERE no_wa = v_wa;\n\n  INSERT INTO public.coin_logs (no_wa, tipe_mutasi, perubahan_coin, saldo_setelah, referensi_kode)\n  VALUES (v_wa, p_action_type, -v_cost, v_total, coalesce(nullif(p_ref_code, ''), p_action_type));\n\n  RETURN jsonb_build_object(\n    'success', TRUE,\n    'cost', v_cost,\n    'deducted_free', v_take_free,\n    'deducted_reguler', v_take_reg,\n    'deducted_cadangan', v_take_cad,\n    'coin_free', v_client.coin_free,\n    'coin_reguler', v_client.coin_reguler,\n    'coin_cadangan', v_client.coin_cadangan,\n    'cadangan_terpakai', v_client.cadangan_terpakai,\n    'total_coins', v_total,\n    'low_coin_warning', (v_total <= 15),\n    'stop_next_day', v_client.stop_next_day,\n    'added_server_units', v_added_units,\n    'server_purchase_units', v_client.server_purchase_units\n  );\nEND;\n$$;\n\nCREATE OR REPLACE FUNCTION public.fn_compute_package_final_price(\n  p_price_idr BIGINT,\n  p_service_fee_percent NUMERIC DEFAULT 0,\n  p_tax_percent NUMERIC DEFAULT 0,\n  p_discount_percent NUMERIC DEFAULT 0\n)\nRETURNS BIGINT\nLANGUAGE plpgsql\nIMMUTABLE\nAS $$\nDECLARE\n  v_base NUMERIC := GREATEST(coalesce(p_price_idr, 0), 0);\n  v_disc NUMERIC := LEAST(GREATEST(coalesce(p_discount_percent, 0), 0), 100);\n  v_serv NUMERIC := LEAST(GREATEST(coalesce(p_service_fee_percent, 0), 0), 100);\n  v_tax  NUMERIC := LEAST(GREATEST(coalesce(p_tax_percent, 0), 0), 100);\n  v_disc_amt BIGINT := round(v_base * (v_disc / 100.0))::bigint;\n  v_serv_amt BIGINT := round(v_base * (v_serv / 100.0))::bigint;\n  v_tax_amt  BIGINT := round(v_base * (v_tax / 100.0))::bigint;\nBEGIN\n  RETURN GREATEST(0, p_price_idr - v_disc_amt + v_serv_amt + v_tax_amt);\nEND;\n$$;\n\nCREATE OR REPLACE FUNCTION public.rpc_client_create_order(\n  p_no_wa TEXT,\n  p_package_id TEXT,\n  p_app_signature TEXT DEFAULT '',\n  p_device_id TEXT DEFAULT '',\n  p_email TEXT DEFAULT ''\n)\nRETURNS JSONB\nLANGUAGE plpgsql\nSECURITY DEFINER\nSET search_path = public, extensions\nAS $$\nDECLARE\n  v_wa TEXT := public.fn_normalize_wa(p_no_wa);\n  v_pkg public.coin_packages%ROWTYPE;\n  v_settings public.server_settings%ROWTYPE;\n  v_order_code TEXT;\n  v_order_id UUID;\n  v_date_str TEXT := to_char(now() AT TIME ZONE 'Asia/Jakarta', 'YYYYMMDD');\n  v_rand TEXT;\n  v_effective_qr TEXT;\n  v_final_amount_idr BIGINT;\nBEGIN\n  IF v_wa IS NULL THEN\n    RAISE EXCEPTION 'INVALID_WA_NUMBER: Nomor HP/WA harus diawali 08.';\n  END IF;\n\n  PERFORM public.fn_check_client_integrity(v_wa, p_app_signature);\n  PERFORM public.fn_check_client_email_policy(v_wa, p_email);\n  PERFORM public.fn_refresh_client_cycles(v_wa);\n  PERFORM public.fn_bind_client_email_if_empty(v_wa, p_email);\n\n  SELECT * INTO v_pkg FROM public.coin_packages WHERE id = p_package_id AND is_active = TRUE;\n  IF v_pkg.id IS NULL THEN\n    RAISE EXCEPTION 'PACKAGE_NOT_FOUND: Paket tidak ditemukan atau nonaktif.';\n  END IF;\n\n  SELECT * INTO v_settings FROM public.server_settings WHERE id = 1;\n  v_effective_qr := coalesce(nullif(v_pkg.qr_code_url, ''), v_settings.qr_code_url);\n\n  IF v_pkg.package_type = 'NEGO' THEN\n    v_final_amount_idr := 0;\n  ELSE\n    v_final_amount_idr := public.fn_compute_package_final_price(\n      v_pkg.price_idr,\n      v_pkg.service_fee_percent,\n      v_pkg.tax_percent,\n      v_pkg.discount_percent\n    );\n  END IF;\n\n  v_rand := upper(substr(md5(gen_random_uuid()::text), 1, 4));\n  v_order_code := 'ORD-' || v_date_str || '-' || v_rand;\n\n  INSERT INTO public.coin_orders (\n    order_code, no_wa, package_id, package_name, package_type,\n    coin_amount, duration_months, amount_idr, status, expires_at\n  )\n  VALUES (\n    v_order_code, v_wa, v_pkg.id, v_pkg.name, v_pkg.package_type,\n    v_pkg.coin_amount, v_pkg.duration_months, v_final_amount_idr, 'PENDING', now() + interval '24 hours'\n  )\n  RETURNING id INTO v_order_id;\n\n  RETURN jsonb_build_object(\n    'order', jsonb_build_object(\n      'id', v_order_id,\n      'order_code', v_order_code,\n      'no_wa', v_wa,\n      'package_id', v_pkg.id,\n      'package_name', v_pkg.name,\n      'package_type', v_pkg.package_type,\n      'coin_amount', v_pkg.coin_amount,\n      'duration_months', v_pkg.duration_months,\n      'amount_idr', v_final_amount_idr,\n      'qr_code_url', v_effective_qr,\n      'status', 'PENDING',\n      'expires_at', now() + interval '24 hours'\n    ),\n    'payment_info', jsonb_build_object(\n      'admin_wa', v_settings.admin_wa,\n      'bank_name', v_settings.bank_name,\n      'bank_account_no', v_settings.bank_account_no,\n      'bank_account_name', v_settings.bank_account_name,\n      'qr_code_url', v_effective_qr\n    )\n  );\nEND;\n$$;\n\nCREATE OR REPLACE FUNCTION public.rpc_client_get_logs(\n  p_no_wa TEXT,\n  p_limit INT DEFAULT 20,\n  p_offset INT DEFAULT 0,\n  p_app_signature TEXT DEFAULT '',\n  p_device_id TEXT DEFAULT '',\n  p_email TEXT DEFAULT ''\n)\nRETURNS JSONB\nLANGUAGE plpgsql\nSECURITY DEFINER\nSET search_path = public, extensions\nAS $$\nDECLARE\n  v_wa TEXT := public.fn_normalize_wa(p_no_wa);\n  v_rows JSONB;\nBEGIN\n  IF v_wa IS NULL THEN\n    RAISE EXCEPTION 'INVALID_WA_NUMBER';\n  END IF;\n  PERFORM public.fn_check_client_integrity(v_wa, p_app_signature);\n  PERFORM public.fn_check_client_email_policy(v_wa, p_email);\n  PERFORM public.fn_bind_client_email_if_empty(v_wa, p_email);\n\n  SELECT coalesce(jsonb_agg(row_to_json(l)), '[]'::jsonb) INTO v_rows\n  FROM (\n    SELECT id, tipe_mutasi, perubahan_coin, saldo_setelah, referensi_kode, waktu\n    FROM public.coin_logs\n    WHERE no_wa = v_wa\n    ORDER BY waktu DESC\n    LIMIT LEAST(GREATEST(p_limit, 1), 50)\n    OFFSET GREATEST(p_offset, 0)\n  ) l;\n\n  RETURN v_rows;\nEND;\n$$;\n\n-- ============================================================================\n-- 8. ADMIN SERVER RPCs & MANAJEMEN PELANGGAN PROFESIONAL\n-- ============================================================================\n\nCREATE OR REPLACE FUNCTION public.rpc_admin_login(\n  p_username TEXT,\n  p_password TEXT\n)\nRETURNS JSONB\nLANGUAGE plpgsql\nSECURITY DEFINER\nSET search_path = public, extensions\nAS $$\nDECLARE\n  v_cred public.admin_credentials%ROWTYPE;\n  v_token TEXT;\n  v_hash TEXT;\n  v_expires TIMESTAMPTZ := now() + interval '365 days';\nBEGIN\n  SELECT * INTO v_cred FROM public.admin_credentials WHERE id = 1;\n\n  IF v_cred.username = trim(coalesce(p_username, ''))\n     AND crypt(coalesce(p_password, ''), v_cred.password_hash) = v_cred.password_hash THEN\n    v_token := encode(gen_random_bytes(32), 'hex');\n    v_hash := encode(digest(v_token, 'sha256'), 'hex');\n    INSERT INTO public.admin_sessions (token_hash, admin_username, expires_at)\n    VALUES (v_hash, v_cred.username, v_expires);\n\n    RETURN jsonb_build_object(\n      'token', v_token,\n      'username', v_cred.username,\n      'expires_at', v_expires\n    );\n  ELSE\n    RAISE EXCEPTION 'INVALID_CREDENTIALS: Username atau password salah.';\n  END IF;\nEND;\n$$;\n\nCREATE OR REPLACE FUNCTION public.rpc_admin_change_credentials(\n  p_admin_token TEXT,\n  p_old_password TEXT,\n  p_new_username TEXT,\n  p_new_password TEXT\n)\nRETURNS JSONB\nLANGUAGE plpgsql\nSECURITY DEFINER\nSET search_path = public, extensions\nAS $$\nDECLARE\n  v_cred public.admin_credentials%ROWTYPE;\nBEGIN\n  PERFORM public.fn_verify_admin_token(p_admin_token);\n  SELECT * INTO v_cred FROM public.admin_credentials WHERE id = 1 FOR UPDATE;\n\n  IF crypt(p_old_password, v_cred.password_hash) <> v_cred.password_hash THEN\n    RAISE EXCEPTION 'INVALID_OLD_PASSWORD: Password lama tidak sesuai.';\n  END IF;\n\n  IF length(trim(p_new_username)) < 3 OR length(p_new_password) < 6 THEN\n    RAISE EXCEPTION 'WEAK_CREDENTIALS: Username minimal 3 karakter dan password minimal 6 karakter.';\n  END IF;\n\n  UPDATE public.admin_credentials\n  SET username = trim(p_new_username),\n      password_hash = crypt(p_new_password, gen_salt('bf', 10)),\n      updated_at = now()\n  WHERE id = 1;\n\n  RETURN jsonb_build_object('success', TRUE, 'username', trim(p_new_username));\nEND;\n$$;\n\nCREATE OR REPLACE FUNCTION public.rpc_admin_get_overview(\n  p_admin_token TEXT\n)\nRETURNS JSONB\nLANGUAGE plpgsql\nSECURITY DEFINER\nSET search_path = public, extensions\nAS $$\nDECLARE\n  v_pending_count INT;\n  v_total_units INT;\n  v_settings public.server_settings%ROWTYPE;\n  v_packages JSONB;\n  v_clients JSONB;\nBEGIN\n  PERFORM public.fn_verify_admin_token(p_admin_token);\n\n  UPDATE public.coin_orders\n  SET status = 'EXPIRED', processed_at = now(), notes = 'Kedaluwarsa otomatis (>24 jam)'\n  WHERE status = 'PENDING' AND expires_at <= now();\n\n  SELECT count(*) INTO v_pending_count FROM public.coin_orders WHERE status = 'PENDING';\n  SELECT coalesce(sum(server_purchase_units), 0) INTO v_total_units FROM public.clients;\n  SELECT * INTO v_settings FROM public.server_settings WHERE id = 1;\n\n  SELECT coalesce(jsonb_agg(row_to_json(p)), '[]'::jsonb) INTO v_packages\n  FROM (SELECT * FROM public.coin_packages ORDER BY sort_order ASC, created_at ASC) p;\n\n  SELECT coalesce(jsonb_agg(row_to_json(c)), '[]'::jsonb) INTO v_clients\n  FROM (\n    SELECT no_wa, customer_name, customer_notes, client_email, email_bound_at,\n           coin_free, coin_reguler, coin_cadangan, cadangan_terpakai,\n           unlimited_until, stop_next_day, stop_triggered_date, server_purchase_units, used_coin_accumulator,\n           is_blocked, block_reason, updated_at\n    FROM public.clients\n    ORDER BY updated_at DESC\n    LIMIT 20\n  ) c;\n\n  RETURN jsonb_build_object(\n    'pending_count', v_pending_count,\n    'total_server_purchase_units', v_total_units,\n    'settings', row_to_json(v_settings),\n    'packages', v_packages,\n    'clients', v_clients\n  );\nEND;\n$$;\n\nCREATE OR REPLACE FUNCTION public.rpc_admin_get_orders(\n  p_admin_token TEXT,\n  p_status TEXT DEFAULT 'ALL',\n  p_limit INT DEFAULT 20,\n  p_offset INT DEFAULT 0\n)\nRETURNS JSONB\nLANGUAGE plpgsql\nSECURITY DEFINER\nSET search_path = public, extensions\nAS $$\nDECLARE\n  v_orders JSONB;\n  v_pending_count INT;\nBEGIN\n  PERFORM public.fn_verify_admin_token(p_admin_token);\n\n  UPDATE public.coin_orders\n  SET status = 'EXPIRED', processed_at = now(), notes = 'Kedaluwarsa otomatis (>24 jam)'\n  WHERE status = 'PENDING' AND expires_at <= now();\n\n  SELECT count(*) INTO v_pending_count FROM public.coin_orders WHERE status = 'PENDING';\n\n  SELECT coalesce(jsonb_agg(row_to_json(o)), '[]'::jsonb) INTO v_orders\n  FROM (\n    SELECT id, order_code, no_wa, package_id, package_name, package_type,\n           coin_amount, duration_months, amount_idr, status, expires_at,\n           processed_at, processed_by, notes, created_at\n    FROM public.coin_orders\n    WHERE (p_status = 'ALL' OR status = p_status)\n    ORDER BY created_at DESC\n    LIMIT LEAST(GREATEST(p_limit, 1), 50)\n    OFFSET GREATEST(p_offset, 0)\n  ) o;\n\n  RETURN jsonb_build_object(\n    'pending_count', v_pending_count,\n    'orders', v_orders\n  );\nEND;\n$$;\n\nCREATE OR REPLACE FUNCTION public.rpc_admin_approve_order(\n  p_admin_token TEXT,\n  p_order_id UUID\n)\nRETURNS JSONB\nLANGUAGE plpgsql\nSECURITY DEFINER\nSET search_path = public, extensions\nAS $$\nDECLARE\n  v_admin TEXT;\n  v_order public.coin_orders%ROWTYPE;\n  v_client public.clients%ROWTYPE;\n  v_settings public.server_settings%ROWTYPE;\n  v_settle INT := 0;\n  v_total INT;\nBEGIN\n  v_admin := public.fn_verify_admin_token(p_admin_token);\n  SELECT * INTO v_settings FROM public.server_settings WHERE id = 1;\n\n  SELECT * INTO v_order\n  FROM public.coin_orders\n  WHERE id = p_order_id AND status = 'PENDING'\n  FOR UPDATE;\n\n  IF v_order.id IS NULL THEN\n    RAISE EXCEPTION 'ORDER_ALREADY_PROCESSED: Order tidak ditemukan atau sudah diproses sebelumnya.';\n  END IF;\n\n  IF v_order.expires_at <= now() THEN\n    UPDATE public.coin_orders\n    SET status = 'EXPIRED', processed_at = now(), processed_by = v_admin\n    WHERE id = p_order_id;\n    RAISE EXCEPTION 'ORDER_EXPIRED: Order sudah melewati batas waktu 24 jam.';\n  END IF;\n\n  v_client := public.fn_refresh_client_cycles(v_order.no_wa);\n\n  IF v_order.package_type = 'COIN' THEN\n    v_client.coin_reguler := v_client.coin_reguler + v_order.coin_amount;\n\n    IF v_client.cadangan_terpakai > 0 THEN\n      v_settle := LEAST(v_client.cadangan_terpakai, v_client.coin_reguler);\n      v_client.coin_reguler := v_client.coin_reguler - v_settle;\n      v_client.cadangan_terpakai := v_client.cadangan_terpakai - v_settle;\n      v_client.coin_cadangan := LEAST(v_settings.default_cadangan_coins, v_client.coin_cadangan + v_settle);\n    END IF;\n\n    UPDATE public.clients\n    SET coin_reguler = v_client.coin_reguler,\n        cadangan_terpakai = v_client.cadangan_terpakai,\n        coin_cadangan = v_client.coin_cadangan,\n        stop_next_day = FALSE,\n        stop_triggered_date = NULL,\n        updated_at = now()\n    WHERE no_wa = v_order.no_wa;\n\n    v_total := v_client.coin_free + v_client.coin_reguler + v_client.coin_cadangan;\n    INSERT INTO public.coin_logs (no_wa, tipe_mutasi, perubahan_coin, saldo_setelah, referensi_kode)\n    VALUES (v_order.no_wa, 'TOPUP_REGULER', v_order.coin_amount, v_total, v_order.order_code);\n\n    IF v_settle > 0 THEN\n      INSERT INTO public.coin_logs (no_wa, tipe_mutasi, perubahan_coin, saldo_setelah, referensi_kode)\n      VALUES (v_order.no_wa, 'PELUNASAN_CADANGAN', -v_settle, v_total, v_order.order_code);\n    END IF;\n\n  ELSIF v_order.package_type IN ('UNLIMITED', 'NEGO') THEN\n    v_client.unlimited_until := GREATEST(coalesce(v_client.unlimited_until, now()), now()) + (v_order.duration_months || ' months')::interval;\n    UPDATE public.clients\n    SET unlimited_until = v_client.unlimited_until,\n        stop_next_day = FALSE,\n        stop_triggered_date = NULL,\n        updated_at = now()\n    WHERE no_wa = v_order.no_wa;\n\n    v_total := v_client.coin_free + v_client.coin_reguler + v_client.coin_cadangan;\n    INSERT INTO public.coin_logs (no_wa, tipe_mutasi, perubahan_coin, saldo_setelah, referensi_kode)\n    VALUES (v_order.no_wa, 'AKTIVASI_UNLIMITED', 0, v_total, v_order.order_code);\n  END IF;\n\n  UPDATE public.coin_orders\n  SET status = 'APPROVED', processed_at = now(), processed_by = v_admin\n  WHERE id = p_order_id AND status = 'PENDING';\n\n  RETURN jsonb_build_object(\n    'success', TRUE,\n    'order_code', v_order.order_code,\n    'no_wa', v_order.no_wa,\n    'settled_cadangan', v_settle,\n    'package_name', v_order.package_name,\n    'package_type', v_order.package_type,\n    'coin_amount', v_order.coin_amount,\n    'duration_months', v_order.duration_months,\n    'total_coins', v_total\n  );\nEND;\n$$;\n\nCREATE OR REPLACE FUNCTION public.rpc_admin_reject_order(\n  p_admin_token TEXT,\n  p_order_id UUID,\n  p_notes TEXT DEFAULT ''\n)\nRETURNS JSONB\nLANGUAGE plpgsql\nSECURITY DEFINER\nSET search_path = public, extensions\nAS $$\nDECLARE\n  v_admin TEXT;\n  v_updated INT;\nBEGIN\n  v_admin := public.fn_verify_admin_token(p_admin_token);\n  UPDATE public.coin_orders\n  SET status = 'REJECTED', processed_at = now(), processed_by = v_admin, notes = coalesce(p_notes, '')\n  WHERE id = p_order_id AND status = 'PENDING';\n\n  GET DIAGNOSTICS v_updated = ROW_COUNT;\n  IF v_updated = 0 THEN\n    RAISE EXCEPTION 'ORDER_ALREADY_PROCESSED';\n  END IF;\n  RETURN jsonb_build_object('success', TRUE);\nEND;\n$$;\n\nCREATE OR REPLACE FUNCTION public.rpc_admin_expire_stale_orders(\n  p_admin_token TEXT\n)\nRETURNS JSONB\nLANGUAGE plpgsql\nSECURITY DEFINER\nSET search_path = public, extensions\nAS $$\nDECLARE\n  v_count INT := 0;\nBEGIN\n  PERFORM public.fn_verify_admin_token(p_admin_token);\n  UPDATE public.coin_orders\n  SET status = 'EXPIRED', processed_at = now(), notes = 'Kedaluwarsa otomatis (>24 jam)'\n  WHERE status = 'PENDING' AND expires_at <= now();\n  GET DIAGNOSTICS v_count = ROW_COUNT;\n  RETURN jsonb_build_object('success', TRUE, 'expired_count', v_count);\nEND;\n$$;\n\nCREATE OR REPLACE FUNCTION public.rpc_admin_toggle_kill_switch(\n  p_admin_token TEXT,\n  p_maintenance_mode BOOLEAN,\n  p_block_unauthorized_client BOOLEAN\n)\nRETURNS JSONB\nLANGUAGE plpgsql\nSECURITY DEFINER\nSET search_path = public, extensions\nAS $$\nBEGIN\n  PERFORM public.fn_verify_admin_token(p_admin_token);\n  UPDATE public.server_settings\n  SET maintenance_mode = coalesce(p_maintenance_mode, FALSE),\n      block_unauthorized_client = coalesce(p_block_unauthorized_client, FALSE),\n      updated_at = now()\n  WHERE id = 1;\n  RETURN jsonb_build_object(\n    'success', TRUE,\n    'maintenance_mode', coalesce(p_maintenance_mode, FALSE),\n    'block_unauthorized_client', coalesce(p_block_unauthorized_client, FALSE)\n  );\nEND;\n$$;\n\nCREATE OR REPLACE FUNCTION public.rpc_admin_update_settings(\n  p_admin_token TEXT,\n  p_admin_wa TEXT,\n  p_bank_name TEXT,\n  p_bank_account_no TEXT,\n  p_bank_account_name TEXT,\n  p_qr_code_url TEXT,\n  p_default_free_coins INT,\n  p_default_cadangan_coins INT,\n  p_maintenance_mode BOOLEAN,\n  p_block_unauthorized_client BOOLEAN,\n  p_client_app_signature TEXT,\n  p_server_code TEXT DEFAULT 'SRV-CSH-2026-MAIN'\n)\nRETURNS JSONB\nLANGUAGE plpgsql\nSECURITY DEFINER\nSET search_path = public, extensions\nAS $$\nDECLARE\n  v_wa TEXT := public.fn_normalize_wa(p_admin_wa);\nBEGIN\n  PERFORM public.fn_verify_admin_token(p_admin_token);\n  IF v_wa IS NULL THEN\n    RAISE EXCEPTION 'INVALID_ADMIN_WA: Nomor WhatsApp Admin harus berformat 08xxxxxxxxxx.';\n  END IF;\n  IF length(coalesce(p_qr_code_url, '')) > 450000 THEN\n    RAISE EXCEPTION 'QR_IMAGE_TOO_LARGE: Maksimal ukuran QR Code 300 KB.';\n  END IF;\n\n  UPDATE public.server_settings\n  SET server_code = coalesce(nullif(trim(p_server_code), ''), 'SRV-CSH-2026-MAIN'),\n      admin_wa = v_wa,\n      bank_name = trim(p_bank_name),\n      bank_account_no = trim(p_bank_account_no),\n      bank_account_name = trim(p_bank_account_name),\n      qr_code_url = coalesce(p_qr_code_url, ''),\n      default_free_coins = GREATEST(p_default_free_coins, 0),\n      default_cadangan_coins = GREATEST(p_default_cadangan_coins, 0),\n      maintenance_mode = coalesce(p_maintenance_mode, FALSE),\n      block_unauthorized_client = coalesce(p_block_unauthorized_client, FALSE),\n      client_app_signature = trim(p_client_app_signature),\n      updated_at = now()\n  WHERE id = 1;\n\n  RETURN jsonb_build_object('success', TRUE, 'synced_at', now());\nEND;\n$$;\n\nCREATE OR REPLACE FUNCTION public.rpc_admin_manage_package(\n  p_admin_token TEXT,\n  p_id TEXT,\n  p_name TEXT,\n  p_package_type TEXT,\n  p_coin_amount INT,\n  p_duration_months INT,\n  p_price_idr BIGINT,\n  p_description TEXT,\n  p_qr_code_url TEXT DEFAULT '',\n  p_is_active BOOLEAN DEFAULT TRUE,\n  p_sort_order INT DEFAULT 10,\n  p_service_fee_percent NUMERIC DEFAULT 0,\n  p_tax_percent NUMERIC DEFAULT 0,\n  p_discount_percent NUMERIC DEFAULT 0,\n  p_promo_active BOOLEAN DEFAULT FALSE,\n  p_promo_poster_url TEXT DEFAULT '',\n  p_promo_interval_minutes INT DEFAULT 0\n)\nRETURNS JSONB\nLANGUAGE plpgsql\nSECURITY DEFINER\nSET search_path = public, extensions\nAS $$\nBEGIN\n  PERFORM public.fn_verify_admin_token(p_admin_token);\n  IF length(coalesce(p_qr_code_url, '')) > 450000 THEN\n    RAISE EXCEPTION 'QR_IMAGE_TOO_LARGE: Maksimal ukuran QR Code paket 300 KB.';\n  END IF;\n  IF length(coalesce(p_promo_poster_url, '')) > 600000 THEN\n    RAISE EXCEPTION 'POSTER_IMAGE_TOO_LARGE: Maksimal ukuran Poster Promosi 400 KB.';\n  END IF;\n\n  INSERT INTO public.coin_packages (\n    id, name, package_type, coin_amount, duration_months, price_idr,\n    service_fee_percent, tax_percent, discount_percent, promo_active, promo_poster_url, promo_interval_minutes,\n    description, qr_code_url, is_active, sort_order\n  )\n  VALUES (\n    p_id,\n    trim(p_name),\n    p_package_type,\n    GREATEST(p_coin_amount, 0),\n    GREATEST(p_duration_months, 0),\n    GREATEST(p_price_idr, 0),\n    LEAST(GREATEST(coalesce(p_service_fee_percent, 0), 0), 100),\n    LEAST(GREATEST(coalesce(p_tax_percent, 0), 0), 100),\n    LEAST(GREATEST(coalesce(p_discount_percent, 0), 0), 100),\n    coalesce(p_promo_active, FALSE),\n    coalesce(p_promo_poster_url, ''),\n    GREATEST(coalesce(p_promo_interval_minutes, 0), 0),\n    coalesce(p_description, ''),\n    coalesce(p_qr_code_url, ''),\n    coalesce(p_is_active, TRUE),\n    coalesce(p_sort_order, 10)\n  )\n  ON CONFLICT (id) DO UPDATE\n  SET name = EXCLUDED.name,\n      package_type = EXCLUDED.package_type,\n      coin_amount = EXCLUDED.coin_amount,\n      duration_months = EXCLUDED.duration_months,\n      price_idr = EXCLUDED.price_idr,\n      service_fee_percent = EXCLUDED.service_fee_percent,\n      tax_percent = EXCLUDED.tax_percent,\n      discount_percent = EXCLUDED.discount_percent,\n      promo_active = EXCLUDED.promo_active,\n      promo_poster_url = EXCLUDED.promo_poster_url,\n      promo_interval_minutes = EXCLUDED.promo_interval_minutes,\n      description = EXCLUDED.description,\n      qr_code_url = EXCLUDED.qr_code_url,\n      is_active = EXCLUDED.is_active,\n      sort_order = EXCLUDED.sort_order;\n\n  UPDATE public.server_settings SET updated_at = now() WHERE id = 1;\n\n  RETURN jsonb_build_object('success', TRUE, 'id', p_id, 'synced_at', now());\nEND;\n$$;\n\nCREATE OR REPLACE FUNCTION public.rpc_admin_toggle_client_block(\n  p_admin_token TEXT,\n  p_no_wa TEXT,\n  p_is_blocked BOOLEAN,\n  p_block_reason TEXT DEFAULT ''\n)\nRETURNS JSONB\nLANGUAGE plpgsql\nSECURITY DEFINER\nSET search_path = public, extensions\nAS $$\nDECLARE\n  v_wa TEXT := public.fn_normalize_wa(p_no_wa);\nBEGIN\n  PERFORM public.fn_verify_admin_token(p_admin_token);\n  UPDATE public.clients\n  SET is_blocked = p_is_blocked,\n      block_reason = coalesce(p_block_reason, ''),\n      updated_at = now()\n  WHERE no_wa = v_wa;\n\n  RETURN jsonb_build_object('success', TRUE, 'no_wa', v_wa, 'is_blocked', p_is_blocked);\nEND;\n$$;\n\nCREATE OR REPLACE FUNCTION public.rpc_admin_set_client_access(\n  p_admin_token TEXT,\n  p_no_wa TEXT,\n  p_is_blocked BOOLEAN,\n  p_block_reason TEXT DEFAULT ''\n)\nRETURNS JSONB\nLANGUAGE plpgsql\nSECURITY DEFINER\nSET search_path = public, extensions\nAS $$\nBEGIN\n  RETURN public.rpc_admin_toggle_client_block(p_admin_token, p_no_wa, p_is_blocked, p_block_reason);\nEND;\n$$;\n\nCREATE OR REPLACE FUNCTION public.rpc_admin_reset_client_email(\n  p_admin_token TEXT,\n  p_no_wa TEXT\n)\nRETURNS JSONB\nLANGUAGE plpgsql\nSECURITY DEFINER\nSET search_path = public, extensions\nAS $$\nDECLARE\n  v_admin TEXT := public.fn_verify_admin_token(p_admin_token);\n  v_wa TEXT := public.fn_normalize_wa(p_no_wa);\n  v_client public.clients%ROWTYPE;\n  v_total INT;\nBEGIN\n  IF v_wa IS NULL THEN\n    RAISE EXCEPTION 'INVALID_WA_NUMBER: Nomor HP/WA harus diawali 08.';\n  END IF;\n\n  SELECT * INTO v_client FROM public.clients WHERE no_wa = v_wa FOR UPDATE;\n  IF NOT FOUND THEN\n    RAISE EXCEPTION 'CUSTOMER_NOT_FOUND: Data pelanggan tidak ditemukan.';\n  END IF;\n\n  UPDATE public.clients\n  SET client_email = '',\n      email_bound_at = NULL,\n      updated_at = now()\n  WHERE no_wa = v_wa;\n\n  v_total := v_client.coin_free + v_client.coin_reguler + v_client.coin_cadangan;\n  INSERT INTO public.coin_logs (no_wa, tipe_mutasi, perubahan_coin, saldo_setelah, referensi_kode)\n  VALUES (v_wa, 'ADMIN_RESET_EMAIL', 0, v_total, 'BY-' || v_admin);\n\n  RETURN jsonb_build_object('success', TRUE, 'no_wa', v_wa);\nEND;\n$$;\n\nCREATE OR REPLACE FUNCTION public.rpc_admin_get_customers(\n  p_admin_token TEXT,\n  p_search TEXT DEFAULT '',\n  p_filter TEXT DEFAULT 'ALL',\n  p_limit INT DEFAULT 20,\n  p_offset INT DEFAULT 0\n)\nRETURNS JSONB\nLANGUAGE plpgsql\nSECURITY DEFINER\nSET search_path = public, extensions\nAS $$\nDECLARE\n  v_q TEXT := lower(trim(coalesce(p_search, '')));\n  v_stats JSONB;\n  v_rows JSONB;\nBEGIN\n  PERFORM public.fn_verify_admin_token(p_admin_token);\n\n  SELECT jsonb_build_object(\n    'total_customers', count(*),\n    'active_unlimited', count(*) FILTER (WHERE unlimited_until IS NOT NULL AND unlimited_until > now()),\n    'low_coin_count', count(*) FILTER (WHERE (unlimited_until IS NULL OR unlimited_until <= now()) AND (coin_free + coin_reguler + coin_cadangan) <= 15),\n    'blocked_count', count(*) FILTER (WHERE is_blocked = TRUE),\n    'total_server_units', coalesce(sum(server_purchase_units), 0)\n  ) INTO v_stats\n  FROM public.clients;\n\n  SELECT coalesce(jsonb_agg(row_to_json(c)), '[]'::jsonb) INTO v_rows\n  FROM (\n    SELECT no_wa, customer_name, customer_notes, client_email, email_bound_at,\n           coin_free, coin_reguler, coin_cadangan,\n           cadangan_terpakai, unlimited_until, stop_next_day, stop_triggered_date,\n           server_purchase_units, used_coin_accumulator, is_blocked, block_reason,\n           created_at, updated_at\n    FROM public.clients\n    WHERE (\n      v_q = '' OR no_wa ILIKE '%' || v_q || '%' OR lower(customer_name) ILIKE '%' || v_q || '%' OR lower(customer_notes) ILIKE '%' || v_q || '%' OR lower(client_email) ILIKE '%' || v_q || '%'\n    )\n    AND (\n      p_filter = 'ALL'\n      OR (p_filter = 'ACTIVE' AND is_blocked = FALSE AND stop_next_day = FALSE)\n      OR (p_filter = 'UNLIMITED' AND unlimited_until IS NOT NULL AND unlimited_until > now())\n      OR (p_filter = 'LOW_COIN' AND (unlimited_until IS NULL OR unlimited_until <= now()) AND (coin_free + coin_reguler + coin_cadangan) <= 15)\n      OR (p_filter = 'STOP_NEXT_DAY' AND stop_next_day = TRUE)\n      OR (p_filter = 'BLOCKED' AND is_blocked = TRUE)\n    )\n    ORDER BY updated_at DESC\n    LIMIT LEAST(GREATEST(p_limit, 1), 50)\n    OFFSET GREATEST(p_offset, 0)\n  ) c;\n\n  RETURN jsonb_build_object('stats', v_stats, 'customers', v_rows);\nEND;\n$$;\n\nCREATE OR REPLACE FUNCTION public.rpc_admin_upsert_customer(\n  p_admin_token TEXT,\n  p_no_wa TEXT,\n  p_customer_name TEXT DEFAULT '',\n  p_customer_notes TEXT DEFAULT '',\n  p_client_email TEXT DEFAULT NULL\n)\nRETURNS JSONB\nLANGUAGE plpgsql\nSECURITY DEFINER\nSET search_path = public, extensions\nAS $$\nDECLARE\n  v_wa TEXT := public.fn_normalize_wa(p_no_wa);\n  v_email TEXT;\n  v_other_wa TEXT;\nBEGIN\n  PERFORM public.fn_verify_admin_token(p_admin_token);\n  IF v_wa IS NULL THEN\n    RAISE EXCEPTION 'INVALID_WA_NUMBER: Nomor HP/WA harus diawali 08.';\n  END IF;\n\n  IF p_client_email IS NOT NULL THEN\n    v_email := public.fn_normalize_email(p_client_email);\n    IF v_email IS NULL THEN\n      RAISE EXCEPTION 'INVALID_CLIENT_EMAIL: Format alamat email tidak valid.';\n    END IF;\n    IF v_email <> '' THEN\n      SELECT no_wa INTO v_other_wa\n      FROM public.clients\n      WHERE lower(client_email) = v_email AND no_wa <> v_wa\n      LIMIT 1;\n      IF FOUND THEN\n        RAISE EXCEPTION 'EMAIL_ALREADY_BOUND: Email ini sudah terhubung dengan nomor HP/WA lain (%). Ketentuan: 1 Email hanya untuk 1 Nomor HP/WA.', v_other_wa;\n      END IF;\n    END IF;\n  END IF;\n\n  PERFORM public.fn_refresh_client_cycles(v_wa);\n\n  IF p_client_email IS NULL THEN\n    UPDATE public.clients\n    SET customer_name = trim(coalesce(p_customer_name, '')),\n        customer_notes = trim(coalesce(p_customer_notes, '')),\n        updated_at = now()\n    WHERE no_wa = v_wa;\n  ELSE\n    UPDATE public.clients\n    SET customer_name = trim(coalesce(p_customer_name, '')),\n        customer_notes = trim(coalesce(p_customer_notes, '')),\n        client_email = v_email,\n        email_bound_at = CASE WHEN v_email = '' THEN NULL ELSE coalesce(email_bound_at, now()) END,\n        updated_at = now()\n    WHERE no_wa = v_wa;\n  END IF;\n\n  RETURN jsonb_build_object('success', TRUE, 'no_wa', v_wa);\nEND;\n$$;\n\nCREATE OR REPLACE FUNCTION public.rpc_admin_delete_customer(\n  p_admin_token TEXT,\n  p_no_wa TEXT\n)\nRETURNS JSONB\nLANGUAGE plpgsql\nSECURITY DEFINER\nSET search_path = public, extensions\nAS $$\nDECLARE\n  v_wa TEXT := public.fn_normalize_wa(p_no_wa);\n  v_deleted INT := 0;\nBEGIN\n  PERFORM public.fn_verify_admin_token(p_admin_token);\n  IF v_wa IS NULL THEN\n    RAISE EXCEPTION 'INVALID_WA_NUMBER: Nomor HP/WA harus diawali 08.';\n  END IF;\n\n  DELETE FROM public.order_push_signals\n  WHERE order_id IN (SELECT id FROM public.coin_orders WHERE no_wa = v_wa);\n  DELETE FROM public.coin_orders WHERE no_wa = v_wa;\n  DELETE FROM public.coin_logs WHERE no_wa = v_wa;\n  DELETE FROM public.clients WHERE no_wa = v_wa;\n  GET DIAGNOSTICS v_deleted = ROW_COUNT;\n\n  IF v_deleted = 0 THEN\n    RAISE EXCEPTION 'CUSTOMER_NOT_FOUND: Data pelanggan tidak ditemukan.';\n  END IF;\n\n  RETURN jsonb_build_object('success', TRUE, 'no_wa', v_wa);\nEND;\n$$;\n\nCREATE OR REPLACE FUNCTION public.rpc_admin_prune_inactive_customers(\n  p_admin_token TEXT,\n  p_inactive_days INT DEFAULT 30\n)\nRETURNS JSONB\nLANGUAGE plpgsql\nSECURITY DEFINER\nSET search_path = public, extensions\nAS $$\nDECLARE\n  v_days INT := GREATEST(coalesce(p_inactive_days, 30), 1);\n  v_cutoff TIMESTAMPTZ := now() - (v_days || ' days')::interval;\n  v_target_was TEXT[] := ARRAY[]::TEXT[];\n  v_deleted INT := 0;\nBEGIN\n  PERFORM public.fn_verify_admin_token(p_admin_token);\n\n  SELECT coalesce(array_agg(c.no_wa), ARRAY[]::TEXT[])\n  INTO v_target_was\n  FROM public.clients c\n  WHERE coalesce(c.created_at, c.updated_at) < v_cutoff\n    AND (c.unlimited_until IS NULL OR c.unlimited_until < v_cutoff)\n    AND NOT EXISTS (\n      SELECT 1 FROM public.coin_orders o\n      WHERE o.no_wa = c.no_wa\n        AND o.created_at >= v_cutoff\n    )\n    AND NOT EXISTS (\n      SELECT 1 FROM public.coin_logs l\n      WHERE l.no_wa = c.no_wa\n        AND l.waktu >= v_cutoff\n        AND (\n          l.tipe_mutasi IN (\n            'TRANSAKSI',\n            'EKSPOR',\n            'TOPUP_REGULER',\n            'AKTIVASI_UNLIMITED',\n            'ADMIN_AKTIF_UNLIMITED',\n            'PELUNASAN_CADANGAN'\n          )\n          OR l.tipe_mutasi LIKE 'UNLIMITED_%'\n          OR l.tipe_mutasi LIKE 'MAINTENANCE_FREE_%'\n        )\n    );\n\n  IF array_length(v_target_was, 1) IS NOT NULL AND array_length(v_target_was, 1) > 0 THEN\n    DELETE FROM public.order_push_signals\n    WHERE order_id IN (SELECT id FROM public.coin_orders WHERE no_wa = ANY(v_target_was));\n    DELETE FROM public.coin_orders WHERE no_wa = ANY(v_target_was);\n    DELETE FROM public.coin_logs WHERE no_wa = ANY(v_target_was);\n    DELETE FROM public.clients WHERE no_wa = ANY(v_target_was);\n    GET DIAGNOSTICS v_deleted = ROW_COUNT;\n  END IF;\n\n  RETURN jsonb_build_object(\n    'success', TRUE,\n    'deleted_count', v_deleted,\n    'deleted_was', to_jsonb(v_target_was),\n    'inactive_days', v_days\n  );\nEND;\n$$;\n\nCREATE OR REPLACE FUNCTION public.rpc_admin_adjust_customer_coins(\n  p_admin_token TEXT,\n  p_no_wa TEXT,\n  p_bucket TEXT, -- 'FREE' | 'REGULER' | 'CADANGAN'\n  p_delta INT,\n  p_reason TEXT DEFAULT ''\n)\nRETURNS JSONB\nLANGUAGE plpgsql\nSECURITY DEFINER\nSET search_path = public, extensions\nAS $$\nDECLARE\n  v_admin TEXT := public.fn_verify_admin_token(p_admin_token);\n  v_wa TEXT := public.fn_normalize_wa(p_no_wa);\n  v_client public.clients%ROWTYPE;\n  v_total INT;\nBEGIN\n  IF v_wa IS NULL THEN\n    RAISE EXCEPTION 'INVALID_WA_NUMBER';\n  END IF;\n  IF p_delta = 0 THEN\n    RAISE EXCEPTION 'INVALID_DELTA: Perubahan coin tidak boleh 0.';\n  END IF;\n\n  v_client := public.fn_refresh_client_cycles(v_wa);\n\n  IF p_bucket = 'FREE' THEN\n    v_client.coin_free := GREATEST(v_client.coin_free + p_delta, 0);\n  ELSIF p_bucket = 'REGULER' THEN\n    v_client.coin_reguler := GREATEST(v_client.coin_reguler + p_delta, 0);\n  ELSIF p_bucket = 'CADANGAN' THEN\n    v_client.coin_cadangan := GREATEST(v_client.coin_cadangan + p_delta, 0);\n  ELSE\n    RAISE EXCEPTION 'INVALID_BUCKET';\n  END IF;\n\n  v_total := v_client.coin_free + v_client.coin_reguler + v_client.coin_cadangan;\n  IF v_total > 0 THEN\n    v_client.stop_next_day := FALSE;\n    v_client.stop_triggered_date := NULL;\n  END IF;\n\n  UPDATE public.clients\n  SET coin_free = v_client.coin_free,\n      coin_reguler = v_client.coin_reguler,\n      coin_cadangan = v_client.coin_cadangan,\n      stop_next_day = v_client.stop_next_day,\n      stop_triggered_date = v_client.stop_triggered_date,\n      updated_at = now()\n  WHERE no_wa = v_wa;\n\n  INSERT INTO public.coin_logs (no_wa, tipe_mutasi, perubahan_coin, saldo_setelah, referensi_kode)\n  VALUES (v_wa, 'ADMIN_ADJUST_' || p_bucket, p_delta, v_total, coalesce(nullif(trim(p_reason), ''), 'BY-' || v_admin));\n\n  RETURN jsonb_build_object('success', TRUE, 'total_coins', v_total);\nEND;\n$$;\n\nCREATE OR REPLACE FUNCTION public.rpc_admin_set_customer_unlimited(\n  p_admin_token TEXT,\n  p_no_wa TEXT,\n  p_months INT DEFAULT 1,\n  p_clear BOOLEAN DEFAULT FALSE\n)\nRETURNS JSONB\nLANGUAGE plpgsql\nSECURITY DEFINER\nSET search_path = public, extensions\nAS $$\nDECLARE\n  v_admin TEXT := public.fn_verify_admin_token(p_admin_token);\n  v_wa TEXT := public.fn_normalize_wa(p_no_wa);\n  v_client public.clients%ROWTYPE;\n  v_total INT;\nBEGIN\n  IF v_wa IS NULL THEN\n    RAISE EXCEPTION 'INVALID_WA_NUMBER';\n  END IF;\n  v_client := public.fn_refresh_client_cycles(v_wa);\n\n  IF p_clear THEN\n    v_client.unlimited_until := NULL;\n  ELSE\n    v_client.unlimited_until := GREATEST(coalesce(v_client.unlimited_until, now()), now()) + (GREATEST(p_months, 1) || ' months')::interval;\n    v_client.stop_next_day := FALSE;\n    v_client.stop_triggered_date := NULL;\n  END IF;\n\n  UPDATE public.clients\n  SET unlimited_until = v_client.unlimited_until,\n      stop_next_day = v_client.stop_next_day,\n      stop_triggered_date = v_client.stop_triggered_date,\n      updated_at = now()\n  WHERE no_wa = v_wa;\n\n  v_total := v_client.coin_free + v_client.coin_reguler + v_client.coin_cadangan;\n  INSERT INTO public.coin_logs (no_wa, tipe_mutasi, perubahan_coin, saldo_setelah, referensi_kode)\n  VALUES (\n    v_wa,\n    CASE WHEN p_clear THEN 'ADMIN_CABUT_UNLIMITED' ELSE 'ADMIN_AKTIF_UNLIMITED' END,\n    0,\n    v_total,\n    CASE WHEN p_clear THEN 'BY-' || v_admin ELSE p_months || 'BLN-' || v_admin END\n  );\n\n  RETURN jsonb_build_object('success', TRUE, 'unlimited_until', v_client.unlimited_until);\nEND;\n$$;\n\nCREATE OR REPLACE FUNCTION public.rpc_admin_get_customer_detail(\n  p_admin_token TEXT,\n  p_no_wa TEXT\n)\nRETURNS JSONB\nLANGUAGE plpgsql\nSECURITY DEFINER\nSET search_path = public, extensions\nAS $$\nDECLARE\n  v_wa TEXT := public.fn_normalize_wa(p_no_wa);\n  v_client public.clients%ROWTYPE;\n  v_orders JSONB;\n  v_logs JSONB;\nBEGIN\n  PERFORM public.fn_verify_admin_token(p_admin_token);\n  IF v_wa IS NULL THEN\n    RAISE EXCEPTION 'INVALID_WA_NUMBER';\n  END IF;\n  v_client := public.fn_refresh_client_cycles(v_wa);\n\n  SELECT coalesce(jsonb_agg(row_to_json(o)), '[]'::jsonb) INTO v_orders\n  FROM (\n    SELECT id, order_code, package_name, package_type, coin_amount, duration_months, amount_idr, status, expires_at, created_at\n    FROM public.coin_orders WHERE no_wa = v_wa ORDER BY created_at DESC LIMIT 10\n  ) o;\n\n  SELECT coalesce(jsonb_agg(row_to_json(l)), '[]'::jsonb) INTO v_logs\n  FROM (\n    SELECT id, tipe_mutasi, perubahan_coin, saldo_setelah, referensi_kode, waktu\n    FROM public.coin_logs WHERE no_wa = v_wa ORDER BY waktu DESC LIMIT 20\n  ) l;\n\n  RETURN jsonb_build_object(\n    'customer', row_to_json(v_client),\n    'orders', v_orders,\n    'logs', v_logs\n  );\nEND;\n$$;\n\nCREATE OR REPLACE FUNCTION public.rpc_admin_get_dashboard(\n  p_admin_token TEXT,\n  p_include_lists BOOLEAN DEFAULT FALSE\n)\nRETURNS JSONB\nLANGUAGE plpgsql\nSECURITY DEFINER\nSET search_path = public, extensions\nAS $$\nDECLARE\n  v_cur_week_start DATE := date_trunc('week', (now() AT TIME ZONE 'Asia/Jakarta'))::date;\n  v_cur_month_start DATE := date_trunc('month', (now() AT TIME ZONE 'Asia/Jakarta'))::date;\n  v_stats JSONB;\n  v_weekly JSONB;\n  v_monthly JSONB;\n  v_clients JSONB := '[]'::jsonb;\n  v_orders JSONB := '[]'::jsonb;\nBEGIN\n  PERFORM public.fn_verify_admin_token(p_admin_token);\n\n  UPDATE public.coin_orders\n  SET status = 'EXPIRED', processed_at = now(), notes = 'Kedaluwarsa otomatis (>24 jam)'\n  WHERE status = 'PENDING' AND expires_at <= now();\n\n  SELECT jsonb_build_object(\n    'total_customers', count(*),\n    'active_customers', count(*) FILTER (WHERE NOT is_blocked AND NOT stop_next_day),\n    'active_unlimited', count(*) FILTER (WHERE unlimited_until IS NOT NULL AND unlimited_until > now()),\n    'low_coin_count', count(*) FILTER (\n      WHERE (unlimited_until IS NULL OR unlimited_until <= now())\n        AND (coin_free + coin_reguler + coin_cadangan) <= 15\n    ),\n    'blocked_or_stopped_count', count(*) FILTER (WHERE is_blocked OR stop_next_day),\n    'pending_orders_count', (SELECT count(*) FROM public.coin_orders WHERE status = 'PENDING'),\n    'approved_orders_count', (SELECT count(*) FROM public.coin_orders WHERE status = 'APPROVED'),\n    'approved_revenue_idr', (SELECT coalesce(sum(amount_idr), 0) FROM public.coin_orders WHERE status = 'APPROVED'),\n    'total_server_units', coalesce(sum(server_purchase_units), 0)\n  ) INTO v_stats\n  FROM public.clients;\n\n  SELECT coalesce(jsonb_agg(row_to_json(w) ORDER BY w.week_start ASC), '[]'::jsonb) INTO v_weekly\n  FROM (\n    SELECT\n      to_char(gs.week_start::date, 'YYYY-\"W\"IW') AS key,\n      to_char(gs.week_start::date, 'DD Mon') AS label,\n      to_char(gs.week_start::date, 'DD Mon') || ' - ' || to_char((gs.week_start::date + 6), 'DD Mon') AS range_label,\n      gs.week_start::date AS week_start,\n      count(o.id)::int AS total,\n      count(o.id) FILTER (WHERE o.status = 'APPROVED')::int AS approved,\n      count(o.id) FILTER (WHERE o.status = 'PENDING')::int AS pending,\n      count(o.id) FILTER (WHERE o.status IN ('REJECTED', 'EXPIRED'))::int AS other,\n      coalesce(sum(o.amount_idr) FILTER (WHERE o.status = 'APPROVED'), 0)::bigint AS revenue_idr\n    FROM generate_series(\n      (v_cur_week_start - interval '7 weeks')::timestamp,\n      v_cur_week_start::timestamp,\n      interval '1 week'\n    ) AS gs(week_start)\n    LEFT JOIN public.coin_orders o\n      ON (o.created_at AT TIME ZONE 'Asia/Jakarta')::date >= gs.week_start::date\n     AND (o.created_at AT TIME ZONE 'Asia/Jakarta')::date < (gs.week_start::date + 7)\n    GROUP BY gs.week_start::date\n  ) w;\n\n  SELECT coalesce(jsonb_agg(row_to_json(m) ORDER BY m.month_start ASC), '[]'::jsonb) INTO v_monthly\n  FROM (\n    SELECT\n      to_char(gs.month_start::date, 'YYYY-MM') AS key,\n      to_char(gs.month_start::date, 'Mon YY') AS label,\n      trim(to_char(gs.month_start::date, 'Month')) || ' ' || to_char(gs.month_start::date, 'YYYY') AS range_label,\n      gs.month_start::date AS month_start,\n      count(o.id)::int AS total,\n      count(o.id) FILTER (WHERE o.status = 'APPROVED')::int AS approved,\n      count(o.id) FILTER (WHERE o.status = 'PENDING')::int AS pending,\n      count(o.id) FILTER (WHERE o.status IN ('REJECTED', 'EXPIRED'))::int AS other,\n      coalesce(sum(o.amount_idr) FILTER (WHERE o.status = 'APPROVED'), 0)::bigint AS revenue_idr\n    FROM generate_series(\n      (v_cur_month_start - interval '5 months')::timestamp,\n      v_cur_month_start::timestamp,\n      interval '1 month'\n    ) AS gs(month_start)\n    LEFT JOIN public.coin_orders o\n      ON date_trunc('month', o.created_at AT TIME ZONE 'Asia/Jakarta')::date = gs.month_start::date\n    GROUP BY gs.month_start::date\n  ) m;\n\n  IF coalesce(p_include_lists, FALSE) THEN\n    SELECT coalesce(jsonb_agg(row_to_json(c)), '[]'::jsonb) INTO v_clients\n    FROM (\n      SELECT no_wa, customer_name, customer_notes, client_email, email_bound_at,\n             coin_free, coin_reguler, coin_cadangan, cadangan_terpakai,\n             unlimited_until, stop_next_day, stop_triggered_date, server_purchase_units, used_coin_accumulator,\n             is_blocked, block_reason, updated_at\n      FROM public.clients\n      ORDER BY updated_at DESC\n      LIMIT 50\n    ) c;\n\n    SELECT coalesce(jsonb_agg(row_to_json(o)), '[]'::jsonb) INTO v_orders\n    FROM (\n      SELECT id, order_code, no_wa, package_id, package_name, package_type, coin_amount, duration_months,\n             amount_idr, status, expires_at, processed_at, processed_by, notes, created_at\n      FROM public.coin_orders\n      ORDER BY created_at DESC\n      LIMIT 50\n    ) o;\n  END IF;\n\n  RETURN jsonb_build_object(\n    'stats', v_stats,\n    'weekly_orders', v_weekly,\n    'monthly_orders', v_monthly,\n    'clients', v_clients,\n    'recent_orders', v_orders\n  );\nEND;\n$$;\n\nCREATE OR REPLACE FUNCTION public.rpc_keepalive_ping()\nRETURNS JSONB\nLANGUAGE plpgsql\nSECURITY DEFINER\nSET search_path = public, extensions\nAS $$\nDECLARE\n  v_active_packages INT := 0;\n  v_total_clients INT := 0;\nBEGIN\n  SELECT count(*)::int INTO v_active_packages FROM public.coin_packages WHERE is_active = TRUE;\n  SELECT count(*)::int INTO v_total_clients FROM public.clients;\n  DELETE FROM public.order_push_signals WHERE created_at < now() - interval '24 hours';\n\n  RETURN jsonb_build_object(\n    'ok', TRUE,\n    'mode', 'supabase',\n    'server_time_jakarta', to_char(now() AT TIME ZONE 'Asia/Jakarta', 'YYYY-MM-DD HH24:MI:SS'),\n    'active_packages', v_active_packages,\n    'total_clients', v_total_clients\n  );\nEND;\n$$;\n\nGRANT USAGE ON SCHEMA public TO anon, authenticated;\nGRANT SELECT ON public.coin_packages TO anon, authenticated;\nGRANT SELECT ON public.order_push_signals TO anon, authenticated;\nGRANT EXECUTE ON FUNCTION public.rpc_keepalive_ping() TO anon, authenticated;\nGRANT EXECUTE ON FUNCTION public.rpc_client_get_status(TEXT, TEXT, TEXT, TEXT) TO anon, authenticated;\nGRANT EXECUTE ON FUNCTION public.rpc_client_consume_coins(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT) TO anon, authenticated;\nGRANT EXECUTE ON FUNCTION public.rpc_client_create_order(TEXT, TEXT, TEXT, TEXT, TEXT) TO anon, authenticated;\nGRANT EXECUTE ON FUNCTION public.rpc_client_get_logs(TEXT, INT, INT, TEXT, TEXT, TEXT) TO anon, authenticated;\nGRANT EXECUTE ON FUNCTION public.rpc_admin_login(TEXT, TEXT) TO anon, authenticated;\nGRANT EXECUTE ON FUNCTION public.rpc_admin_change_credentials(TEXT, TEXT, TEXT, TEXT) TO anon, authenticated;\nGRANT EXECUTE ON FUNCTION public.rpc_admin_get_overview(TEXT) TO anon, authenticated;\nGRANT EXECUTE ON FUNCTION public.rpc_admin_get_orders(TEXT, TEXT, INT, INT) TO anon, authenticated;\nGRANT EXECUTE ON FUNCTION public.rpc_admin_approve_order(TEXT, UUID) TO anon, authenticated;\nGRANT EXECUTE ON FUNCTION public.rpc_admin_reject_order(TEXT, UUID, TEXT) TO anon, authenticated;\nGRANT EXECUTE ON FUNCTION public.rpc_admin_expire_stale_orders(TEXT) TO anon, authenticated;\nGRANT EXECUTE ON FUNCTION public.rpc_admin_toggle_kill_switch(TEXT, BOOLEAN, BOOLEAN) TO anon, authenticated;\nGRANT EXECUTE ON FUNCTION public.rpc_admin_update_settings(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, INT, INT, BOOLEAN, BOOLEAN, TEXT, TEXT) TO anon, authenticated;\nGRANT EXECUTE ON FUNCTION public.fn_compute_package_final_price(BIGINT, NUMERIC, NUMERIC, NUMERIC) TO anon, authenticated;\nGRANT EXECUTE ON FUNCTION public.rpc_admin_manage_package(TEXT, TEXT, TEXT, TEXT, INT, INT, BIGINT, TEXT, TEXT, BOOLEAN, INT, NUMERIC, NUMERIC, NUMERIC, BOOLEAN, TEXT, INT) TO anon, authenticated;\nGRANT EXECUTE ON FUNCTION public.rpc_admin_toggle_client_block(TEXT, TEXT, BOOLEAN, TEXT) TO anon, authenticated;\nGRANT EXECUTE ON FUNCTION public.rpc_admin_set_client_access(TEXT, TEXT, BOOLEAN, TEXT) TO anon, authenticated;\nGRANT EXECUTE ON FUNCTION public.rpc_admin_reset_client_email(TEXT, TEXT) TO anon, authenticated;\nGRANT EXECUTE ON FUNCTION public.rpc_admin_get_customers(TEXT, TEXT, TEXT, INT, INT) TO anon, authenticated;\nGRANT EXECUTE ON FUNCTION public.rpc_admin_upsert_customer(TEXT, TEXT, TEXT, TEXT, TEXT) TO anon, authenticated;\nGRANT EXECUTE ON FUNCTION public.rpc_admin_delete_customer(TEXT, TEXT) TO anon, authenticated;\nGRANT EXECUTE ON FUNCTION public.rpc_admin_prune_inactive_customers(TEXT, INT) TO anon, authenticated;\nGRANT EXECUTE ON FUNCTION public.rpc_admin_adjust_customer_coins(TEXT, TEXT, TEXT, INT, TEXT) TO anon, authenticated;\nGRANT EXECUTE ON FUNCTION public.rpc_admin_set_customer_unlimited(TEXT, TEXT, INT, BOOLEAN) TO anon, authenticated;\nGRANT EXECUTE ON FUNCTION public.rpc_admin_get_customer_detail(TEXT, TEXT) TO anon, authenticated;\nGRANT EXECUTE ON FUNCTION public.rpc_admin_get_dashboard(TEXT, BOOLEAN) TO anon, authenticated;\n\nDO $$\nBEGIN\n  IF EXISTS (SELECT 1 FROM pg_publication WHERE pubname = 'supabase_realtime') THEN\n    BEGIN\n      ALTER PUBLICATION supabase_realtime ADD TABLE public.coin_packages;\n    EXCEPTION\n      WHEN duplicate_object THEN NULL;\n      WHEN OTHERS THEN NULL;\n    END;\n\n    BEGIN\n      ALTER PUBLICATION supabase_realtime ADD TABLE public.order_push_signals;\n    EXCEPTION\n      WHEN duplicate_object THEN NULL;\n      WHEN OTHERS THEN NULL;\n    END;\n  END IF;\nEND $$;\n\nNOTIFY pgrst, 'reload schema';\n";
// src/components/DocumentationView.tsx
var import_jsx_runtime = require_jsx_runtime();
var DocumentationView = () => {
	const [copiedSql, setCopiedSql] = (0, import_react.useState)(false);
	const [supabaseConnected, setSupabaseConnected] = (0, import_react.useState)(() => isSupabaseReady());
	(0, import_react.useEffect)(() => {
		return subscribeSupabaseConfigChange(() => setSupabaseConnected(isSupabaseReady()));
	}, []);
	const handleCopySql = () => {
		navigator.clipboard?.writeText(schema_default).catch(() => {});
		setCopiedSql(true);
		setTimeout(() => setCopiedSql(false), 2500);
	};
	const handleDownloadSql = () => {
		const blob = new Blob([schema_default], { type: "text/sql;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = "coin_server_supabase_schema.sql";
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
		URL.revokeObjectURL(url);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-2xl border border-slate-200 bg-white p-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-xl font-bold tracking-tight text-slate-900",
						children: "Dokumentasi Server, Skema Supabase & Kesiapan Web / APK"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-slate-500",
						children: "Panduan operasional lengkap Admin Server, aturan bisnis coin anti-ambiguitas, serta konfigurasi build produksi Web dan Android APK."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-xs font-semibold text-slate-700",
						children: [
							"Mode Koneksi Aktif:",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: supabaseConnected ? "text-emerald-700" : "text-blue-700",
								children: supabaseConnected ? "Supabase Production RPC" : "Server Preview Lokal (Siap Migrasi Supabase)"
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl border border-slate-200 bg-white p-6 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { className: "h-5 w-5 text-blue-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base font-bold text-slate-900",
								children: "1. Koneksi Supabase & Skrip SQL Lengkap"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleCopySql,
								className: "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50",
								children: [copiedSql ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5 text-emerald-700" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), copiedSql ? "Skrip SQL Tersalin" : "Salin Skrip SQL"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleDownloadSql,
								className: "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-800",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5" }), "Unduh schema.sql"]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
						className: "list-decimal space-y-2 pl-5 text-xs leading-relaxed text-slate-700",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								"Buat proyek baru di ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Supabase" }),
								", lalu buka menu ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "SQL Editor" }),
								" dan jalankan seluruh isi skrip ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono text-blue-700",
									children: "supabase/schema.sql"
								}),
								". Skrip ini membuat tabel konfigurasi kecil terpisah (",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "server_settings"
								}),
								", ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "admin_credentials"
								}),
								", ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "coin_packages"
								}),
								"), tabel bertumbuh besar ber-index (",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "clients"
								}),
								", ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "coin_orders"
								}),
								", ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "coin_logs"
								}),
								"), RLS ketat, serta fungsi RPC atomik berbasis ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "Asia/Jakarta"
								}),
								"."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								"Buka ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Project Settings → API" }),
								" di Supabase, salin ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Project URL" }),
								" dan ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "anon public key" }),
								" (JANGAN pernah menaruh ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "service_role"
								}),
								" key di aplikasi client atau APK!)."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								"Atur environment variable di file ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: ".env"
								}),
								" / Secrets: ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "VITE_SUPABASE_URL"
								}),
								", ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "VITE_SUPABASE_ANON_KEY"
								}),
								", dan ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "VITE_APP_SIGNATURE"
								}),
								" (samakan dengan kolom ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "client_app_signature"
								}),
								" di tabel ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "server_settings"
								}),
								")."
							] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
						className: "max-h-72 overflow-auto rounded-xl border border-slate-200 bg-slate-900 p-4 font-mono text-[11px] leading-relaxed text-slate-100",
						children: schema_default
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid grid-cols-1 gap-6 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-slate-200 bg-white p-6 space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-5 w-5 text-red-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base font-bold text-slate-900",
							children: "2. Keamanan Admin, Kill-Switch & Integritas"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "list-disc space-y-2 pl-5 text-xs leading-relaxed text-slate-700",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Kredensial Aman & Hashing:" }),
								" Kredensial admin disimpan di database dalam bentuk hash (",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "pgcrypto bcrypt"
								}),
								" di Supabase / ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "scrypt"
								}),
								" di server lokal) dan tidak pernah ditampilkan sebagai petunjuk di halaman Login Admin. Ubah username/password melalui menu ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Pengaturan Server" }),
								" setelah memverifikasi password lama."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Autentikasi Admin Langsung:" }),
								" Login admin memverifikasi kecocokan username dan password ter-hash tanpa pemblokiran percobaan gagal berulang maupun penguncian token sesi (",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "approve_order"
								}),
								", ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "reject_order"
								}),
								", ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "expire_stale_orders"
								}),
								", ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "update_settings"
								}),
								", ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "manage_packages"
								}),
								", ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "update_admin_credentials"
								}),
								", ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "toggle_kill_switch"
								}),
								", ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "set_client_access"
								}),
								")."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Kill-Switch Global & Blokir Client:" }),
								" Aktifkan ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "maintenance_mode"
								}),
								" untuk membebaskan transaksi & ekspor client (0 coin, tanpa mengganggu operasional client selama perbaikan), aktifkan ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "block_unauthorized_client"
								}),
								" untuk menolak build APK/Web dengan signature tidak cocok, atau blokir client tertentu per nomor WA melalui menu ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Koneksi Client" }),
								" maupun ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Pelanggan" }),
								". Setiap pembaruan paket & pembayaran di Admin otomatis tersinkronisasi ke Client dan tersimpan di snapshot cloud Client."
							] })
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-slate-200 bg-white p-6 space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Workflow, { className: "h-5 w-5 text-blue-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base font-bold text-slate-900",
							children: "3. Alur Coin, Koneksi Client & Order Otomatis WA"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "list-disc space-y-2 pl-5 text-xs leading-relaxed text-slate-700",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Modul Penghubung Server ↔ Client:" }),
								" Buka menu ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Koneksi Client" }),
								" untuk melihat Kode Server (",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "server_code"
								}),
								"), menyalin konfigurasi koneksi publik (",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: ".env"
								}),
								" / URL Supabase + Anon Key), serta mengunduh modul SDK siap pakai ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "src/lib/clientConnector.ts"
								}),
								" untuk aplikasi Web/APK eksternal."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Format HP 08 & QR Code Per Paket:" }),
								" Seluruh nomor WA pelanggan dinormalisasi ke format ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "08xxxxxxxxxx"
								}),
								" (otomatis dikonversi ke ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "628..."
								}),
								" saat membuka tautan ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "wa.me"
								}),
								"). Admin dapat mengunggah QR Code khusus untuk setiap paket sesuai nominal harganya masing-masing."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Menu Manajemen Pelanggan:" }), " Admin dapat mencari pelanggan, memberi nama & catatan CRM, menyesuaikan saldo coin (Free/Reguler/Cadangan) dengan log audit, mengaktifkan/mencabut Unlimited, mengekspor CSV, serta memblokir akses pelanggan tertentu."] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Prioritas Pemotongan:" }),
								" 1 Transaksi = 1 Coin, 1 Ekspor = 50 Coin. Selama ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "unlimited_until > now()"
								}),
								", saldo tidak dipotong. Saat normal, pemotongan berurutan: ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Coin Free" }),
								" (reset bulanan) → ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Coin Reguler" }),
								" (tidak hangus) → ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Coin Cadangan" }),
								" (reset tiap 3 bulan)."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Pelunasan Coin Cadangan:" }),
								" Pemakaian Coin Cadangan dicatat pada ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "cadangan_terpakai"
								}),
								". Saat client mendapat Coin Reguler baru, sistem otomatis melunasi hutang cadangan terlebih dahulu (",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "min(cadangan_terpakai, coin_reguler)"
								}),
								") dan mencatatnya di ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "coin_logs"
								}),
								"."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Aturan Per 3 Coin & Stop Hari Berikutnya:" }),
								" Setiap 3 coin yang dipakai menambah ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "+1 unit alokasi server"
								}),
								" (",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "server_purchase_units"
								}),
								"). Jika saldo habis, ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "stop_next_day"
								}),
								" aktif dan transaksi baru diblokir mulai hari berikutnya (WIB) hingga saldo terisi."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Pencegahan Klik Ganda & Order Gantung:" }),
								" Approval memakai row lock atomik ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "WHERE status = 'PENDING' FOR UPDATE"
								}),
								" dan order pending kedaluwarsa otomatis setelah 24 jam (",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "EXPIRED"
								}),
								")."
							] })
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl border border-slate-200 bg-white p-6 space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "h-5 w-5 text-blue-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base font-bold text-slate-900",
						children: "4. Panduan Build Produksi Web & APK Android"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 gap-4 md:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2 text-xs text-slate-700",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "flex items-center gap-1.5 font-bold text-slate-900",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-4 w-4 text-blue-700" }), "Build Web & Obfuscation Produksi"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"Konfigurasi ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "vite.config.ts"
								}),
								" sudah menonaktifkan ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "sourcemap"
								}),
								", membuang ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "console/debugger"
								}),
								", serta mengacak nama berkas chunk (",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "assets/[hash].js"
								}),
								") saat menjalankan:"
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
								className: "rounded-lg bg-slate-900 p-3 font-mono text-[11px] text-slate-100",
								children: "npm run build"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Untuk hemat egress: Client hanya memanggil RPC saat halaman dibuka, tombol segarkan ditekan, atau transaksi dijalankan. Paket coin di-cache lokal dengan TTL 5 menit, dan QR Code dikompresi maksimal 300 KB." })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2 text-xs text-slate-700",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "flex items-center gap-1.5 font-bold text-slate-900",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "h-4 w-4 text-red-600" }), "Konversi ke Android APK (Capacitor / WebView)"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
							className: "list-decimal space-y-1.5 pl-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									"Siapkan ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: ".env.production"
									}),
									" berisi ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: "VITE_SUPABASE_URL"
									}),
									" dan ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: "VITE_SUPABASE_ANON_KEY"
									}),
									" lalu jalankan ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: "npm run build"
									}),
									" agar folder ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: "dist/"
									}),
									" terhubung langsung ke Supabase."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									"Bungkus ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: "dist/"
									}),
									" menggunakan Capacitor (",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: "npx cap init && npx cap add android && npx cap sync"
									}),
									") dan build APK di Android Studio."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Tautan WhatsApp & QR:" }),
									" Tombol WhatsApp memakai ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: "https://wa.me/..."
									}),
									" dengan ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: "target=\"_blank\""
									}),
									" agar Android Intent otomatis membuka aplikasi WhatsApp tanpa memicu layar blank."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Notifikasi & Pop-Up Order Masuk APK:" }),
									" Panel Admin otomatis menampilkan pop-up order masuk disertai nada peringatan, getar perangkat, API ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: "Notification"
									}),
									", serta hook native ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: "window.AndroidBridge.onNewCoinOrder(json)"
									}),
									", event DOM ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: "coinserver:new-order"
									}),
									", dan ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: "Capacitor.Plugins.LocalNotifications"
									}),
									" untuk notifikasi tray Android APK."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Ikon Aplikasi Android & WebAPK:" }),
									" Ikon resmi ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Mahika Tech" }),
									" sudah tersedia dalam format PNG (",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: "pwa-192x192.png"
									}),
									", ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: "pwa-512x512.png"
									}),
									", ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: "pwa-maskable-512x512.png"
									}),
									", ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: "apple-touch-icon.png"
									}),
									") dan terpasang di Web App Manifest untuk instalasi langsung di Android maupun dibundel ke Capacitor APK."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Penanganan Offline APK:" }),
									" Aplikasi dilengkapi ErrorBoundary, pendeteksi status jaringan (",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: "online/offline"
									}),
									"), serta try/catch pada penyimpanan lokal sehingga tidak akan ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "force close" }),
									" saat sinyal terputus."
								] })
							]
						})]
					})]
				})]
			})
		]
	});
};
export { DocumentationView };
