# Cashback SPA — Angular 19 (Standalone + Signals)

Proyecto de examen: SPA dividida en 7 componentes independientes standalone,
unificados en `AppComponent`, usando Angular 19, Signals y `@ngx-translate`.

## Requisitos
- Node.js 18.19+ o 20+
- Angular CLI 19 (`npm i -g @angular/cli@19`, opcional — también corre con `npx`)

## Instalación

```bash
npm install
```

## Levantar en desarrollo

```bash
npm start
# o
ng serve
```

Abre `http://localhost:4200`. Al ser un SPA de Angular, la navegación e
interacciones (cambio de categoría, paginado, orden, vista, idioma, modal de
login) **nunca refrescan la página** — todo se resuelve con Signals y
detección de cambios del propio Angular.

## Estructura

```
src/app/
  app.component.ts/html/scss        -> Componente principal (7. unifica todo)
  app.config.ts                     -> providers (HttpClient + ngx-translate)
  core/
    models/                        -> Interfaces + mappers de la API
    services/                      -> CategoriaService, MarcaService
  components/
    header/                        -> 1. Header (Login + modal Card)
    table/                         -> 2. Table
    menu/                          -> 3. Menu (activo/hover/neutro)
    marca/                         -> 4. Marca (paginado, vistas, orden)
    detalle/                       -> 5. Detalle ("Unlock the full power of")
    footer/                        -> 6. Footer (i18n global)
assets/i18n/es.json, en.json        -> Traducciones
```

## Endpoints consumidos

| Endpoint | Método | Uso |
|---|---|---|
| `/Examen/AngularApi/Categorias` | GET | Lista de categorías (Menu) |
| `/Examen/AngularApi/Categorias?idMenu=` | GET | Categoría puntual |
| `/Examen/AngularApi/Marcas?idMenu=` | GET | Marcas de una categoría (Marca, Detalle) |

Todas las llamadas usan `HttpClient` cumpliendo las 3 etapas del `subscribe`
(`next`, `error`, `complete`), con `catchError` + `throwError` en los
servicios para centralizar el manejo de excepciones y no propagar errores
crudos de HTTP a los componentes.

## Funcionalidades por componente

- **Header**: botón de login que abre un modal (Card) con formulario simple;
  estado de sesión con Signals.
- **Table**: tabla comparativa "Configuración recomendada vs personalizada"
  (radio buttons por fila), inspirada en la sección superior del mockup.
- **Menu**: consume `/Categorias`, botones con 3 estados (`activo`, `hover`,
  `neutro`) vía clases CSS condicionales; emite la categoría seleccionada.
- **Marca**: recibe `idCategoria` como `input()` signal; cuando cambia,
  recarga marcas vía `effect()`. Incluye:
  - Paginado: 7 elementos iniciales + botón "More Instant Coupons" que
    despliega el resto de la categoría.
  - Cambio de vista Mosaico / Galería (grid CSS distinto).
  - Ordenamiento ascendente/descendente por nombre o descripción de marca.
- **Detalle**: trae 1 elemento de al menos 4 categorías distintas (via
  `forkJoin`), tarjetas con fondo difuminado (`backdrop-filter: blur`).
- **Footer**: selector de idioma ES/EN que usa `TranslateService.use()`,
  afectando a **todos** los componentes que usan el pipe `translate`.
- **Componente principal**: junta los 6 componentes + paleta de
  colores/tipografía centralizada en `styles.scss` (variables CSS).

## Notas y supuestos

- El campo `descripción` (con tilde) de la API de Categorías se respeta tal
  cual en la interfaz `MenuItemApi`, pero se mapea a un modelo interno limpio
  (`Categoria { id, nombre }`) para no arrastrar el detalle de la tilde por
  toda la app.
- No se proveyó endpoint de autenticación, así que el login del Header es
  una simulación local (válida para efectos de UI/UX del examen).
- El campo `descripción` de Marcas se usa como `promo_marca` según se
  confirmó en la conversación de requerimientos.
