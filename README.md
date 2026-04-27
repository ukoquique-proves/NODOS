# SGN - Sistema de Gestión de Nodos

Sistema de gestión logística y operativa para la red de nodos de soberanía alimentaria y tecnológica (Montevideo, Maldonado e Interior). Basado en la arquitectura híbrida de **Nodo Troya** https://github.com/HectorCorbellini/nodoTroya (fuente desactualizada)

## 🌿 Concepto Operativo
Este sistema centraliza la producción de alimentos (Sampa, Pemmican), la logística de recojo y la comunicación crítica entre nodos, priorizando la **soberanía tecnológica** y la **discreción operativa**.

## 🚀 Arquitectura Técnica
- **Frontend**: Vanilla JS + Vite + CSS (Estética "Tecno-Rural").
- **Orquestador Local**: Servidor Node.js/Express (`server.js`) para gestión de datos offline y puente con Telegram.
- **Base de Datos**: Supabase (PostgreSQL) para sincronización en tiempo real.
- **Notificaciones**: Telegram API para alertas críticas y coordinación.

## 📁 Estructura del Proyecto
- `index.html`: Portal principal y puntos de acceso para nodos.
- `main.js`: Lógica de navegación y cliente de Supabase.
- `server.js`: Servidor local (Cerebro del Nodo Troya).
- `style.css`: Sistema de diseño tecno-rural (enfocado en accesibilidad).

## 🛠️ Instalación y Uso
1. **Instalar dependencias**:
   ```bash
   npm install
   ```
2. **Configurar entorno**:
   Copiar `.env.example` a `.env` y completar con las credenciales de Supabase y Telegram.
3. **Ejecutar Frontend**:
   ```bash
   npm run dev
   ```
4. **Ejecutar Orquestador Local**:
   ```bash
   node server.js
   ```

## 📋 Especificaciones de Nodos
- **Nancy (Maldonado)**: Interfaz de alta accesibilidad para solicitud de recojo de Sampa. Requiere clave de acceso específica.
- **Julio (Camalotes)**: Seguimiento de ritmos biológicos y producción de Pemmican. Requiere clave de acceso específica.
- **Troya (Central)**: Dashboard de métricas globales e ingresos. Acceso total a todos los módulos.

## 🔒 Seguridad de Acceso
El sistema implementa un control de acceso basado en claves de nodo:
- Las vistas están restringidas según el rol del nodo (Nancy, Julio o Troya).
- El orquestador local requiere una `API_KEY` para procesar peticiones.
- El backend utiliza `service_role` key para operaciones seguras (bypass de RLS).

## 🚀 Roadmap de Implementación
Consultar el archivo `TO_DO.md` para ver el progreso detallado de las tareas pendientes.
