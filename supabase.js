// ─── SUPABASE CONFIG ─────────────────────────────────────────────────────────
// Project ID : oltooeqyomecyrztfzax
// Project URL: https://oltooeqyomecyrztfzax.supabase.co

const SUPABASE_URL = 'https://oltooeqyomecyrztfzax.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_vcrAneMFKELU_gbJSO0D3w_zAAKkhIu';

// ─── INIT CLIENT ─────────────────────────────────────────────────────────────
// Requires supabase-js library loaded before this file.
// In your HTML, load it like this (in order):
//
//   <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
//   <script src="supabase.js"></script>
//
// OR if using this file locally alongside a downloaded supabase-js bundle:
//
//   <script src="supabase-lib.js"></script>
//   <script src="supabase.js"></script>

const { createClient } = supabase;
const client = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ─── AUTH HELPERS ─────────────────────────────────────────────────────────────

async function getCurrentUser() {
    const { data: { user } } = await client.auth.getUser();
    return user;
}

async function signUp(email, password) {
    const { data, error } = await client.auth.signUp({ email, password });
    return { data, error };
}

async function signIn(email, password) {
    const { data, error } = await client.auth.signInWithPassword({ email, password });
    return { data, error };
}

async function signOut() {
    const { error } = await client.auth.signOut();
    return { error };
}

// ─── ORDERS HELPERS ───────────────────────────────────────────────────────────

async function placeOrder(flavor, quantity) {
    const user = await getCurrentUser();
    if (!user) return { error: { message: 'Not logged in' } };

    const { data, error } = await client.from('orders').insert({
        user_id: user.id,
        flavor: flavor,
        quantity: quantity
    });
    return { data, error };
}

async function getUserOrders() {
    const user = await getCurrentUser();
    if (!user) return { data: [], error: { message: 'Not logged in' } };

    const { data, error } = await client
        .from('orders')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });
    return { data, error };
}
