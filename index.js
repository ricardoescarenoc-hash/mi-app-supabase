import { createClient } from '@supabase/supabase-js'

// Pega tus datos de Supabase aquí
const supabaseUrl = 'https://flsxvjiupxannrxncsxk.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZsc3h2aml1cHhhbm5yeG5jc3hrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzczNDE5OTYsImV4cCI6MjA5MjkxNzk5Nn0.iAWYrM784ufYGdQwKCGaAqtXsEBJ23fZkpI3HhC6RRY'

const supabase = createClient(supabaseUrl, supabaseKey)

// Ejemplo: obtener datos
async function obtenerDatos() {
    console.log("Ejecutando consulta...")

    const { data, error } = await supabase
        .from('estudiantes')
        .select('*')

    console.log("DATA:", data)
    console.log("ERROR:", error)
}

obtenerDatos()