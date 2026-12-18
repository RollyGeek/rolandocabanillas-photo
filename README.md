# rolandocabanillas.com

Sitio estático en inglés (`/`) y español (`/es/`).

- Los textos y las fotos se editan en `fuente/pagina.html`. Cada texto va como `{{español|inglés}}`.
- Después de editar: `bash fuente/generar.sh`, que crea `index.html` y `es/index.html`.
- `vercel.json` lleva las direcciones de la página anterior a la sección que corresponde.
