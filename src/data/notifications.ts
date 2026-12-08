export type NotificationKind = "invoice" | "payment" | "quote" | "system";

export type NotificationItem = {
  id: string;
  kind: NotificationKind;
  title: string;
  description: string;
  date: string;
  read: boolean;
};

/**
 * Demo notifications for the header panel. Replace them with records from your
 * notifications API when you connect a backend.
 */
export const notifications: NotificationItem[] = [
  {
    id: "ntf_001",
    kind: "payment",
    title: "Payment received",
    description: "Brightline Design paid invoice INV-2026-0184 in full.",
    date: "2026-12-08",
    read: false,
  },
  {
    id: "ntf_002",
    kind: "invoice",
    title: "Invoice overdue",
    description: "INV-2026-0178 for Harbor & Co. is past its due date.",
    date: "2026-12-07",
    read: false,
  },
  {
    id: "ntf_003",
    kind: "quote",
    title: "Quote accepted",
    description: "Brightline Design accepted quote QUO-2026-0042.",
    date: "2026-12-05",
    read: true,
  },
  {
    id: "ntf_004",
    kind: "system",
    title: "Weekly summary ready",
    description: "Your sales and expense digest for last week is available.",
    date: "2026-12-02",
    read: true,
  },
];
