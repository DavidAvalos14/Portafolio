# Portafolio de Angel David Avalos Carrillo

Portafolio desarrollado con React y Vite. Las imágenes, el CV y las páginas de detalle de proyectos están en `public/assets`.

La foto usada en Home está en `src/assets/FotoPerfil.jpeg`; Vite genera una URL versionada para evitar que se muestre una versión anterior en caché. La copia en `public/assets/img` se conserva para enlaces de versiones anteriores.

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

El secreto `VPS_APP_DIR` debe apuntar a la raíz del repositorio en el VPS. Tras compilar, la acción copia el resultado a una carpeta nueva en `/var/www/html/portafolio-react/releases` y actualiza el enlace `/var/www/html/portafolio-react/current`. El usuario de la acción necesita permisos de escritura allí; Nginx necesita permisos de lectura y acceso a los directorios. Las versiones anteriores se conservan y no se eliminan automáticamente.

El servidor web debe publicar `/var/www/html/portafolio-react/current`. La configuración de Nginx y el certificado TLS se administran por separado; el directorio anterior del sitio no se modifica con esta acción.

Las rutas de recursos empiezan en `/assets/`, por lo que la aplicación está preparada para publicarse en la raíz de un dominio, no en un subdirectorio.
