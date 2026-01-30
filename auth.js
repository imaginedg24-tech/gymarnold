import { supabase } from "./supabase.js";

// Registrar usuario y guardar datos adicionales
export const registrarUsuario = async (email, password, nombre) => {
  // 1. Crear usuario en Auth
  const { data, error } = await supabase.auth.signUp({
    email: email,
    password: password,
    options: {
      data: {
        nombre: nombre,
        rol: 'cliente' // Se guarda en user_metadata
      }
    }
  });

  if (error) throw error;
  return data;
};

// Login
export const iniciarSesion = async (email, password) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  });

  if (error) throw error;
  return data;
};

// Logout
export const cerrarSesion = async () => {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
};