CREATE TABLE IF NOT EXISTS snapshots (
  day TEXT PRIMARY KEY,
  fetched_at TEXT NOT NULL,
  node_count INTEGER NOT NULL DEFAULT 0,
  protocol_count INTEGER NOT NULL DEFAULT 0,
  region_count INTEGER NOT NULL DEFAULT 0,
  protocols TEXT NOT NULL DEFAULT '{}',
  regions TEXT NOT NULL DEFAULT '{}',
  sources TEXT NOT NULL DEFAULT '[]'
);

CREATE TABLE IF NOT EXISTS subscriptions (
  day TEXT NOT NULL,
  kind TEXT NOT NULL,
  content TEXT NOT NULL,
  bytes INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (day, kind)
);
