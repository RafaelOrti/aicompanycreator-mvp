-- Seed data for AI Company Creator MVP
-- This file adds sample users, providers, use cases, and other data

-- Clear existing data (optional - uncomment if you want to start fresh)
-- TRUNCATE TABLE users, provider_profiles, use_cases, leads, subscription_plans, 
--   provider_subscriptions, projects, project_milestones, transactions, 
--   chatbot_conversations CASCADE;

-- Insert sample users (password for all: Password123!)
-- Hash generated with bcrypt: $2b$10$YourHashHere
INSERT INTO users (email, password_hash, name, role, email_verified) VALUES
-- Admin users
('admin@aicompany.com', '$2b$10$rKvVMJ9Z8X2YZqX4Z2Z0/.eY8qYZqYZqYZqYZqYZqYZqYZqYZqYZq', 'Admin User', 'admin', TRUE),
('sofia@aicompany.com', '$2b$10$rKvVMJ9Z8X2YZqX4Z2Z0/.eY8qYZqYZqYZqYZqYZqYZqYZqYZqYZq', 'Sofía García', 'admin', TRUE),

-- Provider users
('proveedor@aicompany.com', '$2b$10$rKvVMJ9Z8X2YZqX4Z2Z0/.eY8qYZqYZqYZqYZqYZqYZqYZqYZqYZq', 'Juan Martínez', 'provider', TRUE),
('laura@techsolutions.com', '$2b$10$rKvVMJ9Z8X2YZqX4Z2Z0/.eY8qYZqYZqYZqYZqYZqYZqYZqYZqYZq', 'Laura Fernández', 'provider', TRUE),
('carlos@aiexperts.com', '$2b$10$rKvVMJ9Z8X2YZqX4Z2Z0/.eY8qYZqYZqYZqYZqYZqYZqYZqYZqYZq', 'Carlos Rodríguez', 'provider', TRUE),

-- Client users
('cliente@empresa.com', '$2b$10$rKvVMJ9Z8X2YZqX4Z2Z0/.eY8qYZqYZqYZqYZqYZqYZqYZqYZqYZq', 'Ana López', 'client', TRUE),
('maria@retail.com', '$2b$10$rKvVMJ9Z8X2YZqX4Z2Z0/.eY8qYZqYZqYZqYZqYZqYZqYZqYZqYZq', 'María Sánchez', 'client', TRUE),
('pedro@logistics.com', '$2b$10$rKvVMJ9Z8X2YZqX4Z2Z0/.eY8qYZqYZqYZqYZqYZqYZqYZqYZqYZq', 'Pedro Ramírez', 'client', TRUE)
ON CONFLICT (email) DO NOTHING;

-- Insert provider profiles
INSERT INTO provider_profiles (user_id, company_name, description, website, industry, company_size, founded_year, location, technologies, certifications)
SELECT 
    u.id,
    'AI Tech Solutions',
    'Expertos en soluciones de IA para empresas. Especializados en procesamiento de lenguaje natural, visión por computadora y análisis predictivo.',
    'https://aitechsolutions.com',
    'Technology',
    '50-200',
    2018,
    'Madrid, España',
    '["Python", "TensorFlow", "PyTorch", "OpenAI", "AWS", "Azure"]'::jsonb,
    '["ISO 27001", "AWS Partner", "Microsoft AI Partner"]'::jsonb
FROM users u WHERE u.email = 'laura@techsolutions.com'
ON CONFLICT DO NOTHING;

INSERT INTO provider_profiles (user_id, company_name, description, website, industry, company_size, founded_year, location, technologies, certifications)
SELECT 
    u.id,
    'AI Experts Consulting',
    'Consultoría especializada en implementación de IA para retail y e-commerce. Más de 100 proyectos exitosos.',
    'https://aiexperts.com',
    'Consulting',
    '20-50',
    2020,
    'Barcelona, España',
    '["Python", "scikit-learn", "Keras", "FastAPI", "React", "Docker"]'::jsonb,
    '["Google Cloud Partner", "ISO 9001"]'::jsonb
FROM users u WHERE u.email = 'carlos@aiexperts.com'
ON CONFLICT DO NOTHING;

INSERT INTO provider_profiles (user_id, company_name, description, website, industry, company_size, founded_year, location, technologies, certifications)
SELECT 
    u.id,
    'Innovación IA',
    'Startup innovadora enfocada en IA generativa y automatización de procesos empresariales.',
    'https://innovacionia.com',
    'Technology',
    '10-20',
    2022,
    'Valencia, España',
    '["Python", "LangChain", "OpenAI", "Anthropic", "Streamlit"]'::jsonb,
    '["Startup España", "Tech Innovator 2023"]'::jsonb
FROM users u WHERE u.email = 'proveedor@aicompany.com'
ON CONFLICT DO NOTHING;

-- Insert use cases with descriptions
INSERT INTO use_cases (provider_id, title, description, industry, problem, solution, results, technologies, metrics, status)
SELECT 
    pp.id,
    'Chatbot de Atención al Cliente 24/7',
    'Sistema de chatbot inteligente que atiende consultas de clientes en tiempo real, reduciendo la carga del equipo de soporte.',
    'Retail',
    'Empresa de e-commerce con más de 10,000 consultas mensuales que saturaban al equipo de soporte, generando tiempos de espera de hasta 24 horas.',
    'Implementación de chatbot basado en GPT-4 integrado con la base de conocimientos de la empresa. El sistema maneja consultas comunes, escalando solo casos complejos a humanos.',
    'Reducción del 75% en tiempo de respuesta, 60% menos carga para el equipo humano, 95% de satisfacción del cliente.',
    '["OpenAI GPT-4", "LangChain", "FastAPI", "PostgreSQL", "React"]'::jsonb,
    '{"tiempo_respuesta_anterior": "24h", "tiempo_respuesta_nuevo": "1min", "reduccion_costos": "40%", "satisfaccion_cliente": "95%"}'::jsonb,
    'published'
FROM provider_profiles pp
JOIN users u ON pp.user_id = u.id
WHERE u.email = 'laura@techsolutions.com'
LIMIT 1;

INSERT INTO use_cases (provider_id, title, description, industry, problem, solution, results, technologies, metrics, status)
SELECT 
    pp.id,
    'Sistema de Recomendación de Productos',
    'Motor de recomendaciones personalizado que aumenta las ventas cruzadas y mejora la experiencia del usuario.',
    'E-commerce',
    'Tasa de conversión baja y dificultad para que los clientes descubran productos relevantes en un catálogo de más de 50,000 artículos.',
    'Desarrollo de sistema de recomendación híbrido que combina filtrado colaborativo y análisis de contenido, integrado directamente en la web y emails.',
    'Incremento del 45% en ventas cruzadas, 30% más de tiempo en sitio, 25% aumento en ticket promedio.',
    '["Python", "scikit-learn", "TensorFlow", "Redis", "PostgreSQL"]'::jsonb,
    '{"incremento_ventas": "45%", "aumento_ticket": "25%", "tiempo_sitio": "+30%", "roi": "350%"}'::jsonb,
    'published'
FROM provider_profiles pp
JOIN users u ON pp.user_id = u.id
WHERE u.email = 'carlos@aiexperts.com'
LIMIT 1;

INSERT INTO use_cases (provider_id, title, description, industry, problem, solution, results, technologies, metrics, status)
SELECT 
    pp.id,
    'Análisis Predictivo de Demanda',
    'Sistema de forecasting que predice la demanda de productos para optimizar inventario y logística.',
    'Retail',
    'Exceso de inventario en algunos productos y quiebres de stock en otros, generando pérdidas de €200k anuales.',
    'Modelo de machine learning que analiza datos históricos, estacionalidad, tendencias y factores externos para predecir demanda con 14 días de anticipación.',
    'Reducción del 60% en quiebres de stock, 40% menos inventario inmovilizado, ahorro de €300k al año.',
    '["Python", "Prophet", "pandas", "scikit-learn", "Airflow"]'::jsonb,
    '{"precision_prediccion": "92%", "reduccion_quiebres": "60%", "ahorro_anual": "300000", "roi": "250%"}'::jsonb,
    'published'
FROM provider_profiles pp
JOIN users u ON pp.user_id = u.id
WHERE u.email = 'laura@techsolutions.com'
LIMIT 1;

INSERT INTO use_cases (provider_id, title, description, industry, problem, solution, results, technologies, metrics, status)
SELECT 
    pp.id,
    'Automatización de Procesamiento de Facturas',
    'Sistema OCR + IA para extraer y procesar automáticamente datos de facturas.',
    'Finance',
    'Procesamiento manual de 5,000+ facturas mensuales requería 3 personas de tiempo completo, con errores del 8%.',
    'Solución de Computer Vision con OCR avanzado que extrae datos de facturas, valida información y las registra automáticamente en el ERP.',
    'Reducción del 90% en tiempo de procesamiento, errores bajaron a 0.5%, ahorro de 2.5 FTE.',
    '["Python", "Tesseract OCR", "OpenCV", "FastAPI", "PostgreSQL"]'::jsonb,
    '{"tiempo_procesamiento": "-90%", "reduccion_errores": "94%", "ahorro_personal": "2.5 FTE", "roi": "420%"}'::jsonb,
    'published'
FROM provider_profiles pp
JOIN users u ON pp.user_id = u.id
WHERE u.email = 'carlos@aiexperts.com'
LIMIT 1;

INSERT INTO use_cases (provider_id, title, description, industry, problem, solution, results, technologies, metrics, status)
SELECT 
    pp.id,
    'Asistente Virtual para Ventas',
    'IA generativa que ayuda al equipo de ventas a redactar propuestas personalizadas y hacer seguimiento.',
    'Sales',
    'Equipo de ventas invertía 60% de su tiempo en tareas administrativas en lugar de vender.',
    'Asistente IA que genera propuestas personalizadas, emails de seguimiento y analiza conversaciones para sugerir mejores estrategias.',
    'Aumento del 50% en productividad de ventas, 35% más de reuniones cerradas, 28% incremento en ventas.',
    '["OpenAI GPT-4", "LangChain", "Python", "HubSpot API", "React"]'::jsonb,
    '{"incremento_productividad": "50%", "mas_reuniones": "35%", "incremento_ventas": "28%", "roi": "380%"}'::jsonb,
    'published'
FROM provider_profiles pp
JOIN users u ON pp.user_id = u.id
WHERE u.email = 'proveedor@aicompany.com'
LIMIT 1;

INSERT INTO use_cases (provider_id, title, description, industry, problem, solution, results, technologies, metrics, status)
SELECT 
    pp.id,
    'Detección de Fraude en Tiempo Real',
    'Sistema de ML que detecta transacciones fraudulentas en milisegundos.',
    'Finance',
    'Pérdidas de €500k anuales por fraude, con sistemas tradicionales que solo detectaban 60% de casos.',
    'Modelo de ML en tiempo real que analiza patrones de transacción, comportamiento del usuario y señales de riesgo para bloquear fraude instantáneamente.',
    'Detección del 95% de casos de fraude, reducción de pérdidas a €80k/año, 0.1% de falsos positivos.',
    '["Python", "XGBoost", "Kafka", "Redis", "PostgreSQL", "FastAPI"]'::jsonb,
    '{"deteccion_fraude": "95%", "reduccion_perdidas": "84%", "falsos_positivos": "0.1%", "ahorro_anual": "420000"}'::jsonb,
    'published'
FROM provider_profiles pp
JOIN users u ON pp.user_id = u.id
WHERE u.email = 'laura@techsolutions.com'
LIMIT 1;

-- Insert subscription plan assignments
INSERT INTO provider_subscriptions (provider_id, plan_id, status, start_date)
SELECT 
    pp.id,
    sp.id,
    'active',
    CURRENT_TIMESTAMP - INTERVAL '30 days'
FROM provider_profiles pp
JOIN users u ON pp.user_id = u.id
JOIN subscription_plans sp ON sp.name = 'Profesional'
WHERE u.email = 'laura@techsolutions.com'
LIMIT 1;

INSERT INTO provider_subscriptions (provider_id, plan_id, status, start_date)
SELECT 
    pp.id,
    sp.id,
    'active',
    CURRENT_TIMESTAMP - INTERVAL '60 days'
FROM provider_profiles pp
JOIN users u ON pp.user_id = u.id
JOIN subscription_plans sp ON sp.name = 'Básico'
WHERE u.email = 'carlos@aiexperts.com'
LIMIT 1;

INSERT INTO provider_subscriptions (provider_id, plan_id, status, start_date)
SELECT 
    pp.id,
    sp.id,
    'active',
    CURRENT_TIMESTAMP - INTERVAL '15 days'
FROM provider_profiles pp
JOIN users u ON pp.user_id = u.id
JOIN subscription_plans sp ON sp.name = 'Básico'
WHERE u.email = 'proveedor@aicompany.com'
LIMIT 1;

-- Insert some sample leads
INSERT INTO leads (client_id, provider_id, use_case_id, status, message, client_needs, match_score)
SELECT 
    uc.id,
    pp.id,
    usecase.id,
    'new',
    'Estamos interesados en implementar un chatbot para nuestro e-commerce. ¿Podemos agendar una llamada?',
    'Necesitamos reducir el tiempo de respuesta a clientes y automatizar consultas frecuentes',
    92.5
FROM users uc
JOIN provider_profiles pp ON TRUE
JOIN use_cases usecase ON usecase.provider_id = pp.id
WHERE uc.email = 'cliente@empresa.com'
AND usecase.title = 'Chatbot de Atención al Cliente 24/7'
LIMIT 1;

INSERT INTO leads (client_id, provider_id, use_case_id, status, message, client_needs, match_score)
SELECT 
    uc.id,
    pp.id,
    usecase.id,
    'contacted',
    'Queremos implementar un sistema de recomendaciones. Tenemos un catálogo de 30,000 productos.',
    'Aumentar ventas cruzadas y mejorar la experiencia del usuario',
    88.3
FROM users uc
JOIN provider_profiles pp ON TRUE
JOIN use_cases usecase ON usecase.provider_id = pp.id
WHERE uc.email = 'maria@retail.com'
AND usecase.title = 'Sistema de Recomendación de Productos'
LIMIT 1;

-- Insert sample transactions
INSERT INTO transactions (user_id, provider_id, type, amount, currency, status, description)
SELECT 
    u.id,
    pp.id,
    'subscription',
    99.99,
    'EUR',
    'completed',
    'Suscripción Profesional - Mensual'
FROM users u
JOIN provider_profiles pp ON pp.user_id = u.id
WHERE u.email = 'laura@techsolutions.com'
LIMIT 1;

INSERT INTO transactions (user_id, provider_id, type, amount, currency, status, description)
SELECT 
    u.id,
    pp.id,
    'subscription',
    49.99,
    'EUR',
    'completed',
    'Suscripción Básico - Mensual'
FROM users u
JOIN provider_profiles pp ON pp.user_id = u.id
WHERE u.email = 'carlos@aiexperts.com'
LIMIT 1;

-- Success message
DO $$
BEGIN
    RAISE NOTICE '✅ Seed data inserted successfully!';
    RAISE NOTICE '📊 Sample users created:';
    RAISE NOTICE '   Admin: admin@aicompany.com / Password123!';
    RAISE NOTICE '   Admin: sofia@aicompany.com / Password123!';
    RAISE NOTICE '   Provider: proveedor@aicompany.com / Password123!';
    RAISE NOTICE '   Provider: laura@techsolutions.com / Password123!';
    RAISE NOTICE '   Provider: carlos@aiexperts.com / Password123!';
    RAISE NOTICE '   Client: cliente@empresa.com / Password123!';
    RAISE NOTICE '   Client: maria@retail.com / Password123!';
    RAISE NOTICE '   Client: pedro@logistics.com / Password123!';
END $$;

