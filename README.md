# API Files S3

Aplicación web para subir archivos a **Amazon S3** (compatible con LocalStack) usando **Next.js 16**, **TypeScript** y **Tailwind CSS v4**.

## Stack

| Tecnología | Versión |
|-----------|---------|
| Next.js | 16.2.9 |
| React | 19.2.7 |
| TypeScript | 5.9 |
| Tailwind CSS | 4.3 |
| AWS SDK | 3.1072 |
| pnpm | 11.3 |

## Requisitos

- Node.js >= 18
- pnpm >= 8

## Instalación

```bash
pnpm install
```

## Desarrollo

```bash
pnpm dev
```

Abrir [http://localhost:3000](http://localhost:3000).

## Build

```bash
pnpm build
pnpm start
```

## Configuración de S3

El proyecto usa **LocalStack** por defecto (`http://localhost:4566`). Configuración en `src/lib/s3.ts`:

| Variable | Valor por defecto |
|----------|------------------|
| Region | `us-east-1` |
| Endpoint | `http://localhost:4566` |
| Access Key | `test` |
| Secret Key | `test` |
| Bucket | `documentos` |

Para usar AWS real, modificar `src/lib/s3.ts` y usar variables de entorno.

## Estructura del proyecto

```
src/
├── app/
│   ├── api/upload/route.ts   # API endpoint POST /api/upload
│   ├── globals.css           # Estilos globales + Tailwind
│   ├── layout.tsx            # Layout raíz con Nunito Sans
│   └── page.tsx              # UI drag & drop + upload
└── lib/
    └── s3.ts                 # Cliente S3 (LocalStack / AWS)
```

## Diagrama de arquitectura

Ver [`project.html`](/project.html) para diagramas detallados del flujo, componentes y arquitectura del proyecto.
