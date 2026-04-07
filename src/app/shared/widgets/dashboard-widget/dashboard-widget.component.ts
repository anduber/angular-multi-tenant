import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskWidgetBase } from '../task-widget-base';
import { DashboardData } from '../../../core/services/mock-api.service';

@Component({
  selector: 'app-dashboard-widget',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dashboard-widget">
      @if (loading) {
        <div class="widget-loading">
          <div class="skeleton-grid">
            <div class="skeleton-card"></div>
            <div class="skeleton-card"></div>
            <div class="skeleton-card"></div>
            <div class="skeleton-card"></div>
          </div>
        </div>
      } @else if (error) {
        <div class="widget-error">{{ error }}</div>
      } @else if (data) {
        <div class="stats-grid">
          <div class="stat-card revenue">
            <div class="stat-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>
              </svg>
            </div>
            <div class="stat-content">
              <span class="stat-label">Total Revenue</span>
              <span class="stat-value">\${{ data.totalRevenue | number }}</span>
              <span class="stat-change positive">+12.5%</span>
            </div>
          </div>

          <div class="stat-card orders">
            <div class="stat-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="1" y="3" width="15" height="13"/><polygon points="16,8 20,8 23,11 23,16 16,16 16,8"/>
                <circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
              </svg>
            </div>
            <div class="stat-content">
              <span class="stat-label">Total Orders</span>
              <span class="stat-value">{{ data.totalOrders | number }}</span>
              <span class="stat-change positive">+8.2%</span>
            </div>
          </div>

          <div class="stat-card users">
            <div class="stat-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/>
              </svg>
            </div>
            <div class="stat-content">
              <span class="stat-label">Active Users</span>
              <span class="stat-value">{{ data.activeUsers }}</span>
              <span class="stat-change positive">+3.1%</span>
            </div>
          </div>

          <div class="stat-card conversion">
            <div class="stat-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="22,12 18,12 15,21 9,3 6,12 2,12"/>
              </svg>
            </div>
            <div class="stat-content">
              <span class="stat-label">Conversion Rate</span>
              <span class="stat-value">{{ data.conversionRate }}%</span>
              <span class="stat-change negative">-0.4%</span>
            </div>
          </div>
        </div>

        <div class="chart-section">
          <h3>Revenue Trend</h3>
          <div class="chart-bars">
            @for (item of data.revenueChart; track item.month) {
              <div class="chart-bar-group">
                <div class="chart-bar-wrapper">
                  <div
                    class="chart-bar"
                    [style.height.%]="(item.value / maxChartValue) * 100"
                  ></div>
                </div>
                <span class="chart-label">{{ item.month }}</span>
              </div>
            }
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .dashboard-widget { display: flex; flex-direction: column; gap: 1.5rem; }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1rem;
    }

    .stat-card {
      background: #1e293b;
      border: 1px solid #334155;
      border-radius: 12px;
      padding: 1.25rem;
      display: flex;
      gap: 1rem;
      align-items: flex-start;
      transition: border-color 0.2s;
    }

    .stat-card:hover { border-color: #475569; }

    .stat-icon {
      width: 44px;
      height: 44px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .stat-card.revenue .stat-icon { background: rgba(34,197,94,0.1); color: #22c55e; }
    .stat-card.orders .stat-icon { background: rgba(79,70,229,0.1); color: #818cf8; }
    .stat-card.users .stat-icon { background: rgba(14,165,233,0.1); color: #38bdf8; }
    .stat-card.conversion .stat-icon { background: rgba(249,115,22,0.1); color: #f97316; }

    .stat-content { display: flex; flex-direction: column; gap: 0.2rem; }
    .stat-label { font-size: 0.8rem; color: #94a3b8; }
    .stat-value { font-size: 1.5rem; font-weight: 700; color: #f1f5f9; }
    .stat-change { font-size: 0.75rem; font-weight: 600; }
    .stat-change.positive { color: #22c55e; }
    .stat-change.negative { color: #ef4444; }

    .chart-section {
      background: #1e293b;
      border: 1px solid #334155;
      border-radius: 12px;
      padding: 1.5rem;
    }

    .chart-section h3 {
      margin: 0 0 1.25rem 0;
      font-size: 0.95rem;
      font-weight: 600;
      color: #e2e8f0;
    }

    .chart-bars {
      display: flex;
      align-items: flex-end;
      gap: 1rem;
      height: 160px;
    }

    .chart-bar-group {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
      height: 100%;
    }

    .chart-bar-wrapper {
      flex: 1;
      width: 100%;
      display: flex;
      align-items: flex-end;
      justify-content: center;
    }

    .chart-bar {
      width: 100%;
      max-width: 40px;
      background: linear-gradient(180deg, #4F46E5, #818CF8);
      border-radius: 6px 6px 0 0;
      min-height: 8px;
      transition: height 0.5s ease;
    }

    .chart-label { font-size: 0.75rem; color: #94a3b8; }

    .skeleton-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; }
    .skeleton-card {
      height: 100px;
      background: #1e293b;
      border-radius: 12px;
      animation: pulse 1.5s infinite;
    }

    @keyframes pulse {
      0%, 100% { opacity: 0.6; }
      50% { opacity: 1; }
    }

    .widget-error {
      padding: 1rem;
      background: rgba(239,68,68,0.1);
      color: #ef4444;
      border-radius: 8px;
      text-align: center;
    }
  `],
})
export class DashboardWidgetComponent extends TaskWidgetBase {
  data: DashboardData | null = null;
  maxChartValue = 25000;

  protected override loadData(): void {
    this.apiService.fetchDashboardData().subscribe({
      next: (data) => {
        this.data = data;
        this.maxChartValue = Math.max(...data.revenueChart.map((d) => d.value));
        this.setLoading(false);
      },
      error: (err) => this.setError(err.message),
    });
  }
}
