import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskWidgetBase } from '../task-widget-base';
import { TableRow } from '../../../core/services/mock-api.service';

@Component({
  selector: 'app-table-widget',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="table-widget">
      <div class="table-header">
        <h3>Recent Orders</h3>
        <span class="table-badge">{{ rows.length }} records</span>
      </div>

      @if (loading) {
        <div class="table-loading">
          @for (i of [1,2,3,4,5]; track i) {
            <div class="skeleton-row"></div>
          }
        </div>
      } @else if (error) {
        <div class="widget-error">{{ error }}</div>
      } @else {
        <div class="table-container">
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              @for (row of paginatedRows; track row.id) {
                <tr>
                  <td class="order-id">{{ row.id }}</td>
                  <td>{{ row.customer }}</td>
                  <td class="amount">\${{ row.amount | number:'1.2-2' }}</td>
                  <td>
                    <span
                      class="status-badge"
                      [class.completed]="row.status === 'Completed'"
                      [class.pending]="row.status === 'Pending'"
                      [class.processing]="row.status === 'Processing'"
                    >
                      {{ row.status }}
                    </span>
                  </td>
                  <td class="date">{{ row.date }}</td>
                </tr>
              }
            </tbody>
          </table>
        </div>

        <div class="pagination">
          <button
            [disabled]="currentPage === 1"
            (click)="changePage(currentPage - 1)"
          >
            Previous
          </button>
          <span class="page-info">
            Page {{ currentPage }} of {{ totalPages }}
          </span>
          <button
            [disabled]="currentPage === totalPages"
            (click)="changePage(currentPage + 1)"
          >
            Next
          </button>
        </div>
      }
    </div>
  `,
  styles: [`
    .table-widget {
      background: #1e293b;
      border: 1px solid #334155;
      border-radius: 12px;
      overflow: hidden;
    }

    .table-header {
      padding: 1.25rem 1.5rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid #334155;
    }

    .table-header h3 {
      margin: 0;
      font-size: 0.95rem;
      font-weight: 600;
      color: #e2e8f0;
    }

    .table-badge {
      font-size: 0.75rem;
      padding: 0.25rem 0.6rem;
      background: rgba(79,70,229,0.15);
      color: #818cf8;
      border-radius: 9999px;
      font-weight: 500;
    }

    .table-container { overflow-x: auto; }

    table {
      width: 100%;
      border-collapse: collapse;
    }

    thead th {
      padding: 0.75rem 1.5rem;
      text-align: left;
      font-size: 0.75rem;
      font-weight: 600;
      color: #94a3b8;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      background: #0f172a;
    }

    tbody td {
      padding: 0.875rem 1.5rem;
      font-size: 0.875rem;
      color: #cbd5e1;
      border-bottom: 1px solid #1e293b;
    }

    tbody tr { background: #1e293b; transition: background 0.15s; }
    tbody tr:hover { background: #263244; }

    .order-id { font-weight: 600; color: #e2e8f0; }
    .amount { font-family: 'SF Mono', monospace; font-weight: 600; color: #e2e8f0; }
    .date { color: #64748b; }

    .status-badge {
      display: inline-block;
      padding: 0.2rem 0.6rem;
      border-radius: 9999px;
      font-size: 0.75rem;
      font-weight: 600;
    }

    .status-badge.completed { background: rgba(34,197,94,0.15); color: #22c55e; }
    .status-badge.pending { background: rgba(234,179,8,0.15); color: #eab308; }
    .status-badge.processing { background: rgba(14,165,233,0.15); color: #38bdf8; }

    .pagination {
      padding: 1rem 1.5rem;
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 1rem;
      border-top: 1px solid #334155;
    }

    .pagination button {
      padding: 0.4rem 1rem;
      background: #334155;
      color: #e2e8f0;
      border: 1px solid #475569;
      border-radius: 6px;
      cursor: pointer;
      font-size: 0.8rem;
      font-family: inherit;
      transition: all 0.15s;
    }

    .pagination button:hover:not(:disabled) { background: #475569; }
    .pagination button:disabled { opacity: 0.4; cursor: not-allowed; }
    .page-info { font-size: 0.8rem; color: #94a3b8; }

    .table-loading { padding: 1rem 1.5rem; display: flex; flex-direction: column; gap: 0.5rem; }
    .skeleton-row {
      height: 44px;
      background: #263244;
      border-radius: 6px;
      animation: pulse 1.5s infinite;
    }

    @keyframes pulse {
      0%, 100% { opacity: 0.6; }
      50% { opacity: 1; }
    }

    .widget-error {
      padding: 1rem 1.5rem;
      background: rgba(239,68,68,0.1);
      color: #ef4444;
      text-align: center;
    }
  `],
})
export class TableWidgetComponent extends TaskWidgetBase {
  rows: TableRow[] = [];
  currentPage = 1;
  pageSize = 5;

  get totalPages(): number {
    return Math.ceil(this.rows.length / this.pageSize);
  }

  get paginatedRows(): TableRow[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.rows.slice(start, start + this.pageSize);
  }

  changePage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  protected override loadData(): void {
    this.apiService.fetchTableData().subscribe({
      next: (data) => {
        this.rows = data;
        this.setLoading(false);
      },
      error: (err) => this.setError(err.message),
    });
  }
}
