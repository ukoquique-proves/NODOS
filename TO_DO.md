# Próximos Pasos - SGN

Lista de tareas pendientes para la implementación completa del Sistema de Gestión de Nodos.

## 🔴 Prioridad Alta (Infraestructura)
- [ ] **Configurar Base de Datos en Supabase**:
    - [x] Definir esquema SQL (`schema.sql`).
    - [ ] Crear tabla `node_updates` en el Dashboard de Supabase.
    - [ ] Crear tabla `inventory` en el Dashboard de Supabase.
    - [ ] Habilitar **Realtime** en las tablas para actualizaciones en vivo.
- [ ] **Completar Variables de Entorno**:
    - [ ] Obtener y configurar `TELEGRAM_CHAT_ID` en el archivo `.env`.
    - [ ] Configurar `SUPABASE_SERVICE_ROLE_KEY` en el archivo `.env` (Solo servidor, nunca en frontend).
    - [ ] Definir una `API_KEY` segura para la comunicación entre nodos y el servidor local.

## ✅ Tareas Completadas
- [x] Migración de stack de Nodo Troya (Vanilla JS + Vite).
- [x] Implementación de arquitectura de Orquestador Local.
- [x] Corrección de seguridad: Uso de `service_role` key en el backend.
- [x] Estructura inicial de interfaces para Nancy y Julio.

## 🟡 Prioridad Media (Funcionalidad)
- [x] **Conectar Frontend con Orquestador**:
    - [x] Implementar los `fetch` en `main.js` para que los botones de Nancy y Julio envíen datos reales al `server.js`.
- [ ] **Módulo Nancy (Maldonado)**:
    - [ ] Finalizar lógica de "Solicitud de Recojo" con confirmación visual.
- [ ] **Módulo Julio (Camalotes)**:
    - [ ] Diseñar el registro de "Parámetros de Salud" y calendario de producción de Pemmican.
- [ ] **Módulo Troya (Central)**:
    - [ ] Crear el Dashboard que consuma datos en tiempo real de Supabase.

## 🟢 Prioridad Baja (Refinamiento)
- [x] **Seguridad**: Implementar autenticación simple por clave para restringir acceso entre nodos.
- [x] **Seguridad**: Eliminar API_KEY del frontend y validar peticiones por rol de nodo en el orquestador.
- [x] **Documentación**: Actualizar README y CHANGELOG con las nuevas funcionalidades.
- [ ] **Modo Offline**: Asegurar que el `server.js` pueda encolar actualizaciones si se pierde la conexión a internet.
- [ ] **Estética**: Refinar el CSS tecno-rural para mejorar la experiencia de usuario en móviles.
