export type PackageType = 'COIN' | 'UNLIMITED' | 'NEGO';
export type OrderStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'EXPIRED';
export type ActionType = 'TRANSAKSI' | 'EKSPOR';
export type CustomerFilterType = 'ALL' | 'ACTIVE' | 'UNLIMITED' | 'LOW_COIN' | 'STOP_NEXT_DAY' | 'BLOCKED';

export interface CoinPackage {
  id: string;
  name: string;
  package_type: PackageType;
  coin_amount: number;
  duration_months: number;
  price_idr: number;
  service_fee_percent?: number;
  tax_percent?: number;
  discount_percent?: number;
  promo_active?: boolean;
  promo_poster_url?: string;
  promo_interval_minutes?: number;
  description: string;
  qr_code_url: string;
  is_active: boolean;
  sort_order: number;
}

export interface PackagePricingBreakdown {
  basePrice: number;
  serviceFeePercent: number;
  taxPercent: number;
  discountPercent: number;
  serviceFeeAmount: number;
  taxAmount: number;
  discountAmount: number;
  finalPrice: number;
  hasAdjustments: boolean;
}

export function computePackagePricing(
  pkg: Pick<
    CoinPackage,
    'package_type' | 'price_idr' | 'service_fee_percent' | 'tax_percent' | 'discount_percent'
  >
): PackagePricingBreakdown {
  if (pkg.package_type === 'NEGO') {
    return {
      basePrice: 0,
      serviceFeePercent: 0,
      taxPercent: 0,
      discountPercent: 0,
      serviceFeeAmount: 0,
      taxAmount: 0,
      discountAmount: 0,
      finalPrice: 0,
      hasAdjustments: false,
    };
  }
  const basePrice = Math.max(0, Math.round(Number(pkg.price_idr) || 0));
  const serviceFeePercent = Math.min(Math.max(Number(pkg.service_fee_percent) || 0, 0), 100);
  const taxPercent = Math.min(Math.max(Number(pkg.tax_percent) || 0, 0), 100);
  const discountPercent = Math.min(Math.max(Number(pkg.discount_percent) || 0, 0), 100);

  const discountAmount = Math.round((basePrice * discountPercent) / 100);
  const serviceFeeAmount = Math.round((basePrice * serviceFeePercent) / 100);
  const taxAmount = Math.round((basePrice * taxPercent) / 100);
  const finalPrice = Math.max(0, basePrice - discountAmount + serviceFeeAmount + taxAmount);

  return {
    basePrice,
    serviceFeePercent,
    taxPercent,
    discountPercent,
    serviceFeeAmount,
    taxAmount,
    discountAmount,
    finalPrice,
    hasAdjustments: serviceFeePercent > 0 || taxPercent > 0 || discountPercent > 0,
  };
}

export interface ServerSettings {
  server_code: string;
  admin_wa: string;
  bank_name: string;
  bank_account_no: string;
  bank_account_name: string;
  qr_code_url: string;
  default_free_coins: number;
  default_cadangan_coins: number;
  maintenance_mode: boolean;
  block_unauthorized_client: boolean;
  client_app_signature: string;
  updated_at?: string;
}

export interface PaymentInfo {
  admin_wa: string;
  bank_name: string;
  bank_account_no: string;
  bank_account_name: string;
  qr_code_url: string;
  default_free_coins: number;
  default_cadangan_coins: number;
  config_updated_at?: string;
}

export interface ClientBalanceState {
  no_wa: string;
  customer_name?: string;
  coin_free: number;
  coin_reguler: number;
  coin_cadangan: number;
  total_coins: number;
  cadangan_terpakai: number;
  unlimited_until: string | null;
  is_unlimited: boolean;
  stop_next_day: boolean;
  stop_triggered_date: string | null;
  is_blocked_next_day: boolean;
  low_coin_warning: boolean;
  used_coin_accumulator: number;
  server_purchase_units: number;
  free_reset_month: string;
  cadangan_reset_at: string;
  client_email?: string;
  email_bound?: boolean;
  bebas_device?: boolean;
  maintenance_mode?: boolean;
}

export interface CoinOrder {
  id: string;
  order_code: string;
  no_wa: string;
  package_id?: string;
  package_name: string;
  package_type: PackageType;
  coin_amount: number;
  duration_months: number;
  amount_idr: number;
  qr_code_url?: string;
  status: OrderStatus;
  expires_at: string;
  processed_at?: string | null;
  processed_by?: string | null;
  notes?: string;
  created_at: string;
}

export interface CoinLog {
  id: number;
  tipe_mutasi: string;
  perubahan_coin: number;
  saldo_setelah: number;
  referensi_kode: string;
  waktu: string;
}

export interface ClientStatusResponse {
  client: ClientBalanceState;
  payment_info: PaymentInfo;
  recent_orders: CoinOrder[];
  server_time_jakarta: string;
  maintenance_mode?: boolean;
}

export interface ClientCloudSyncSnapshot {
  packages: CoinPackage[];
  payment_info: PaymentInfo | null;
  maintenance_mode: boolean;
  config_updated_at: string;
  synced_at: string;
}

export type ClientSyncEventType = 'ORDER_APPROVED' | 'BALANCE_UPDATED' | 'CONFIG_UPDATED';

export interface ClientSyncEventPayload {
  reason: string;
  event: ClientSyncEventType;
  no_wa?: string;
  order_code?: string;
  package_name?: string;
  package_type?: PackageType;
  coin_amount?: number;
  duration_months?: number;
  settled_cadangan?: number;
  total_coins?: number;
  synced_at: string;
}

export interface AdminApproveOrderResult {
  success: boolean;
  order_code: string;
  no_wa: string;
  settled_cadangan: number;
  package_name?: string;
  package_type?: PackageType;
  coin_amount?: number;
  duration_months?: number;
  total_coins?: number;
}

export interface AdminClientRow {
  no_wa: string;
  customer_name: string;
  customer_notes: string;
  coin_free: number;
  coin_reguler: number;
  coin_cadangan: number;
  cadangan_terpakai: number;
  unlimited_until: string | null;
  stop_next_day: boolean;
  stop_triggered_date: string | null;
  server_purchase_units: number;
  used_coin_accumulator: number;
  is_blocked: boolean;
  block_reason: string;
  client_email?: string;
  email_bound_at?: string | null;
  created_at?: string;
  updated_at: string;
}

export interface AdminCustomerStats {
  total_customers: number;
  active_unlimited: number;
  low_coin_count: number;
  blocked_count: number;
  total_server_units: number;
}

export interface AdminCustomersResponse {
  stats: AdminCustomerStats;
  customers: AdminClientRow[];
}

export interface AdminCustomerDetailResponse {
  customer: AdminClientRow;
  orders: CoinOrder[];
  logs: CoinLog[];
}

export interface AdminOverviewResponse {
  pending_count: number;
  total_server_purchase_units: number;
  settings: ServerSettings;
  packages: CoinPackage[];
  clients: AdminClientRow[];
}

export type DashboardMetricKey =
  | 'active_customers'
  | 'active_unlimited'
  | 'low_coin'
  | 'pending_orders'
  | 'approved_orders'
  | 'blocked_stopped';

export interface DashboardStats {
  total_customers: number;
  active_customers: number;
  active_unlimited: number;
  low_coin_count: number;
  blocked_or_stopped_count: number;
  pending_orders_count: number;
  approved_orders_count: number;
  approved_revenue_idr: number;
  total_server_units: number;
}

export interface OrderChartBucket {
  key: string;
  label: string;
  range_label: string;
  total: number;
  approved: number;
  pending: number;
  other: number;
  revenue_idr: number;
}

export interface AdminDashboardResponse {
  stats: DashboardStats;
  weekly_orders: OrderChartBucket[];
  monthly_orders: OrderChartBucket[];
  clients: AdminClientRow[];
  recent_orders: CoinOrder[];
}

export interface AdminSession {
  token: string;
  username: string;
  expires_at: string;
}
