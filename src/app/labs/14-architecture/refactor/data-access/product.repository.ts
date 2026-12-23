import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";

import type { Product, ProductsResponse } from "@shared/domain/product.models";

@Injectable()
export class ProductRepository {
  readonly #http = inject(HttpClient);

  loadProducts() {
    return this.#http.get<ProductsResponse>("/api/products?limit=4");
  }

  saveProducts(productos: readonly Product[]): void {
    globalThis.localStorage?.setItem(
      "legacy-products",
      JSON.stringify(productos),
    );
  }
}
