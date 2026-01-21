# 🍽️ LlamaCamareros

Aplicación móvil para la gestión de camareros extras y eventos de hostelería.

## ✨ Características

- 📅 **Agenda de Eventos** - Vista de lista y semanal con navegación por fechas
- 👥 **Gestión de Equipo** - Base de datos de camareros con disponibilidad y tarifas
- ⏱️ **Control de Horas** - Fichajes de entrada/salida con cálculo automático de costes
- 📊 **Informes y Pagos** - Desglose por empleado con envío por WhatsApp
- 🤖 **IA Gemini** - Generación de mensajes y análisis financiero inteligente
- ⚖️ **Control Convenio** - Alertas al superar las 1300h anuales por trabajador

## 🚀 Instalación

**Requisitos:** Node.js 18+

```bash
# 1. Instalar dependencias
npm install

# 2. (Opcional) Configurar API de Gemini para funciones IA
# Edita .env.local y añade tu API Key
# Consíguela en: https://aistudio.google.com/app/apikey

# 3. Iniciar servidor de desarrollo
npm run dev
```

La app estará disponible en: `http://localhost:3000`

## 🛠️ Tecnologías

- **React 19** + TypeScript
- **Vite** - Build tool
- **React Router** - Navegación
- **Recharts** - Gráficos
- **Lucide React** - Iconos
- **Tailwind CSS** - Estilos
- **Google Gemini AI** - Funciones IA (opcional)

## 📁 Estructura

```
├── App.tsx              # Componente principal y rutas
├── index.tsx            # Entry point
├── types.ts             # Tipos TypeScript
├── components/          # Componentes reutilizables
│   ├── Icons.tsx
│   ├── WaiterList.tsx
│   ├── WeeklyView.tsx
│   └── TimeTracker.tsx
├── pages/               # Páginas de la app
│   ├── ServiceDetail.tsx
│   ├── ReportsPage.tsx
│   └── AnalysisPage.tsx
└── services/            # Lógica de negocio
    ├── store.ts         # Estado global (localStorage)
    ├── mockData.ts      # Datos de ejemplo
    └── geminiService.ts # Integración Gemini AI
```

## 📱 Uso

1. **Agenda** - Ver y crear eventos, navegar por fechas
2. **Equipo** - Gestionar camareros, ver horas disponibles (convenio)
3. **Caja** - Revisar costes por período, enviar reportes por WhatsApp
4. **IA Audit** - Seleccionar días y generar análisis financiero con IA

## 📄 Licencia

MIT

