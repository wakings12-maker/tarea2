# TechSupport AI

Asistente web de soporte técnico desarrollado con Next.js.
Permite a los usuarios realizar consultas técnicas y recibir
respuestas generadas por un modelo de inteligencia artificial.

## Caso de uso

El sistema permite:
- Consultar problemas de conexión a Internet.
- Resolver errores de Windows.
- Obtener ayuda con impresoras.
- Recibir orientación sobre problemas informáticos.
- Contactar con el equipo de soporte técnico.

## Tecnologías utilizadas

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- shadcn/ui
- OpenAI API
- Server Actions
- Node.js

## Arquitectura

- components/: componentes reutilizables.
- app/api/chat/: API para comunicarse con el modelo.
- lib/ai.ts: configuración privada de OpenAI.
- app/actions.ts: Server Action del formulario.
- .env.local: credenciales privadas.

## Instalación

Clonar el repositorio:

```bash
git clone URL_DEL_REPOSITORIO
```

Entrar en el proyecto:

```bash
cd tarea1
```

Instalar dependencias:

```bash
npm install
```

Configurar variables de entorno:

Crear el archivo .env.local y agregar:

OPENAI_API_KEY=tu_clave
OPENAI_MODEL=gpt-5.5

Ejecutar:

```bash
npm run dev
```

Abrir:

http://localhost:3000

## Comandos disponibles

```bash
npm run dev
npm run lint
npm run build
npm run start
```

## Aplicación desplegada

URL: https://TU-APLICACION.vercel.app

## Seguridad

Las credenciales de OpenAI se almacenan
en variables de entorno del servidor.

Nunca compartir el archivo .env.local.
