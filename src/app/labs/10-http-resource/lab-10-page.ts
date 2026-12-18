import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { httpResource } from "@angular/common/http";
import { CATEGORIES } from "@shared/data/catalog.data";
import { LabHeader } from "@shared/ui/lab-header/lab-header";

import type { ProductsResponse } from "@shared/domain/product.models";

@Component({
  imports: [LabHeader],
  templateUrl: "./lab-10-page.html",
  styleUrl: "./lab-10-page.css",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Lab10Page {
  readonly categories = CATEGORIES;
  readonly search = signal("");
  readonly category = signal("");
  readonly productos = httpResource<ProductsResponse>(() => {
    const params = new URLSearchParams();
    if (this.search()) {
      params.set("search", this.search());
    }
    if (this.category()) {
      params.set("category", this.category());
    }
    return {
      url: "/api/products",
      params: Object.fromEntries(params),
    };
  });

  onSearch(event: Event): void {
    const target = event.target;
    if (target instanceof HTMLInputElement) {
      this.search.set(target.value);
    }
  }

  onCategory(event: Event): void {
    const target = event.target;
    if (target instanceof HTMLSelectElement) {
      this.category.set(target.value);
    }
  }
}
