// src/lib/supabaseClient.ts
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabaseUrlDocker = process.env.NEXT_PUBLIC_SUPABASE_URL_DOCKER!;
const supabaseKeyDocker = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY_DOCKER!;

export const supabase = createClient(supabaseUrl, supabaseKey);
export const supabaseDocker = createClient(supabaseUrlDocker, supabaseKeyDocker);
