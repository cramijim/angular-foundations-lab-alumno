import { Injectable, inject, signal, computed } from "@angular/core";
import { firstValueFrom } from "rxjs";

import { ProductRepository } from "../data-access/product.repository";
import type { Product } from "@shared/domain/product.models";

@Injectable()
export class ProductCatalogStore {
  readonly #repository = inject(ProductRepository);
  readonly #productosRecibidos = signal<readonly Product[]>([]);
  readonly productosOriginales = this.#productosRecibidos.asReadonly();
  readonly #mensaje = signal("");
  readonly message = this.#mensaje.asReadonly();

  async load(): Promise<void> {
    this.#mensaje.set("Cargando…");
    const respuestaServidor = await firstValueFrom(
      this.#repository.loadProducts(),
    );

    this.#productosRecibidos.set(respuestaServidor.items);
    this.#repository.saveProducts(this.productosOrdenados());
    this.#mensaje.set(`${respuestaServidor.items.length} productos cargados.`);
  }

  readonly productosOrdenados = computed(() => {
    const listaSinOrdenar = this.#productosRecibidos();

    return [...listaSinOrdenar].sort((a, b) => a.name.localeCompare(b.name));
  });
}
