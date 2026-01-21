-- ============================================
-- SUPABASE SCHEMA FOR LLAMACAMAREROS
-- Run this in Supabase SQL Editor
-- ============================================

-- Tabla de camareros
CREATE TABLE IF NOT EXISTS waiters (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  photo_url TEXT,
  whatsapp TEXT NOT NULL,
  telegram TEXT,
  email TEXT,
  hourly_rate DECIMAL(10,2) DEFAULT 15.00,
  rating DECIMAL(2,1) DEFAULT 5.0,
  notes TEXT DEFAULT '',
  availability TEXT CHECK (availability IN ('available', 'busy', 'maybe')) DEFAULT 'available',
  accumulated_hours DECIMAL(10,2) DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabla de eventos/servicios
CREATE TABLE IF NOT EXISTS services (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  event_type TEXT NOT NULL,
  service_category TEXT CHECK (service_category IN ('Coctel', 'Coffee', 'Almuerzo/Cena', 'Montaje', 'Otro')) DEFAULT 'Almuerzo/Cena',
  location TEXT,
  required_waiters INTEGER DEFAULT 2,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabla de asignaciones (relación waiters <-> services)
CREATE TABLE IF NOT EXISTS assignments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  service_id UUID REFERENCES services(id) ON DELETE CASCADE,
  waiter_id UUID REFERENCES waiters(id) ON DELETE CASCADE,
  status TEXT CHECK (status IN ('pending', 'confirmed', 'rejected', 'no_reply', 'attended', 'absent')) DEFAULT 'pending',
  role TEXT,
  scheduled_start TIME,
  scheduled_end TIME,
  check_in_time TIMESTAMPTZ,
  check_out_time TIMESTAMPTZ,
  actual_hours DECIMAL(10,2),
  total_cost DECIMAL(10,2),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(service_id, waiter_id)
);

-- Tabla de plantillas de mensajes
CREATE TABLE IF NOT EXISTS templates (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================
ALTER TABLE waiters ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE templates ENABLE ROW LEVEL SECURITY;

-- Políticas públicas (para desarrollo sin auth)
CREATE POLICY "Public access waiters" ON waiters FOR ALL USING (true);
CREATE POLICY "Public access services" ON services FOR ALL USING (true);
CREATE POLICY "Public access assignments" ON assignments FOR ALL USING (true);
CREATE POLICY "Public access templates" ON templates FOR ALL USING (true);

-- ============================================
-- DATOS INICIALES
-- ============================================

-- Insertar plantillas por defecto
INSERT INTO templates (name, content) VALUES 
('Oferta Estándar', 'Hola {{name}}, te ofrezco un servicio de {{category}} ({{type}}) el día {{date}} de {{start}} a {{end}}. Tarifa: {{rate}}€/h. ¿Estás disponible?'),
('Urgente', 'URGENTE: Necesito cubrir una baja para {{category}} hoy {{date}} a las {{start}}. ¿Puedes venir? Pago inmediato.')
ON CONFLICT DO NOTHING;

-- Insertar camareros de ejemplo (opcional)
INSERT INTO waiters (name, photo_url, whatsapp, email, hourly_rate, rating, notes, availability, accumulated_hours) VALUES 
('Carlos Ruiz', 'https://ui-avatars.com/api/?name=Carlos+Ruiz&background=960041&color=fff', '34600000001', 'carlos@example.com', 15, 4.8, 'Muy rápido en barra.', 'available', 1250),
('Ana García', 'https://ui-avatars.com/api/?name=Ana+Garcia&background=960041&color=fff', '34600000002', 'ana@example.com', 16, 5.0, 'Experiencia en protocolo.', 'available', 400),
('Luis M.', 'https://ui-avatars.com/api/?name=Luis+M&background=960041&color=fff', '34600000003', 'luis@example.com', 14, 3.5, 'Llega puntual pero lento.', 'maybe', 850),
('Sofía L.', 'https://ui-avatars.com/api/?name=Sofia+L&background=960041&color=fff', '34600000004', 'sofia@example.com', 15, 4.5, 'Excelente actitud.', 'busy', 100)
ON CONFLICT DO NOTHING;
