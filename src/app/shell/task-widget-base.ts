import { Observable } from 'rxjs';

export abstract class TaskWidgetBase<T = unknown> {
  abstract readonly widgetId: string;
  abstract load(): Observable<T>;
}
