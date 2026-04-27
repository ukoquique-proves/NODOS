import { createClient } from '@supabase/supabase-js'

// Inicialización de Supabase
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Configuración de acceso simple por nodo
const NODE_ACCESS = {
    'nancy123': 'nancy',
    'julio456': 'julio',
    'troya999': 'dashboard'
};

let currentRole = null;

// Router simple para manejar las vistas
const router = {
    renderNav: (role) => {
        const nav = document.getElementById('bottom-nav');
        if (!nav) return;

        if (!role) {
            nav.classList.add('hidden');
            return;
        }

        nav.classList.remove('hidden');
        
        if (role === 'dashboard') {
            nav.innerHTML = `
                <button data-route="dashboard">🏠</button>
                <button data-route="nancy">🍊 Nancy</button>
                <button data-route="julio">🌿 Julio</button>
                <button id="btn-logout">🚪</button>
            `;
        } else if (role === 'nancy') {
            nav.innerHTML = `
                <button data-route="nancy">🍊 Nancy</button>
                <button id="btn-logout">🚪</button>
            `;
        } else if (role === 'julio') {
            nav.innerHTML = `
                <button data-route="julio">🌿 Julio</button>
                <button id="btn-logout">🚪</button>
            `;
        }
        
        // Re-asignar evento de logout ya que el nav se reconstruye
        document.getElementById('btn-logout')?.addEventListener('click', () => {
            currentRole = null;
            router.load('login');
        });
    },
    load: (view) => {
        const content = document.getElementById('main-content');
        if (!content) return;

        // Si no hay rol y no es la vista de login, forzar login
        if (!currentRole && view !== 'login') {
            router.load('login');
            return;
        }

        // Bloquear acceso si el rol no coincide (excepto para Troya que ve todo)
        if (currentRole && currentRole !== 'dashboard' && currentRole !== view && view !== 'login') {
            // Si el usuario intenta ir a una ruta no permitida, lo devolvemos a su home
            router.load(currentRole);
            return;
        }

        switch(view) {
            case 'login':
                router.renderNav(null);
                content.innerHTML = `
                    <h2 class="tecno-rural">Acceso al Nodo</h2>
                    <div class="login-container">
                        <input type="password" id="node-key" placeholder="Ingrese su clave de nodo...">
                        <button class="big-button" id="btn-login">ENTRAR</button>
                    </div>
                `;
                document.getElementById('btn-login')?.addEventListener('click', handleLogin);
                break;
            case 'nancy':
                router.renderNav('nancy');
                content.innerHTML = `
                    <h2 class="tecno-rural">Nodo Maldonado</h2>
                    <p>Módulo de Producción de Sampa</p>
                    <button class="big-button" id="btn-recojo">SOLICITAR RECOJO</button>
                    <button class="big-button alert" id="btn-emergencia">EMERGENCIA</button>
                `;
                document.getElementById('btn-recojo')?.addEventListener('click', notifyRecojo);
                document.getElementById('btn-emergencia')?.addEventListener('click', notifyEmergencia);
                break;
            case 'julio':
                router.renderNav('julio');
                content.innerHTML = `
                    <h2 class="tecno-rural">Nodo Camalotes</h2>
                    <p>Producción de Pemmican y Salud</p>
                    <div class="card">
                        <label>Estado de Salud:</label>
                        <input type="range" id="salud-input" min="1" max="10" value="7">
                    </div>
                    <button class="big-button" id="btn-save-salud">REGISTRAR PARÁMETROS</button>
                `;
                document.getElementById('btn-save-salud')?.addEventListener('click', saveSalud);
                break;
            default: // Dashboard de Troya
                router.renderNav('dashboard');
                content.innerHTML = `
                    <h2 class="tecno-rural">Troya Central</h2>
                    <div id="status-grid">
                        <p>Estado de Nodos en Tiempo Real...</p>
                    </div>
                `;
        }
    }
};

function handleLogin() {
    const key = document.getElementById('node-key')?.value;
    const role = NODE_ACCESS[key];
    
    if (role) {
        currentRole = role;
        router.load(role);
    } else {
        alert("Clave de nodo incorrecta.");
    }
}

// Inicializar la app y delegación de eventos
document.addEventListener('DOMContentLoaded', () => {
    router.load('login');

    // Delegación de eventos para la navegación
    document.getElementById('bottom-nav')?.addEventListener('click', (e) => {
        const route = e.target.closest('button')?.dataset.route;
        if (route) {
            router.load(route);
        }
    });
});

// Funciones de interacción conectadas al Orquestador Local
async function notifyRecojo() {
    try {
        const response = await fetch('http://localhost:3000/api/update-node', {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'X-Node-Role': currentRole // Enviamos el rol actual para validación en el servidor
            },
            body: JSON.stringify({
                node_id: 'maldonado-nancy',
                data: {
                    type: 'recojo_sampa',
                    message: 'Nancy ha solicitado el recojo de una tanda de Sampa.',
                    is_critical: false
                }
            })
        });
        
        const result = await response.json();
        if (result.status === 'success') {
            alert("✅ Solicitud de recojo enviada con éxito.");
        } else {
            throw new Error(result.error);
        }
    } catch (error) {
        console.error("Error al notificar recojo:", error);
        alert("❌ Error al conectar con el servidor local.");
    }
}

async function notifyEmergencia() {
    try {
        await fetch('http://localhost:3000/api/update-node', {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'X-Node-Role': currentRole
            },
            body: JSON.stringify({
                node_id: 'maldonado-nancy',
                data: {
                    type: 'emergencia',
                    message: '🚨 EMERGENCIA EN NODO MALDONADO',
                    is_critical: true
                }
            })
        });
        alert("🚨 Alerta de emergencia enviada.");
    } catch (error) {
        alert("❌ Error crítico de comunicación.");
    }
}

async function saveSalud() {
    const saludInput = document.getElementById('salud-input');
    const saludVal = saludInput ? Number(saludInput.value) : 7;
    try {
        await fetch('http://localhost:3000/api/update-node', {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'X-Node-Role': currentRole
            },
            body: JSON.stringify({
                node_id: 'camalotes-julio',
                data: {
                    type: 'salud',
                    valor: saludVal,
                    message: `Julio reporta estado de salud: ${saludVal}/10`,
                    is_critical: saludVal < 4
                }
            })
        });
        alert("✅ Parámetros registrados.");
    } catch (error) {
        alert("❌ Error al registrar parámetros.");
    }
}
