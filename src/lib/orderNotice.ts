import type { ClientSyncEventPayload, CoinOrder, PackageType } from './types';

export interface ApprovedPurchaseNotice {
  order_code: string;
  package_name?: string;
  package_type?: PackageType;
  coin_amount?: number;
  duration_months?: number;
  settled_cadangan?: number;
  total_coins?: number;
  approved_at?: string;
}

const PENDING_ORDERS_KEY_PREFIX = 'mahika_pending_orders_v1_';
const SEEN_APPROVED_KEY_PREFIX = 'mahika_seen_approved_v1_';
const RECENT_APPROVAL_WINDOW_MS = 3 * 60 * 1000;

function readStringArray(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function writeStringArray(key: string, items: string[], maxItems = 30): void {
  try {
    localStorage.setItem(key, JSON.stringify(items.slice(-maxItems)));
  } catch {
    // Abaikan jika WebView memblokir localStorage
  }
}

export function recordTrackedPendingOrder(noWa: string, orderCode: string): void {
  if (!noWa || !orderCode) return;
  const key = `${PENDING_ORDERS_KEY_PREFIX}${noWa}`;
  const set = new Set(readStringArray(key));
  set.add(orderCode);
  writeStringArray(key, Array.from(set));
}

export function markOrderApprovedSeen(noWa: string, orderCode: string): void {
  if (!noWa || !orderCode) return;
  const pendingKey = `${PENDING_ORDERS_KEY_PREFIX}${noWa}`;
  const seenKey = `${SEEN_APPROVED_KEY_PREFIX}${noWa}`;

  const pendingSet = new Set(readStringArray(pendingKey));
  pendingSet.delete(orderCode);
  writeStringArray(pendingKey, Array.from(pendingSet));

  const seenSet = new Set(readStringArray(seenKey));
  seenSet.add(orderCode);
  writeStringArray(seenKey, Array.from(seenSet));
}

export function detectNewlyApprovedOrder(
  noWa: string,
  recentOrders: CoinOrder[],
  totalCoins?: number
): ApprovedPurchaseNotice | null {
  if (!noWa || recentOrders.length === 0) return null;

  const pendingKey = `${PENDING_ORDERS_KEY_PREFIX}${noWa}`;
  const seenKey = `${SEEN_APPROVED_KEY_PREFIX}${noWa}`;
  const pendingSet = new Set(readStringArray(pendingKey));
  const seenSet = new Set(readStringArray(seenKey));

  let newlyApproved: ApprovedPurchaseNotice | null = null;
  const nowMs = Date.now();

  for (const ord of recentOrders) {
    if (ord.status === 'PENDING') {
      pendingSet.add(ord.order_code);
      continue;
    }

    if (ord.status === 'APPROVED') {
      if (!seenSet.has(ord.order_code)) {
        const wasPending = pendingSet.has(ord.order_code);
        const approvedTimeStr = ord.processed_at || ord.created_at;
        const approvedMs = approvedTimeStr ? new Date(approvedTimeStr).getTime() : 0;
        const isFreshApproval =
          Number.isFinite(approvedMs) && nowMs - approvedMs <= RECENT_APPROVAL_WINDOW_MS;

        if ((wasPending || isFreshApproval) && !newlyApproved) {
          newlyApproved = {
            order_code: ord.order_code,
            package_name: ord.package_name,
            package_type: ord.package_type,
            coin_amount: ord.coin_amount,
            duration_months: ord.duration_months,
            total_coins: totalCoins,
            approved_at: approvedTimeStr,
          };
        }
        seenSet.add(ord.order_code);
      }
      pendingSet.delete(ord.order_code);
    } else {
      pendingSet.delete(ord.order_code);
    }
  }

  writeStringArray(pendingKey, Array.from(pendingSet));
  writeStringArray(seenKey, Array.from(seenSet));
  return newlyApproved;
}

export function buildNoticeFromSyncPayload(
  noWa: string,
  payload: ClientSyncEventPayload
): ApprovedPurchaseNotice | null {
  if (
    payload.event !== 'ORDER_APPROVED' ||
    !payload.order_code ||
    (payload.no_wa && payload.no_wa !== noWa)
  ) {
    return null;
  }

  const seenKey = `${SEEN_APPROVED_KEY_PREFIX}${noWa}`;
  const seenSet = new Set(readStringArray(seenKey));
  if (seenSet.has(payload.order_code)) {
    return null;
  }

  markOrderApprovedSeen(noWa, payload.order_code);
  return {
    order_code: payload.order_code,
    package_name: payload.package_name,
    package_type: payload.package_type,
    coin_amount: payload.coin_amount,
    duration_months: payload.duration_months,
    settled_cadangan: payload.settled_cadangan,
    total_coins: payload.total_coins,
    approved_at: payload.synced_at,
  };
}
