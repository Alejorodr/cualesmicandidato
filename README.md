# Afinidad Programática Colombia 2026

Herramienta ciudadana neutral para descubrir la afinidad programática entre las posiciones de los ciudadanos y las propuestas de los candidatos presidenciales colombianos 2026.

## Rutas

| Ruta | Descripción |
|------|-------------|
| `/` | Página principal con estadísticas y explicación |
| `/cuestionario` | Cuestionario de 30 preguntas con tarjetas animadas |
| `/resultado/[sessionId]` | Resultados: tablero de 30 casillas + afinidad por área |
| `/metodologia` | Explicación de la metodología de cálculo |
| `/fuentes` | Fuentes documentales de las posiciones de candidatos |
| `/admin/dashboard` | Dashboard administrativo con estadísticas agregadas |
| `/admin/matriz` | Matriz completa de preguntas, opciones y puntajes |

## Requisitos

- Node.js 20+
- PostgreSQL 15+

## Instalación y configuración local

### 1. Clonar el repositorio e instalar dependencias

```bash
npm install
```

### 2. Configurar variables de entorno

```bash
cp .env.example .env
```

Edita `.env` y configura tu cadena de conexión a PostgreSQL:

```env
DATABASE_URL="postgresql://usuario:contraseña@localhost:5432/afinidad_programatica"
```

### 3. Crear la base de datos PostgreSQL

```sql
CREATE DATABASE afinidad_programatica;
```

### 4. Ejecutar migraciones de Prisma

```bash
npm run db:migrate
```

Cuando Prisma pida un nombre para la migración, escribe: `init`

### 5. Cargar datos semilla (30 preguntas)

```bash
npm run db:seed
```

### 6. Correr en desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`.

## Comandos útiles

```bash
npm run db:studio     # Abre Prisma Studio para inspeccionar la base de datos
npm run db:reset      # Borra todos los datos y vuelve a sembrar
npm run build         # Compilar para producción
npm run start         # Correr en modo producción
```

## Estructura del proyecto

```
src/
├── app/
│   ├── api/survey/        # Endpoints de sesión, respuesta y completar
│   ├── api/admin/stats/   # Endpoint de estadísticas administrativas
│   ├── cuestionario/      # Página del cuestionario (Client Component)
│   ├── resultado/[id]/    # Página de resultados (Server Component)
│   ├── metodologia/       # Metodología (Server Component)
│   ├── fuentes/           # Fuentes documentales (Server Component)
│   └── admin/             # Dashboard y matriz (admin)
├── components/
│   ├── QuestionCard.tsx   # Tarjeta animada con Framer Motion
│   ├── ResultBoard.tsx    # Tablero de juego de mesa (30 casillas)
│   ├── AreaExplanation.tsx # Barras de cumplimiento por área
│   └── Nav.tsx            # Navegación masthead editorial
├── lib/
│   ├── prisma.ts          # Singleton de Prisma Client
│   └── scoring.ts         # Lógica de cálculo de afinidad
└── types/index.ts         # Tipos compartidos
```

## Escala de puntaje

| Valor | Significado |
|-------|-------------|
| `2` | Cumple directamente con la posición del candidato |
| `1` | Cumple parcialmente |
| `0` | Neutral o sin información suficiente |
| `-1` | Dirección contraria a la posición del candidato |

Solo los valores positivos acumulan afinidad. El porcentaje se calcula sobre el máximo posible (todas las respuestas con valor 2).

## Niveles de cumplimiento por área

| Nivel | Rango |
|-------|-------|
| Cumplimiento alto | ≥ 70% de afinidad en el área |
| Cumplimiento parcial | 35% – 69% |
| Cumplimiento bajo | < 35% |
| Sin información suficiente | Todas las respuestas del área fueron "No tengo posición clara" |

## Privacidad

No se recopilan datos personales. Cada sesión es anónima e identificada solo por un ID generado automáticamente (cuid).

## Tecnologías

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (animaciones de tarjetas)
- **PostgreSQL** + **Prisma ORM**
- **Zod** (validación de API)
- **Recharts** (gráficas del dashboard)
