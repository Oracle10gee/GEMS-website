import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-transformation',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './transformation.component.html',
  styleUrl: './transformation.component.css'
})
export class TransformationComponent {
  cases = [
    {
      title: 'Digitizing Finance Systems',
      subtitle: '70% faster reporting cycles',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
      alt: 'Finance dashboard analytics'
    },
    {
      title: 'Building Enterprise AI Solutions',
      subtitle: 'Scalable AI infrastructure',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80',
      alt: 'Team building AI solutions'
    },
    {
      title: 'Navigating Pan-African Expansion',
      subtitle: 'Cross-border market entry',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80',
      alt: 'Business expansion planning'
    }
  ];
}
