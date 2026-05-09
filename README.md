# Depilesa

Prototipo funcional de una página web responsive para la empresa de estética Depilesa.

## Qué incluye

- Inicio con promociones actuales e imagen principal.
- Registro de cliente con nombre, correo y celular.
- Servicios separados por trabajadora.
- Tarjetas de Noel y Claudia con detalle, horarios, botón de reserva y botón de mensaje.
- Reservas con trabajadora, servicio, fecha, horario y mensaje opcional.
- Estados de reserva: `activa`, `cancelada` y `completada`.
- Cancelación de reservas con liberación automática del horario.
- Mensajes para trabajadoras con respuesta automática.
- Panel privado simulado para trabajadoras.
- Administración de perfil, contacto, servicios, precios, promociones y horarios.
- Vista de reservas y mensajes recibidos por cada trabajadora.
- Respuesta de mensajes desde el panel.
- Ubicación con botón a Google Maps.

## Usuarios de prueba

- Noel: usuario `noel`, contraseña `noel123`.
- Claudia: usuario `claudia`, contraseña `claudia123`.

## Estructura

- `index.html`: estructura de la página.
- `styles.css`: diseño responsive y componentes visuales.
- `script.js`: datos simulados, reservas, mensajes, cancelaciones y panel privado.
- `assets/`: imágenes locales usadas por la página.

## Cómo probar

Abrí `index.html` en el navegador. También podés levantar un servidor local:

```bash
python -m http.server 4173 --bind 127.0.0.1
```

Luego abrí `http://127.0.0.1:4173/index.html`.

## Nota técnica

React no está instalado en esta carpeta, así que esta versión queda hecha sin dependencias externas para funcionar localmente. El estado está centralizado en `script.js`, lo que facilita migrar después a React, una base de datos real, WhatsApp, notificaciones, pagos online o un calendario más avanzado.
