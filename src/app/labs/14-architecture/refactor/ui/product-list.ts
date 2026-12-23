import { ChangeDetectionStrategy, Component, input } from "@angular/core";
import type { Product } from "@shared/domain/product.models";

@Component({
  selector: "app-product-list",
  template: `
    <ul>
      @for (producto of productos(); track producto.id) {
        <li>{{ producto.name }}</li>
      }
    </ul>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductList {
  readonly productos = input.required<readonly Product[]>();
}
