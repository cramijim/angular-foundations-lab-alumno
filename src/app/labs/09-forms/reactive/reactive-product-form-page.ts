import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import {
  FormGroup,
  FormControl,
  Validators,
  ReactiveFormsModule,
  AbstractControl,
  ValidationErrors,
} from "@angular/forms";

import {
  EMPTY_PRODUCT_DRAFT,
  subcategoriesFor,
  normalizeProductDraft,
  isValidSubcategory,
} from "../product-form.domain";
import { CATEGORIES } from "@shared/data/catalog.data";
import type { ProductDraft } from "@shared/domain/product.models";

function validarPrecios(control: AbstractControl): ValidationErrors | null {
  const basePriceFun = control.get("basePrice")?.value;
  const salePriceFun = control.get("salePrice")?.value;
  if (salePriceFun > 0 && salePriceFun >= basePriceFun) {
    return { precioInvalido: true };
  }

  return null;
}

function validationStockFisico(
  control: AbstractControl,
): ValidationErrors | null {
  const stockFun = control.get("stock")?.value;
  const tipoProducto = control.get("kind")?.value;
  if (tipoProducto === "physical" && stockFun <= 0) {
    return { physicalStockRequired: true };
  }

  return null;
}

@Component({
  imports: [ReactiveFormsModule],
  template: `
    <section class="form-layout">
      <div class="card product-form">
        <span class="variant-badge">Reactive Forms</span>
        <h2>Alta de producto</h2>
        <form [formGroup]="reactiveForm" (ngSubmit)="guardar()">
          <div class="form-grid">
            <!-- Nombre -->
            <div class="field">
              <label for="reactive-name">Nombre</label>
              <input id="reactive-name" type="text" formControlName="name" />
              @if (
                reactiveForm.controls.name.touched &&
                reactiveForm.controls.name.hasError("required")
              ) {
                <p>El nombre es obligatorio</p>
              } @else if (
                reactiveForm.controls.name.touched &&
                (reactiveForm.controls.name.hasError("minlength") ||
                  reactiveForm.controls.name.hasError("maxlength"))
              ) {
                <p>El nombre debe tener entre 3 y 80 caracteres</p>
              }
            </div>

            <!-- Categoría -->
            <div class="field">
              <label for="reactive-category">Categoría</label>
              <select id="reactive-category" formControlName="categoryId">
                <option value="">Selecciona una categoría</option>
                @for (category of categories; track category.id) {
                  <option [value]="category.id">
                    {{ category.name }}
                  </option>
                }
              </select>
            </div>

            <!-- Subcategoría -->
            <div class="field">
              <label for="reactive-subcategory">Subcategoría</label>
              <select id="reactive-subcategory" formControlName="subcategoryId">
                <option value="">Selecciona una subcategoría</option>
                @for (subcategoria of subcategorias; track subcategoria.id) {
                  <option [value]="subcategoria.id">
                    {{ subcategoria.name }}
                  </option>
                }
              </select>
            </div>

            <!-- Tipo -->
            <div class="field">
              <label for="reactive-kind">Tipo de producto</label>
              <select id="reactive-kind" formControlName="kind">
                <option value="physical">Físico</option>
                <option value="digital">Digital</option>
              </select>
              @if (
                reactiveForm.hasError("physicalStockRequired") &&
                (reactiveForm.controls.kind.touched ||
                  reactiveForm.controls.stock.touched)
              ) {
                <p>Si el Producto está en físicon no puede ser 0 el stock</p>
              }
            </div>

            <!-- Precio base -->
            <div class="field">
              <label for="reactive-base-price">Precio base</label>
              <input
                id="reactive-base-price"
                type="number"
                step="0.01"
                formControlName="basePrice"
              />
            </div>

            <!-- Precio promocional -->
            <div class="field">
              <label for="reactive-sale-price">Precio promocional</label>
              <input
                id="reactive-sale-price"
                type="number"
                step="0.01"
                formControlName="salePrice"
              />

              @if (
                reactiveForm.hasError("precioInvalido") &&
                reactiveForm.controls.salePrice.touched
              ) {
                <p>El precio promocional debe ser inferior al precio base.</p>
              }
            </div>

            <!-- Stock -->
            <div class="field">
              <label for="reactive-stock">Stock</label>
              <input
                id="reactive-stock"
                type="number"
                step="1"
                formControlName="stock"
              />
            </div>

            <!-- Descripción -->
            <div class="field field--wide">
              <label for="reactive-description">Descripción</label>
              <textarea
                id="reactive-description"
                rows="4"
                formControlName="description"
              ></textarea>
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
export default class ReactiveProductFormPage {
  readonly categories = CATEGORIES;
  readonly productoGuardado = signal<ProductDraft | null>(null);
  readonly reactiveForm = new FormGroup(
    {
      name: new FormControl(EMPTY_PRODUCT_DRAFT.name, {
        nonNullable: true,
        validators: [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(80),
        ],
      }),

      categoryId: new FormControl(EMPTY_PRODUCT_DRAFT.categoryId, {
        nonNullable: true,
        validators: [Validators.required],
      }),

      subcategoryId: new FormControl(EMPTY_PRODUCT_DRAFT.subcategoryId, {
        nonNullable: true,
        validators: [Validators.required],
      }),

      kind: new FormControl(EMPTY_PRODUCT_DRAFT.kind, {
        nonNullable: true,
        validators: [Validators.required],
      }),

      basePrice: new FormControl(EMPTY_PRODUCT_DRAFT.basePrice, {
        nonNullable: true,
        validators: [Validators.min(0.01)],
      }),

      salePrice: new FormControl(EMPTY_PRODUCT_DRAFT.salePrice, {
        nonNullable: true,
        validators: [Validators.min(0)],
      }),

      stock: new FormControl(EMPTY_PRODUCT_DRAFT.stock, {
        nonNullable: true,
        validators: [Validators.min(0)],
      }),

      description: new FormControl(EMPTY_PRODUCT_DRAFT.description, {
        nonNullable: true,
        validators: [Validators.maxLength(240)],
      }),
    },
    {
      validators: [validarPrecios, validationStockFisico],
    },
  );

  get subcategorias() {
    const categoria = this.reactiveForm.controls.categoryId.value;
    return subcategoriesFor(categoria);
  }

  constructor() {
    this.reactiveForm.controls.categoryId.valueChanges.subscribe(
      (categoria) => {
        const subcategoria = this.reactiveForm.controls.subcategoryId.value;

        if (!isValidSubcategory(categoria, subcategoria)) {
          this.reactiveForm.controls.subcategoryId.setValue("");
        }
      },
    );
  }

  guardar(): void {
    if (this.reactiveForm.invalid) {
      this.reactiveForm.markAllAsTouched();
      console.log("salgo");
      return;
    }

    const producto = this.reactiveForm.getRawValue();
    const productoNormalizado = normalizeProductDraft(producto);
    this.productoGuardado.set(productoNormalizado);
    console.log(productoNormalizado);
  }
}
