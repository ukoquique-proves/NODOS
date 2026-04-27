import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import fetch from 'node-fetch';
import { createClient } from '@supabase/supabase-js';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Configuración de Supabase con Service Role Key para bypass de RLS en el backend
const supabase = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

// Función para enviar notificaciones a Telegram
async function sendTelegramAlert(message) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return;

  const url = `https://api.telegram.org/bot${token}/sendMessage`;
  try {
    await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text: message })
    });
  } catch (error) {
    console.error('Error enviando a Telegram:', error);
  }
}

// Endpoint para recibir datos de los Nodos (Nancy/Julio)
app.post('/api/update-node', async (req, res) => {
  const { node_id, data } = req.body;
  const nodeRole = req.headers['x-node-role'];

  // Validación básica: El rol debe estar presente y coincidir con el nodo que intenta actualizar
  // En un sistema real, esto se compararía contra una sesión o un token JWT
  if (!nodeRole || (nodeRole !== 'dashboard' && !node_id.includes(nodeRole))) {
    return res.status(401).json({ error: 'No autorizado: Rol de nodo inválido' });
  }

  try {
    // 1. Guardar en Supabase
    const { error } = await supabase
      .from('node_updates')
      .insert([{ node_id, data, created_at: new Date() }]);

    if (error) throw error;

    // 2. Si es una alerta crítica, enviar a Telegram
    if (data.is_critical) {
      await sendTelegramAlert(`🚨 ALERTA CRÍTICA - Nodo: ${node_id}\n${data.message}`);
    }

    res.json({ status: 'success' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(port, () => {
  console.log(`Orquestador SGN corriendo en http://localhost:${port}`);
});
