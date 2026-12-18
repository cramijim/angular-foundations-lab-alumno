import { HttpErrorResponse, httpResource } from "@angular/common/http";
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
  ChangeDetectorRef,
} from "@angular/core";

import type { ProductsResponse } from "@shared/domain/product.models";
import { LabHeader } from "@shared/ui/lab-header/lab-header";

import { ProductsApi } from "./products-api";
import { firstValueFrom } from "rxjs";

@Component({
  imports: [LabHeader],
  providers: [ProductsApi],
  templateUrl: "./lab-11-page.html",
  styleUrl: "./lab-11-page.css",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Lab11Page {
  readonly #api = inject(ProductsApi);

  readonly products = httpResource<ProductsResponse>(
    () => "/api/products?limit=6",
  );
  readonly newProductName = signal("");
  readonly busy = signal(false);
  readonly feedback = signal("");
  readonly error = signal("");
  readonly #cdr = inject(ChangeDetectorRef);

  onName(event: Event): void {
    const target = event.target;
    if (target instanceof HTMLInputElement) {
      this.newProductName.set(target.value);
    }
  }

  async create(): Promise<void> {
    try {
      this.busy.set(true);
      this.error.set("");
      this.feedback.set("");

      const productoCreado = await firstValueFrom(
        this.#api.create(this.newProductName().trim()),
      );

      this.feedback.set(`Producto ${productoCreado.name} creado correctamente`);

      this.newProductName.set("");
      this.products.reload();
    } catch (error) {
      this.error.set(this.describeError(error));
    } finally {
      this.busy.set(false);
    }
  }

  async remove(productId: string): Promise<void> {
    try {
      this.busy.set(true);
      this.error.set("");
      this.feedback.set("");
      await firstValueFrom(this.#api.remove(productId));

      this.feedback.set("Producto eliminado correctamente");
      this.products.reload();
    } catch (error) {
      this.error.set(this.describeError(error));
    } finally {
      this.busy.set(false);
    }
    void productId;
  }

  describeError(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      return error.error?.message ?? `Error HTTP ${error.status}`;
    }
    return "Se produjo un error inesperado.";
  }
}
