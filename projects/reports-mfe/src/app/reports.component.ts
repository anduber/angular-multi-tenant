import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MockApiService, ReportItem } from '@shared-lib';

@Component({
  selector: 'app-reports-mfe',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="reports-mfe">
      <div class="reports-header">
        <h3>Reports MFE (Nested Micro-Frontend)</h3>
        <span class="mfe-badge">Loaded via loadRemoteModule</span>
      </div>

      @if (loading) {
        <div class="reports-loading">
          @for (i of [1,2,3]; track i) {
            <div class="skeleton-row"></div>
          }
        </div>
      } @else {
        <div class="reports-list">
          @for (report of reports; track report.id) {
            <div class="report-card">
              <div class="report-info">
                <span class="report-name">{{ report.name }}</span>
                <span class="report-type">{{ report.type }}</span>
              </div>
              <div class="report-meta">
                <span
                  class="report-status"
                  [class.ready]="report.status === 'Ready'"
                  [class.processing]="report.status === 'Processing'"
                >
                  {{ report.status }}
                </span>
                <span class="report-date">{{ report.generatedAt | date:'short' }}</span>
              </div>
            </div>
          }
        </div>
      }
    </div>
  `,
  styles: [`
    .reports-mfe { display: flex; flex-direction: column; gap: 1rem; }

    .reports-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.5rem;
    }

    .reports-header h3 {
      margin: 0;
      font-size: 0.95rem;
      font-weight: 600;
      color: #e2e8f0;
    }

    .mfe-badge {
      font-size: 0.65rem;
      padding: 0.2rem 0.6rem;
      background: rgba(14,165,233,0.15);
      color: #38bdf8;
      border-radius: 9999px;
      font-weight: 600;
      letter-spacing: 0.02em;
    }

    .reports-list { display: flex; flex-direction: column; gap: 0.5rem; }

    .report-card {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem 1.25rem;
      background: #0f172a;
      border: 1px solid #334155;
      border-radius: 8px;
      transition: border-color 0.15s;
    }

    .report-card:hover { border-color: #475569; }

    .report-info { display: flex; flex-direction: column; gap: 0.2rem; }
    .report-name { font-size: 0.875rem; font-weight: 600; color: #e2e8f0; }
    .report-type { font-size: 0.75rem; color: #94a3b8; }

    .report-meta { display: flex; align-items: center; gap: 1rem; }

    .report-status {
      font-size: 0.7rem;
      font-weight: 600;
      padding: 0.2rem 0.5rem;
      border-radius: 9999px;
    }

    .report-status.ready { background: rgba(34,197,94,0.15); color: #22c55e; }
    .report-status.processing { background: rgba(234,179,8,0.15); color: #eab308; }

    .report-date { font-size: 0.75rem; color: #64748b; }

    .reports-loading { display: flex; flex-direction: column; gap: 0.5rem; }
    .skeleton-row {
      height: 60px;
      background: #0f172a;
      border-radius: 8px;
      animation: pulse 1.5s infinite;
    }

    @keyframes pulse {
      0%, 100% { opacity: 0.6; }
      50% { opacity: 1; }
    }
  `],
})
export class ReportsMfeComponent implements OnInit {
  private readonly apiService = inject(MockApiService);
  private readonly cdr = inject(ChangeDetectorRef);

  reports: ReportItem[] = [];
  loading = true;

  ngOnInit(): void {
    this.apiService.fetchReportsData().subscribe({
      next: (data: ReportItem[]) => {
        this.reports = data;
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.loading = false;
        this.cdr.markForCheck();
      },
    });
  }
}
