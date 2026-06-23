export type Project = {
  id: string;
  index: string;
  name: string;
  role: string;
  problem: string;
  solution: string[];
  results: { metric: string; label: string }[];
  stack: string[];
};

export const projects: Project[] = [
  {
    id: "smartstore-woo",
    index: "01",
    name: "Smartstore (Visma) ↔ WooCommerce Integration Platform",
    role: "Lead Backend Developer",
    problem:
      "Client needed automatic, two-way synchronization between their Visma ERP and WooCommerce — products, stock, orders, and customers — without manual intervention.",
    solution: [
      "Designed a custom integration platform for product, stock, order and customer sync",
      "Webhook-driven event pipeline with retry and idempotency guarantees",
      "REST API layer bridging ERP entities to WooCommerce data model",
    ],
    results: [
      { metric: "70%", label: "Manual ops reduced" },
      { metric: "100%", label: "Inventory accuracy" },
      { metric: "Auto", label: "Order processing" },
    ],
    stack: ["WooCommerce", "PHP", "REST API", "Smartstore", "MySQL", "Webhooks"],
  },
  {
    id: "multi-gateway-payments",
    index: "02",
    name: "Multi-Gateway Payment Integration System",
    role: "Senior WooCommerce Engineer",
    problem:
      "Client required several regional payment methods with reliable order-status synchronization across gateways and the storefront.",
    solution: [
      "Implemented unified payment workflows across Dintero, Klarna and Stripe",
      "Webhook-based status updates with signature verification",
      "Failure recovery + reconciliation jobs to keep orders consistent",
    ],
    results: [
      { metric: "3+", label: "Gateways unified" },
      { metric: "↓", label: "Payment failures" },
      { metric: "↑", label: "Checkout reliability" },
    ],
    stack: ["WooCommerce", "Dintero", "Klarna", "Stripe", "PHP", "Webhooks"],
  },
  {
    id: "product-automation",
    index: "03",
    name: "WooCommerce Product Automation Engine",
    role: "Backend Engineer",
    problem:
      "Catalog management was manual: new arrivals, sale products and merchandising required constant editorial effort.",
    solution: [
      "Built dynamic merchandising rules (new arrivals, sale, featured)",
      "Scheduled WP Cron jobs to recompute collections",
      "Meta Box-powered admin controls for marketers",
    ],
    results: [
      { metric: "↓", label: "Manual catalog work" },
      { metric: "↑", label: "Product visibility" },
      { metric: "24/7", label: "Auto merchandising" },
    ],
    stack: ["WooCommerce", "PHP", "Meta Box", "WP Cron"],
  },
  {
    id: "logistics-fulfillment",
    index: "04",
    name: "Logistics & Fulfillment Automation Platform",
    role: "Integration Engineer",
    problem:
      "Shipping and fulfillment lived outside WooCommerce — manual label creation, missed tracking, slow customer updates.",
    solution: [
      "Connected WooCommerce to Logistra and Profark via REST APIs",
      "Automated label generation, tracking sync and order status flow",
      "Background workers handling retries and edge cases",
    ],
    results: [
      { metric: "Auto", label: "Shipping workflow" },
      { metric: "↑", label: "Tracking accuracy" },
      { metric: "↓", label: "Manual fulfillment" },
    ],
    stack: ["WooCommerce", "Logistra", "Profark", "REST APIs", "PHP"],
  },
  {
    id: "performance",
    index: "05",
    name: "WooCommerce Performance Optimization",
    role: "Senior Backend Engineer",
    problem:
      "Slow checkout, large catalog, heavy database queries — store performance was degrading conversion and customer experience.",
    solution: [
      "Profiled and rewrote hot-path SQL, added targeted indexes",
      "Introduced Redis-backed object & fragment caching",
      "Tuned WP Engine config and front-end asset pipeline",
    ],
    results: [
      { metric: "↑", label: "Page load speed" },
      { metric: "↓", label: "DB query load" },
      { metric: "↑", label: "Checkout conversion" },
    ],
    stack: ["WooCommerce", "MySQL", "PHP", "Redis", "WP Engine"],
  },
];
