import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.component.html',
  styleUrl: './services.component.css'
})
export class ServicesComponent {
  services = [
    {
      title: 'Enterprise Platforms',
      description: 'ERP and cloud-scale platform enablement solutions',
      icon: 'enterprise'
    },
    {
      title: 'AI & Automation',
      description: 'Intelligent AI systems and agentic solutions',
      icon: 'ai'
    },
    {
      title: 'Digital Transformation',
      description: 'Modernising enterprise architecture and operations',
      icon: 'digital'
    },
    {
      title: 'Governance & Compliance',
      description: 'Risk, compliance, and enterprise layers solutions',
      icon: 'governance'
    }
  ];
}
