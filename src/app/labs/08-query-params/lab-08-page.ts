import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";

import { CATEGORIES, DEMO_PRODUCTS } from "@shared/data/catalog.data";
import { LabHeader } from "@shared/ui/lab-header/lab-header";

@Component({
  imports: [LabHeader],
  templateUrl: "./lab-08-page.html",
  styleUrl: "./lab-08-page.css",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Lab08Page {
  readonly #route = inject(ActivatedRoute);
  readonly #router = inject(Router);

  readonly categories = CATEGORIES;
  readonly search = signal(
    this.#route.snapshot.queryParamMap.get("search") ?? "teclado",
  );
  readonly category = signal(
    this.#route.snapshot.queryParamMap.get("category") ?? "hardware",
  );

  readonly visibleProducts = computed(() => {
    console.log("click");
    if (this.category() || this.search()) {
      const newCategory = DEMO_PRODUCTS.filter((productoActual) => {
        return (
          this.category() === "" ||
          productoActual.categoryId === this.category()
        );
      }).filter((productoActual) => {
        return productoActual.name
          .trim()
          .toLocaleLowerCase()
          .includes(this.search().trim().toLocaleLowerCase());
      });

      return newCategory;
    }

    return DEMO_PRODUCTS;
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

  applyFilters(): void {
    this.#router.navigate([], {
      relativeTo: this.#route,
      queryParams: {
        search: this.search() ? this.search() : null,
        category: this.category() ? this.category() : null,
      },
    });
  }

  constructor() {
    console.log(this.categories);
    console.log(this.category());
  }
}
