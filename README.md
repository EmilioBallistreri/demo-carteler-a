# Demo Web - RGA Vialidad S.A.S. & Metalúrgica Ghea S.A.

Sitio web corporativo y catálogo interactivo de cartelería vial, señalética de obra y desarrollos metalúrgicos, desarrollado a partir del catálogo técnico oficial 2024 / 2025.

---

## 🚀 Cómo abrir y visualizar el sitio

El proyecto está diseñado para funcionar **sin dependencias complejas** ni necesidad de compilar código:

1. **Opción 1 (Directa):**
   - Hacé doble clic en `index.html` para abrirlo en cualquier navegador web moderno (Chrome, Edge, Firefox, Safari).

2. **Opción 2 (Servidor Local con Python en puerto 6005):**
   ```bash
   python -m http.server 6005
   ```
   Abrí en tu navegador: `http://localhost:6005`

3. **Opción 3 (Servidor Local con Node.js):**
   ```bash
   npx serve .
   ```

---

## 📋 Estructura y Contenidos Extraídos del PDF

El sitio incorpora la totalidad de los datos provistos en el catálogo técnico:

### 1. Datos Institucionales y de Contacto
- **Razón Social:** RGA VIALIDAD S.A.S.
- **Atención Comercial:** Gustavo Ramé
- **Teléfono / WhatsApp Directo:** `0351 - 157 551 905` (+54 9 351 755-1905)
- **Correo Electrónico:** `rgavialidadsas@gmail.com`
- **Planta Industrial Metalúrgica:** Metalúrgica Ghea S.A.
  - Dirección: Álvarez Condarco 2196, Córdoba, Argentina
  - Teléfono Fijo: `0351 - 4517442`
  - Email: `info@metalurgicagheasa.com.ar`
  - Web: `www.metalurgicagheasa.com.ar`

### 2. Servicios Destacados
1. **Cartelería Vial Permanente:** Señales reglamentarias, preventivas e informativas para rutas y autopistas (Pare, Ceda el Paso, Lomadas, carteles de destinos y kilometrajes).
2. **Señalización Transitoria de Obra:** Cartelería en chapa y plástico corrugado (Inicio de Obra 500m, Entrada/Salida de Camiones, Hombres Trabajando, Desvíos, Velocidad Máxima 20 km/h).
3. **Demarcación Vial Horizontal:** Pintura reflectiva y termoplástica con microesferas de vidrio para calzadas, sendas peatonales y playones industriales.
4. **Gasoductos y Tendidos de Alta Tensión:** Cartelería técnica normalizada para **Ecogas**, **TGS** y **Transener** (Avisos de no excavar, cañerías de gas, peligro alto voltaje y numeración de reconocimiento aéreo).
5. **Carteles Nomencladores Urbanos:** Nomencladores dobles para esquinas de calles, avenidas y loteos/barrios privados (Manzanas y lotes), montados sobre columnas con bulonería de seguridad.
6. **Carteles Ruteros y Gigantografías:** Estructuras reticuladas de gran formato para obras de gobierno (Gobierno de Córdoba, Vialidad Nacional) y publicidad rutera.
7. **Seguridad Industrial y de Planta (Norma IRAM 10005):**
   - Línea Atención (Amarillo / Negro)
   - Línea Prohibición (Rojo / Blanco)
   - Línea Obligación de EPP (Azul / Blanco)
   - Línea Evacuación y Emergencia (Verde / Blanco)
   - Línea Incendio (Matafuegos e Hidrantes)
   - Línea Tránsito en Planta (Control de velocidad interna, autoelevadores)
8. **Desarrollos Metalúrgicos y Ploteo Especial:** Pórticos viales, ménsulas pescantes, obras de carpintería y arquitectura metálica, y ploteo vehicular de uso intensivo.

### 3. Cómo Trabajamos & Estándares de Calidad
- **Homologación Técnica:** Diseños y medidas adaptados a normativas de seguridad vial vigentes en el territorio nacional.
- **Garantía 3M™ Oficial:** Productos confeccionados con láminas reflectivas 3M y respaldo directo de 3M Argentina.
- **Flexibilidad:** Medidas escalables proporcionalmente y diseños personalizados según pliego de licitación.
- **Capacidad Metalmecánica Propia:** Respaldo industrial de Metalúrgica Ghea S.A. en Córdoba.

### 4. Empresas Clientes Incorporadas (Página 17)
Arcor, Bosal, Iveco, Klonal Laboratorios, Benito Roggio e Hijos S.A., MWM International, Panpharma, Pritty, Renault, Sachs (ZF Sachs), Sener, Volkswagen, Supercemento, BBC (Boetto & Buttigliengo), SACDE, Odebrecht, Chediack, TGS, Ecogas, Transener, Vialidad Nacional y Gobierno de Córdoba.

---

## 🛠️ Tecnologías Empleadas
- **HTML5 Semántico y Accesible.**
- **Tailwind CSS (vía CDN):** Diseño responsive mobile-first y estética industrial pulida.
- **Lucide Icons:** Iconografía vectorial moderna y liviana.
- **JavaScript Vanilla:**
  - Filtrado en tiempo real por categorías y por barra de búsqueda.
  - Generador gráfico dinámico de señales viales e industriales.
  - Modal interactivo con ficha técnica de cada cartel.
  - Integración directa con la API de WhatsApp para envío de cotizaciones preformateadas.
