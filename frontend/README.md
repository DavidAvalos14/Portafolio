# Portafolio de Angel David Avalos Carrillo

Portafolio desarrollado con React y Vite. Las imágenes, el CV y las páginas de detalle de proyectos están en `public/assets`.

## Desarrollo local

Se requiere Node.js 20.19 o superior de la versión 20, o Node.js 22.12 o superior.

```bash
cd frontend
npm ci
npm run dev
```

Para verificar y compilar:

```bash
npm run lint
npm run build
```

La compilación queda en `dist`; esta carpeta y `node_modules` no se guardan en Git.

## Despliegue en el VPS

La acción de GitHub se ejecuta al actualizar `main`. Se conecta al VPS, comprueba que el repositorio esté en `main` y sin cambios rastreados pendientes, actualiza el código y ejecuta `npm ci --include=dev` y `npm run build` en `frontend`.

El secreto `VPS_APP_DIR` debe apuntar a la raíz del repositorio en el VPS. El servidor web debe publicar la carpeta `frontend/dist` dentro de esa ruta y tener permisos de lectura y acceso a sus directorios. La configuración del servidor web y el certificado TLS se administran por separado.

Las rutas de recursos empiezan en `/assets/`, por lo que la aplicación está preparada para publicarse en la raíz de un dominio, no en un subdirectorio.
