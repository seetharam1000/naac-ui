import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent {
  readonly criteria = [
    { number: 1, title: 'Curricular Aspects', progress: 85, state: 'On Track', tone: 'blue' },
    { number: 2, title: 'Teaching-Learning & Evaluation', progress: 92, state: 'On Track', tone: 'violet' },
    { number: 3, title: 'Research, Innovations', progress: 74, state: 'In Progress', tone: 'teal' },
    { number: 4, title: 'Infrastructure', progress: 88, state: 'On Track', tone: 'orange' },
    { number: 5, title: 'Student Support', progress: 68, state: 'Needs Attention', tone: 'green' },
    { number: 6, title: 'Governance', progress: 81, state: 'On Track', tone: 'indigo' },
    { number: 7, title: 'Institutional Values', progress: 64, state: 'In Progress', tone: 'pink' },
  ];

  readonly notifications = [
    { text: 'New evidence uploaded for Criterion 1', time: '2 min ago', tone: 'green' },
    { text: 'Department HoD approval pending', time: '10 min ago', tone: 'blue' },
    { text: 'SSR report generated successfully', time: '1 hour ago', tone: 'orange' },
    { text: 'NAAC meeting scheduled on 15 Jan 2027', time: '2 hours ago', tone: 'violet' },
  ];

  readonly activities = [
    { day: '05', month: 'Jan', title: 'NAAC Peer Team Visit Preparation', time: '9:00 AM - 5:00 PM' },
    { day: '10', month: 'Jan', title: 'Upload Additional Documents', time: 'Criterion 3' },
    { day: '15', month: 'Jan', title: 'IQAC Review Meeting', time: '11:00 AM - 1:00 PM' },
  ];
}
