// Kcal Killer 雲端設定（這兩個值本來就公開放在網頁裡，安全靠資料庫 RLS 鎖住）
// 不要把 Secret key／service_role／資料庫密碼放進這個資料夾
window.TIEDIARY_CONFIG = {
  supabaseUrl: "https://adesumubyrqnooxmqkej.supabase.co",
  supabaseKey: "sb_publishable_2_B4FUqsHQGnoip_CLH6Og_i69PjxYl",
  aiUrl: "https://kcal-killer-ai.frankgood4707.workers.dev",   // AI 中繼站（Cloudflare Worker，金鑰藏在那裡）
};
