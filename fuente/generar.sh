#!/bin/bash
# Genera index.html (inglés) y es/index.html (español) desde fuente/pagina.html
# Textos: {{español|inglés}}   Fotos: @foto nombre ancho alto descripción   Videos: @video archivo título
cd "$(dirname "$0")/.." || exit 1
mkdir -p es
expandir() {
  awk '
  /^@foto /{n=$2;w=$3;h=$4;t=$0;sub(/^@foto [^ ]+ [^ ]+ [^ ]+ /,"",t)
    printf "    <a href=\"/img/%s-g.webp\" style=\"--r:%.4f\"><img src=\"/img/%s-g.webp\" srcset=\"/img/%s-p.webp 640w, /img/%s-g.webp %dw\" sizes=\"(max-width:800px) %dvw, %dpx\" width=\"%d\" height=\"%d\" loading=\"lazy\" alt=\"%s\"></a>\n",n,w/h,n,n,n,w,(w>h?110:72),600*w/h,w,h,t;next}
  /^@video /{n=$2;t=$0;sub(/^@video [^ ]+ /,"",t)
    printf "    <figure><video controls playsinline preload=\"none\" poster=\"/assets/%s-poster.jpg\" src=\"/assets/%s.mp4\" width=\"720\" height=\"1280\" aria-label=\"%s\"></video><figcaption>%s</figcaption></figure>\n",n,n,t,t;next}
  {print}' "$1"
}
expandir fuente/pagina.html | sed -E 's/\{\{([^|}]*)\|([^}]*)\}\}/\2/g' > index.html
expandir fuente/pagina.html | sed -E 's/\{\{([^|}]*)\|([^}]*)\}\}/\1/g' > es/index.html
grep -nE '\{\{|\}\}|^@' index.html es/index.html && echo "Quedó algo sin traducir" || echo "Listo: index.html y es/index.html"
