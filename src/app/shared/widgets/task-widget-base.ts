import { Directive, Input, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { MockApiService } from '../../core/services/mock-api.service';

@Directive()
export abstract class TaskWidgetBase implements OnInit {
  @Input() widgetId = '';
  @Input() config: Record<string, unknown> = {};

  protected readonly apiService = inject(MockApiService);
  protected readonly cdr = inject(ChangeDetectorRef);
  protected loading = true;
  protected error: string | null = null;

  ngOnInit(): void {
    this.loadData();
  }

  protected abstract loadData(): void;

  protected setLoading(loading: boolean): void {
    this.loading = loading;
    this.cdr.markForCheck();
  }

  protected setError(error: string): void {
    this.error = error;
    this.loading = false;
    this.cdr.markForCheck();
  }
}
