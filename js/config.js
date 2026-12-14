// =====================================================================
// SETTINGS — the only file you need to edit to connect Supabase.
// =====================================================================
window.CONFIG = {
  // From Supabase: Project Settings → API (or "Connect" button).
  // Leave empty to run in DEMO MODE: nothing is uploaded, and the last
  // page offers the recordings as downloads (useful for local testing).
  SUPABASE_URL: "https://wykbjzqbhkvbeiqziotv.supabase.co",
  SUPABASE_KEY: "sb_publishable_AGo2poNTexm80vVW_0IEQA_oRCUacwT",   // public by design — never put the secret/service_role key here

  BUCKET: "recordings",
  TABLE: "sessions",
  PAYOUT_TABLE: "payouts",   // GoPay numbers, kept apart from the research data

  // Audio is saved as mono 16-bit WAV at this sample rate.
  // 22050 Hz keeps the full speech range and keeps files small.
  SAMPLE_RATE: 22050,

  MONOLOGUE: { max_seconds: 180, min_seconds: 120 },
  PICTURE:   { max_seconds: 90,  min_seconds: 60 },
  MIC_TEST_SECONDS: 5,

  // Data collection closed at this moment (23:59 Korea time = 21:59 WIB).
  // Pages opened after it run as a DEMO: a banner says collection is closed,
  // nothing is uploaded, no minimum times, questions can be skipped.
  // "" = collect data again.
  CLOSES_AT: "2026-11-29T23:59:00+09:00",

  // Bump this whenever prompts/pictures/questions change, so sessions
  // recorded with different materials can be told apart.
  STUDY_VERSION: "0.16-closed-demo",
};

// Closed → demo: switch uploads off before anything else loads.
CONFIG.CLOSED = !!CONFIG.CLOSES_AT && Date.now() >= Date.parse(CONFIG.CLOSES_AT);
if (CONFIG.CLOSED) { CONFIG.SUPABASE_URL = ""; CONFIG.SUPABASE_KEY = ""; }
