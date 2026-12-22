import { computed, Injectable, signal } from "@angular/core";

import { DEMO_PRODUCTS } from "@shared/data/catalog.data";
import { filter } from "rxjs";

@Injectable()
export class ProductsStore {
  readonly #query = signal("");
  readonly #favoriteIds = signal<ReadonlySet<string>>(new Set());

  readonly query = this.#query.asReadonly();
  readonly favorites = this.#favoriteIds.asReadonly();
  readonly favoriteCount = computed(() => this.#favoriteIds().size);
  readonly visibleProducts = computed(() => {
    const texto = this.#query().toLowerCase();
    const textFiltrado = DEMO_PRODUCTS.filter((textoF) => {
      return textoF.name.toLowerCase().includes(texto);
    });
    return textFiltrado;
  });

  setQuery(query: string): void {
    // TODO: actualiza el estado de búsqueda encapsulado.
    this.#query.set(query);
    void query;
  }

  isFavorite(productId: string): boolean {
    return this.#favoriteIds().has(productId);
  }

  toggleFavorite(productId: string): void {
    const favoritos = new Set(this.#favoriteIds());

    if (favoritos.has(productId)) {
      favoritos.delete(productId);
    } else {
      favoritos.add(productId);
    }
    this.#favoriteIds.set(favoritos);
    void productId;
  }
}
