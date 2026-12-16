import {
  ChangeDetectionStrategy,
  Component,
  signal,
  computed,
} from "@angular/core";
import {
  form,
  required,
  minLength,
  maxLength,
  FormField,
  min,
  validate,
  submit,
} from "@angular/forms/signals";
import {
  EMPTY_PRODUCT_DRAFT,
  subcategoriesFor,
  normalizeProductDraft,
  isValidSubcategory,
} from "../product-form.domain";

import type { ProductDraft } from "@shared/domain/product.models";
import { CATEGORIES } from "@shared/data/catalog.data";

@Component({
  imports: [FormField],
  template: `
    <section class="form-layout">
      <div class="card product-form">
        <span class="variant-badge">Signal Forms</span>
        <h2>Alta de producto</h2>

        <form (submit)="$event.preventDefault(); guardar()">
          <div class="form-grid">
            <!-- Nombre -->
            <div class="field">
              <label for="signal-name">Nombre</label>
              <input
                id="signal-name"
                type="text"
                [formField]="formulario.name"
              />
              @if (formulario.name().touched() && formulario.name().invalid()) {
                @for (error of formulario.name().errors(); track $index) {
                  <p>{{ error.message }}</p>
                }
              }
            </div>

            <!-- Categoría -->
            <div class="field">
              <label for="signal-category">Categoría</label>
              <select
                id="signal-category"
                [formField]="formulario.categoryId"
                (change)="cambiarCategoria($event)"
              >
                <option value="">Selecciona una categoría</option>

                @for (category of categories; track category.id) {
                  <option [value]="category.id">
                    {{ category.name }}
                  </option>
                }
              </select>
              @if (
                formulario.categoryId().touched() &&
                formulario.categoryId().invalid()
              ) {
                @for (error of formulario.categoryId().errors(); track $index) {
                  <p>{{ error.message }}</p>
                }
              }
            </div>

            <!-- Subcategoría -->
            <div class="field">
              <label for="signal-subcategory">Subcategoría</label>
              <select
                id="signal-subcategory"
                [formField]="formulario.subcategoryId"
                (change)="cambiarSubcategoria($event)"
              >
                <option value="">Selecciona una subcategoría</option>

                @for (subcategoria of subcategorias(); track subcategoria.id) {
                  <option [value]="subcategoria.id">
                    {{ subcategoria.name }}
                  </option>
                }
              </select>

              @if (
                formulario.subcategoryId().touched() &&
                formulario.subcategoryId().invalid()
              ) {
                @for (
                  error of formulario.subcategoryId().errors();
                  track $index
                ) {
                  <p>{{ error.message }}</p>
                }
              }
            </div>
            <!-- Tipo de producto -->
            <div class="field">
              <label for="signal-kind">Tipo de producto</label>
              <select id="signal-kind" [formField]="formulario.kind">
                <option value="physical">Físico</option>
                <option value="digital">Digital</option>
              </select>
            </div>

            <!-- Precio base -->
            <div class="field">
              <label for="signal-base-price">Precio base</label>
              <input
                id="signal-base-price"
                type="number"
                step="0.01"
                [formField]="formulario.basePrice"
              />
              @if (
                formulario.basePrice().touched() &&
                formulario.basePrice().invalid()
              ) {
                @for (error of formulario.basePrice().errors(); track $index) {
                  <p>{{ error.message }}</p>
                }
              }
            </div>

            <!-- Precio promocional -->
            <div class="field">
              <label for="signal-sale-price">Precio promocional</label>
              <input
                id="signal-sale-price"
                type="number"
                step="0.01"
                [formField]="formulario.salePrice"
              />

              @if (
                formulario.salePrice().touched() &&
                formulario.salePrice().invalid()
              ) {
                @for (error of formulario.salePrice().errors(); track $index) {
                  <p>{{ error.message }}</p>
                }
              }
            </div>

            <!-- Stock -->
            <div class="field">
              <label for="signal-stock">Stock</label>
              <input
                id="signal-stock"
                type="number"
                step="1"
                [formField]="formulario.stock"
              />

              @if (
                formulario.kind().touched() || formulario.stock().touched()
              ) {
                @for (error of formulario.stock().errors(); track $index) {
                  <p>{{ error.message }}</p>
                }
              }
            </div>

            <!-- Descripción -->
            <div class="field field--wide">
              <label for="signal-description">Descripción</label>
              <textarea
                id="signal-description"
                rows="4"
                [formField]="formulario.description"
              ></textarea>
              @if (
                formulario.description().touched() &&
                formulario.description().invalid()
              ) {
                @for (
                  error of formulario.description().errors();
                  track $index
                ) {
                  <p>{{ error.message }}</p>
                }
              }
            </div>
          </div>
          <button class="button" type="submit">Guardar producto</button>
        </form>
      </div>

      @if (productoGuardado(); as producto) {
        <div class="card payload" data-testid="submitted-payload">
          <h3>Producto guardado</h3>

          <p>Nombre: {{ producto.name }}</p>
          <p>Categoría: {{ producto.categoryId }}</p>
          <p>Subcategoría: {{ producto.subcategoryId }}</p>
          <p>Precio base: {{ producto.basePrice }}</p>
          <p>Precio promocional: {{ producto.salePrice }}</p>
          <p>Stock: {{ producto.stock }}</p>
          <p>Tipo: {{ producto.kind }}</p>
          <p>Descripción: {{ producto.description }}</p>
        </div>
      }
    </section>
  `,
  styleUrl: "../product-form.css",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class SignalProductFormPage {
  readonly modelo = signal({ ...EMPTY_PRODUCT_DRAFT });
  readonly categories = CATEGORIES;
  readonly subcategorias = computed(() => {
    return subcategoriesFor(this.modelo().categoryId);
  });

  readonly productoGuardado = signal<ProductDraft | null>(null);
  readonly formulario = form(this.modelo, (path) => {
    required(path.name, {
      message: "El nombre es obligatorio",
    });
    minLength(path.name, 3);
    maxLength(path.name, 80);
    required(path.categoryId);
    required(path.subcategoryId);
    min(path.basePrice, 0.01);
    min(path.salePrice, 0);
    maxLength(path.description, 240);

    // validacion precio base
    validate(path.salePrice, ({ value, valueOf }) => {
      const precioPromocional = value();
      const precioBase = valueOf(path.basePrice);
      if (precioPromocional > 0 && precioPromocional >= precioBase) {
        return {
          kind: "invalidSalePrice",
          message: "El precio promocional debe ser inferior al precio base",
        };
      }
      return null;
    });

    validate(path.subcategoryId, ({ value, valueOf }) => {
      const subcategoria = value();
      const categoria = valueOf(path.categoryId);

      if (
        categoria &&
        subcategoria &&
        !isValidSubcategory(categoria, subcategoria)
      ) {
        return {
          kind: "invalidSubcategory",
          message: "La subcategoría no pertenece a la categoría seleccionada",
        };
      }

      return null;
    });

    validate(path.stock, ({ value, valueOf }) => {
      const verStock = value();
      const tipoProducto = valueOf(path.kind);
      if (tipoProducto === "physical" && verStock <= 0) {
        return {
          kind: "physicalStockRequired",
          message: "Un producto físico exige stock mayor que cero",
        };
      }
      return null;
    });
  });

  cambiarCategoria(event: Event): void {
    const target = event.target;

    if (!(target instanceof HTMLSelectElement)) {
      return;
    }

    const categoria = target.value;
    const subcategoria = this.modelo().subcategoryId;

    this.modelo.update((actual) => ({
      ...actual,
      categoryId: categoria,
      subcategoryId:
        subcategoria && isValidSubcategory(categoria, subcategoria)
          ? subcategoria
          : "",
    }));
  }

  cambiarSubcategoria(event: Event): void {
    const target = event.target;

    if (!(target instanceof HTMLSelectElement)) {
      return;
    }

    this.modelo.update((actual) => ({
      ...actual,
      subcategoryId: target.value,
    }));
  }

  async guardar(): Promise<void> {
    console.log("DATOS:", this.modelo());
    console.log("INVALID:", this.formulario().invalid());

    await submit(this.formulario, async () => {
      console.log("ENTRÓ EN SUBMIT VÁLIDO");

      const productoNormalizado = normalizeProductDraft(this.modelo());

      this.productoGuardado.set(productoNormalizado);

      console.log("PRODUCTO GUARDADO:", this.productoGuardado());
    });
  }
}
