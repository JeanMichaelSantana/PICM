# Iglesia Web Prototipo Frontend

## Descripción

Este proyecto es un prototipo frontend para una iglesia católica moderna, pensado como base visual y funcional para una futura evolución a un sitio completo con backend, API y base de datos.

## Objetivo

Crear una experiencia web elegante, espiritual y moderna que permita:

- mostrar la identidad de la comunidad,
- presentar horarios, eventos, pastorales y sacramentos,
- ofrecer una interfaz clara para oraciones, contacto y participación,
- dejar la estructura preparada para futuras ampliaciones.

## Tecnologías

- HTML5
- CSS3
- JavaScript ES6+
- TypeScript
- Google Fonts
- Font Awesome

## Estructura del proyecto

```text
iglesia-web/
├── index.html
├── css/
│   ├── style.css
│   ├── components.css
│   └── responsive.css
├── js/
│   └── main.js
├── assets/
│   └── logo/
│       └── favicon.svg
├── pages/
│   └── (páginas internas)
├── README.md
└── .gitignore
```

## Cómo ejecutar

1. Abre la carpeta del proyecto en tu navegador.
2. Puedes servirlo localmente con un servidor simple, por ejemplo:

```bash
python -m http.server 8000
```

3. Luego visita:

```text
http://localhost:8000/
```

## Funcionalidades implementadas

- Navbar responsive con menú móvil.
- Hero principal con identidad visual moderna.
- Horarios de misa.
- Sección institucional.
- Pastorales y eventos.
- Sección del Evangelio del día.
- Noticias destacadas.
- CTA para acercarse a Dios.
- Dark mode con LocalStorage.
- Animaciones al hacer scroll.
- Filtros visuales para eventos.
- Sección de Avisos con periódico comunitario.
- Panel de superusuario para publicar y eliminar avisos.
- Gestión de usuarios con roles: el superadmin crea, bloquea y elimina administradores.

### Acceso de administración

- Usuario: `superadmin`
- Contraseña inicial: `PICM2026!`

La versión actual es una implementación frontend: los avisos se guardan en `localStorage` del navegador. Para tener usuarios seguros, publicación desde cualquier dispositivo y una base de datos compartida, hay que conectar un backend con autenticación real.

El rol `admin` puede publicar y eliminar avisos, pero no puede ver ni modificar la gestión de usuarios. El rol `superadmin` es el único con permisos para crear, bloquear y eliminar administradores.

## Próximas mejoras

- Completar páginas internas.
- Añadir formularios con validación avanzada.
- Implementar TypeScript estructurado con interfaces.
- Preparar la arquitectura para API y backend.

## Capturas de pantalla

Se recomienda añadir aquí capturas realizadas al finalizar el diseño.
