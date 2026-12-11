// Isi dua nilai ini dari Supabase: Project Settings -> API
// Pakai anon/public key SAJA. JANGAN pernah memasukkan service_role key.
const SB_URL='https://lujdcovglegztjclwedk.supabase.co';
const SB_KEY='sb_publishable_DeahNb3kOGeHAS8gcQLbFw_UMuij6ie';
const SB=(window.supabase&&!/GANTI_DENGAN/.test(SB_URL+SB_KEY))?window.supabase.createClient(SB_URL,SB_KEY):null;
