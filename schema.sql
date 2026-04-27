-- Tabla para registrar actualizaciones de los nodos
CREATE TABLE node_updates (
    id BIGSERIAL PRIMARY KEY,
    node_id TEXT NOT NULL,
    data JSONB NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Habilitar Realtime para esta tabla
ALTER PUBLICATION supabase_realtime ADD TABLE node_updates;

-- Tabla para inventario (opcional, según TO_DO)
CREATE TABLE inventory (
    id BIGSERIAL PRIMARY KEY,
    item_name TEXT NOT NULL,
    quantity DECIMAL NOT NULL DEFAULT 0,
    node_id TEXT NOT NULL,
    last_updated TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Habilitar Realtime para inventario
ALTER PUBLICATION supabase_realtime ADD TABLE inventory;
