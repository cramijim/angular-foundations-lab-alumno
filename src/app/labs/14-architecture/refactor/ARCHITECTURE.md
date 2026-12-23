# Arquitectura del catálogo

## Objetivo

Separar las responsabilidades que antes estaban
mezcladas en LegacyCatalogPage.

## Decisiones

### Repository

He creado ProductRepository porque es el que se encarga de pedir a la api los productos y de guardarlos en el local store

### Store

He creado ProductCatalogStore guarda los productos y los ordena y me crea el mensaje

### Componente presentacional

ProductList se encarga de pintar el listado de productos

### Página

ProductCatalogPage coordina los componentes y el listado de productList

## Ventajas

- Cada archivo tiene una responsabilidad y es más fácil encontrar dónde hacer cambios.
- Si cambia la API, solo tengo que modificar el Repository.
- Los componentes son más sencillos porque no tienen toda la lógica mezclada.

## Tradeoffs

- Ahora tengo más archivos que antes.
- Tengo que configurar las dependencias con providers e inject().
- Para entender cómo se cargan los productos tengo que mirar varios archivos en vez de uno.
