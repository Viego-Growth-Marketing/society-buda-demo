# Sóciety y Buda Club · prototipo de las apps

Prototipo visual de las apps de **Sóciety Dance Studio** y **Buda Club**. Se abre en el móvil y se usa como la app. Los datos y los precios son de ejemplo.

- Portada: https://viego-growth-marketing.github.io/society-buda-demo/
- Sóciety: https://viego-growth-marketing.github.io/society-buda-demo/society/
- Buda Club: https://viego-growth-marketing.github.io/society-buda-demo/buda/

Dentro de cada app, el botón de arriba a la derecha cambia de perfil (familia, profe o dirección en Sóciety; socia o dirección en Buda).

## Cómo está hecho

Web estática, sin compilar: HTML, CSS y módulos de JavaScript.

```
core/     piezas comunes a las dos apps (navegación, hojas, pago, avisos, cobros, pasar lista)
society/  pantallas, datos de ejemplo y tema de Sóciety
buda/     pantallas, datos de ejemplo y tema de Buda Club
assets/   logos, fotos y fuentes (Archivo, Alata e Inter, licencia OFL)
```

Para verlo en local:

```
python3 -m http.server 8765
```

y abrir http://localhost:8765/.

Se publica con GitHub Pages desde `main`. No se indexa en buscadores (`noindex` y `robots.txt`).
