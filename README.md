# Sitio Web - RGA Vialidad S.A.S.

Página web institucional de **RGA Vialidad S.A.S.**, especializada en cartelería vial, señalización de obra, demarcación horizontal, cartelería de instalaciones de gas y agua, nomencladores urbanos y seguridad industrial.

---

## Cómo abrir y visualizar el sitio

El proyecto es 100% estático y no requiere compilación previa para abrirse:

1. **Opción 1 (Directa):**
   - Abrí `index.html` directamente en cualquier navegador moderno.

2. **Opción 2 (Servidor local en puerto 6005 con Python):**
   ```bash
   python -m http.server 6005
   ```
   Luego ingresá a `http://localhost:6005`.

3. **Opción 3 (Servidor local con Node.js):**
   ```bash
   npx serve -l 6005 .
   ```

---

## Estructura del proyecto

- `index.html`: Página principal semántica, accesible y responsive.
- `assets/css/tailwind.min.css`: Hoja de estilos Tailwind compilada y minificada para producción (contiene solo las utilidades originales; los estilos nuevos deben declararse en `assets/css/styles.css`).
- `assets/css/styles.css`: Estilos personalizados (tipografía, galería de trabajos, lightbox, accesibilidad, animaciones y tarjetas).
- `assets/js/main.js`: Menú móvil accesible, filtros y lightbox de la galería de trabajos, preselección de servicios y envío de consultas por WhatsApp o correo electrónico.
- `assets/img/`: Logotipo oficial de RGA Vialidad, favicon, fotografías reales de carteles en vía pública y logos de las 18 empresas clientes.
- `assets/img/galeria/`: Carpeta destinada a las fotografías de trabajos realizados (actualmente contiene 6 marcadores de posición `trabajo-01.svg` a `trabajo-06.svg`).

---

## Cómo cargar las fotos definitivas en la Galería de Trabajos

1. Guardá las fotografías enviadas por el cliente dentro de `assets/img/galeria/` (recomendado: formato `.webp` o `.jpg`, relación de aspecto `4:3`, ej. `1200×900 px`).
2. En `index.html`, dentro de la sección `#galeria`, reemplazá en cada `<figure class="gallery-card">`:
   - `src` del `<img>` por la nueva imagen (ej. `assets/img/galeria/trabajo-01.jpg`).
   - `alt`, `data-title`, `data-description`, `data-category`, `data-category-label` y los textos visibles de la tarjeta.
3. Si necesitás agregar más trabajos, duplicá cualquier bloque `<figure class="gallery-card">`: los filtros y el visor ampliado (lightbox) los detectarán automáticamente.

---

## Secciones y datos incluidos

### 1. Servicios (con fotos reales)
1. **Cartelería Vial Permanente:** Pare, Ceda el Paso, distancias, localidades, rutas, señales preventivas y pórticos aéreos.
2. **Señalización Transitoria y Demarcación Vial:** Carteles de obra en chapa y plástico corrugado + demarcación horizontal con pintura reflectiva y microesferas de vidrio.
3. **Carteles Nomencladores Urbanos:** Calles, avenidas, pasajes, barrios cerrados y loteos con columnas tubulares.
4. **Cartelería de Instalaciones de Gas y Agua:** Señalización homologada para redes de gas (Ecogas y TGS) e instalaciones de agua.
5. **Carteles Ruteros y Gigantografías:** Obra pública y cartelería rutera de gran formato.
6. **Seguridad Industrial y de Planta:** Señalética bajo Norma IRAM 10005 (Atención, Prohibición, EPP, Evacuación, Incendio y Tránsito en planta).

### 2. Galería de Trabajos Realizados
Sección filtrable por categoría (`Vial Permanente`, `Obra y Demarcación`, `Nomencladores`, `Gas y Agua`, `Ruteros` y `Seguridad Industrial`) con visor lightbox interactivo (navegación con teclado y botón de consulta directa).

### 3. Cómo trabajamos
Proceso en 4 etapas: relevamiento y asesoramiento, diseño y personalización, fabricación con láminas 3M y entrega logística a obra en todo el país.

### 4. Empresas clientes
Arcor, Bosal, Iveco, Klonal Laboratorios, Benito Roggio e Hijos S.A., MWM International, Panpharma, Pritty, Renault, Sachs, Sener, Volkswagen, Supercemento, BBC (Boetto y Buttigliengo), SACDE, Odebrecht, Chediack y TGS.

### 5. Contacto
- **Atención personalizada:** Gustavo Ramé
- **WhatsApp / Teléfono:** `0351 - 157 551 905`
- **Email:** `ventas@rgavialidad.com.ar`
- **Dirección:** Álvarez Condarco 2196, Córdoba, Argentina
