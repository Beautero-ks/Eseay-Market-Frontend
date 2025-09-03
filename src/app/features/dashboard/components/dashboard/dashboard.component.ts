import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { AuthService} from "../../../../core/services/auth.service";
import {CommonModule, DatePipe} from "@angular/common";
import {RouterLink} from "@angular/router";

@Component({
  selector: 'app-dashboard',
  imports: [DatePipe, CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  standalone: true,
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit, OnDestroy {
  user: any = null;
  isLoading = true;

  private destroy$ = new Subject<void>();

  // Stats data (example)
  stats = {
    orders: 12,
    wishlist: 8,
    reviews: 5,
    points: 250
  };

  // Recent orders (example)
  recentOrders = [
    {
      id: '#ORD-001',
      date: new Date('2024-01-15'),
      items: 3,
      total: 299.99,
      status: 'delivered'
    },
    {
      id: '#ORD-002',
      date: new Date('2024-01-10'),
      items: 1,
      total: 89.99,
      status: 'shipped'
    },
    {
      id: '#ORD-003',
      date: new Date('2024-01-05'),
      items: 2,
      total: 159.98,
      status: 'processing'
    }
  ];

  // constructor(private authService: AuthService) {}
  private authService = inject(AuthService);

  ngOnInit(): void {
    this.loadUserData();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadUserData(): void {
    // Simulate loading user data
    setTimeout(() => {
      this.user = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        joinedDate: new Date('2023-06-15')
      };
      this.isLoading = false;
    }, 1000);
  }

  getStatusColor(status: string): string {
    const colors = {
      'delivered': 'badge-success',
      'shipped': 'badge-warning',
      'processing': 'badge-warning',
      'cancelled': 'badge-error'
    };
    return colors[status as keyof typeof colors] || 'badge-warning';
  }
}
