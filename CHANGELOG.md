# Changelog

Todos los cambios notables en este proyecto serán documentados en este archivo.

## [1.0.0] - 2026-04-26

### ✨ Inicialización
- Reconstrucción del proyecto basada en el stack de **Nodo Troya** (Vanilla JS).
- Implementación de estética **Tecno-Rural** con tipografías Outfit y Playfair Display.

### 🚀 Funcionalidades
- **Orquestador Local**: Servidor `server.js` configurado con soporte para Telegram y Supabase.
- **Sistema de Rutas**: Router modular en Vanilla JS con navegación basada en eventos (sin globales).
- **Conexión Integrada**: Frontend conectado al Orquestador Local mediante peticiones `fetch`.
- **Control de Acceso**: Implementado sistema de login por clave de nodo para restringir vistas según el rol (Nancy, Julio, Troya).

### 🛠️ Configuración
- Estructura de entorno `.env.example` definida.
- Integración con Telegram API para notificaciones de emergencia.
- Script de lectura de documentos técnicos `.docx` (`read_docx.py`).
- Esquema de base de datos definido en `schema.sql`.
- Configuración de `package.json` optimizada para despliegue y desarrollo.
