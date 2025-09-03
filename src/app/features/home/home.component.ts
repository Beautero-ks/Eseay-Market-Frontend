import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import {AuthService} from "../../core/services/auth.service";

interface FeatureCard {
  icon: string;
  title: string;
  description: string;
  gradient: string;
}

interface ElectronicCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  gradient: string;
  itemCount: number;
  popular: boolean;
}

interface FeaturedProduct {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviewCount: number;
  badge?: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {



}
