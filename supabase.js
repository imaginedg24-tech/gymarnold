
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm'

// --- CONFIGURACIÓN DE SUPABASE ---
// ¡REEMPLAZA ESTOS VALORES CON LOS DE TU PROYECTO DE SUPABASE!
const SUPABASE_URL = 'https://himygeclpujbxbldlhin.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhpbXlnZWNscHVqYnhibGRsaGluIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk3MjAzMjEsImV4cCI6MjA4NTI5NjMyMX0.CXZ8sSNSg4lNzgy7TtnV5pR8mzenvS4eU7_ceZMLk7g';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
