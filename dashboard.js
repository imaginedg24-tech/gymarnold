import { supabase } from "./supabase.js";

const tabla = document.getElementById('lista-alumnos');

// 1. Verificar sesión al cargar
async function validarSesion() {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
        // Si no hay sesión, volver al login
        window.location.href = "index.html";
    }
}
validarSesion();

// 2. Cargar Inscripciones
async function cargarDatos() {
    // Asumimos que la tabla se llama 'inscripciones'
    // Y que tiene columnas: nombre, cursos, dni, telefono, created_at
    const { data, error } = await supabase
        .from('inscripciones')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        console.error("Error al cargar datos:", error);
        tabla.innerHTML = "<tr><td colspan='5'>Error cargando datos...</td></tr>";
        return;
    }

    renderizarTabla(data);
}

function renderizarTabla(inscripciones) {
    tabla.innerHTML = "";
    inscripciones.forEach((d) => {
        // Manejo de fecha (created_at es UTC por defecto)
        const fecha = d.created_at
            ? new Date(d.created_at).toLocaleString()
            : (d.fecha ? new Date(d.fecha).toLocaleString() : "---");

        // Manejo de cursos (si es array lo unimos, si no lo mostramos tal cual)
        const cursosStr = Array.isArray(d.cursos) ? d.cursos.join(", ") : (d.cursos || "---");

        // DNI reemplaza al campo 'correo' que no existía en el registro

        tabla.innerHTML += `
            <tr>
                <td>${d.nombre || "S/D"}</td>
                <td>${cursosStr}</td>
                <td>${d.dni || "---"}</td>
                <td>${d.telefono || "---"}</td>
                <td>${fecha}</td>
            </tr>
        `;
    });
}

// Iniciar carga
cargarDatos();

// Opcional: Escuchar cambios de auth para redirigir si hacen logout
supabase.auth.onAuthStateChange((event, session) => {
    if (event === 'SIGNED_OUT') {
        window.location.href = "index.html";
    }
});