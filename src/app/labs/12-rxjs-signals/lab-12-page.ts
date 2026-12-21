import { HttpClient } from "@angular/common/http";
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from "@angular/core";
import { toObservable, toSignal } from "@angular/core/rxjs-interop";
import {
  map,
  of,
  debounceTime,
  distinctUntilChanged,
  switchMap,
  catchError,
} from "rxjs";

import { LabHeader } from "@shared/ui/lab-header/lab-header";

interface SuggestionsResponse {
  readonly items: readonly string[];
}

@Component({
  imports: [LabHeader],
  templateUrl: "./lab-12-page.html",
  styleUrl: "./lab-12-page.css",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Lab12Page {
  readonly #http = inject(HttpClient);
  readonly query = signal("");
  readonly #queryChanges = toObservable(this.query);

  readonly suggestions = toSignal(
    this.#queryChanges.pipe(
      debounceTime(250),
      distinctUntilChanged(),
      switchMap((texto) => {
        if (texto.length < 2) {
          return of([]);
        }

        return this.#http
          .get<SuggestionsResponse>("/api/suggestions", {
            params: { q: texto },
          })
          .pipe(
            map((respuesta) => respuesta.items),
            catchError((error) => {
              console.log("Error al buscar:", error);
              return of([]);
            }),
          );
      }),
    ),
    { initialValue: [] as readonly string[] },
  );

  onQuery(event: Event): void {
    const target = event.target;
    if (target instanceof HTMLInputElement) {
      this.query.set(target.value);
      console.log(this.query());
    }
  }
}
