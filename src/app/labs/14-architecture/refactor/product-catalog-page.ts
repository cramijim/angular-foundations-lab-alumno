import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { ProductCatalogStore } from "./state/product-catalog.store";
import { ProductRepository } from "./data-access/product.repository";

import { ProductList } from "./ui/product-list";

@Component({
  selector: "app-product-catalog-page",
  imports: [ProductList],
  providers: [ProductCatalogStore, ProductRepository],
  template: `<button type="button" (click)="store.load()">
      Cargar productos
    </button>
    <p>{{ store.message() }}</p>
    <app-product-list [productos]="store.productosOrdenados()" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductCatalogPage {
  readonly store = inject(ProductCatalogStore);
}
