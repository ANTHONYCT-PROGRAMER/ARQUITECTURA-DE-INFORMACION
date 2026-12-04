# MAGItechnology — Tienda Virtual de Cómputo y Complementos

Aplicación web implementada en **React + Vite** aplicando la **Arquitectura de la Información (IA)** diseñada según **Nielsen Norman Group (NN/g)**, **Baymard Institute**, **Google Product Taxonomy** y **Schema.org**.

## Ejecución local

En Windows PowerShell (si `npm` está restringido por `ExecutionPolicy`, usar `npm.cmd`):

```powershell
cd "MAGItechnology"
npm.cmd install
npm.cmd run dev
```

Para generar el *bundle* de producción:

```powershell
npm.cmd run build
```

## Mapeo entre Arquitectura de Información y UI

* **Navegación Global + Megamenú (`src/components/Header.jsx`):** Exposición directa de las 6 secciones de Nivel 1 (`TAX-01` a `TAX-06`) y las 14 subcategorías de Nivel 2 definidas en `src/data/taxonomy.js`. Activa el botón **"Ver códigos IA (NN/g)"** en la barra superior para visualizar la trazabilidad taxonómica en pantalla.
* **Buscador con Vocabulario Controlado (`src/utils/iaHelpers.js`):** Resuelve sinónimos rechazados (ej. *placa base*, *placa de video*, *chasis*, *mouses*) hacia su categoría controlada.
* **Filtros Facetados por Categoría (`src/components/CategoryView.jsx`):** Lógica **OR** dentro de cada faceta y **AND** entre facetas con conteo dinámico en vivo y buscador interno en filtros extensos (Baymard Institute).
* **Comparador Técnico y Compatibilidad (`src/components/ComparatorView.jsx`):** Comparación lado a lado de hasta 4 productos equivalentes con opción *"Resaltar solo diferencias"* y validación de compatibilidad (Socket CPU–Placa, DDR4/DDR5, longitud GPU–Gabinete y potencia PSU).
* **Promociones y Bundles (`src/components/PromotionsView.jsx`):** Ofertas con `Offer.priceValidUntil`, combos prevalidadados y liquidación.
* **Ficha de Producto + Enlaces Relacionados (`src/components/ProductDetailView.jsx`):** Metadatos `Schema.org` JSON-LD inspeccionables y sugerencias de componentes compatibles (Actividad 5 de NN/g).
* **Compra en Línea y Soporte (`src/components/CheckoutView.jsx`, `src/components/SupportAccountView.jsx`):** Carrito con cupones (`MAGI10`, `ENVIOFREE`), cálculo temprano de envío, checkout, confirmación, listas de armado, garantías y guías.
