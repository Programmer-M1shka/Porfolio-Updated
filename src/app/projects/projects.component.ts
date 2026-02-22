import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Project {
  title: string;
  description: string;
  image: string;
  liveUrl: string;
  tags: string[];
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss']
})
export class ProjectsComponent implements OnInit {

ngOnInit(): void {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const section = entry.target;
      if (entry.isIntersecting) {
        section.classList.add('visible');
      } else {
        section.classList.remove('visible'); 
      }
    });
  }, { threshold: 0.1 });

  const section = document.querySelector('#projects');
  if (section) observer.observe(section);
}
  projects: Project[] = [
    {
      title: 'Wheel App',
      description: 'Spin the Wheel — A random picker app where you add options and spin the wheel to choose one.',
      image: 'https://cdn.dribbble.com/userupload/23488470/file/original-d99c1a3b60669761c6577f969928cf91.jpg?resize=752x&vertical=center',
      liveUrl: 'https://wheel-app-chi.vercel.app/',
      tags: ['Angular', 'TypeScript', 'SCSS']
    },
    {
      title: 'Angular Hotel Booking',
      description: 'Angular Hotel — A hotel booking demo app showing rooms and prices.',
      image: 'https://play-lh.googleusercontent.com/jmEwd5SThW0j3d3jYUfyEl87kWzc5lRhJWAm1vlTvIhx_0bw-_T9qf00j2RROrvvGhA',
      liveUrl: 'https://angular-hotel.vercel.app/',
      tags: ['Angular', 'TypeScript', 'css']
    },
    {
      title: 'Restourant Website',
      description: 'Restaurant Angular — A restaurant menu app displaying dishes and their prices.',
      image: 'https://img.freepik.com/premium-vector/restaurant-logo-icon-symbol-design-menu-eatery-canteen-cafe-lettering-vector-illustration_110338-870.jpg',
      liveUrl: 'https://restouran-angular-g7so.vercel.app/',
      tags: ['Angular', 'TypeScript', 'css']
    },
    {
      title: 'English quiz app',
      description: 'English tests app — A quiz application for testing English language skills.',
      image: 'https://st4.depositphotos.com/1350793/20473/i/450/depositphotos_204733978-stock-photo-english-with-young-woman-using.jpg',
      liveUrl: 'https://english-tests-1.vercel.app/',
      tags: ['Angular', 'TypeScript', 'css']
    },
    {
      title: 'Event Management System',
      description: 'Event Management System — A web application for creating, managing, and tracking events, including scheduling, attendee registration, and event details management.',
      image: 'https://thumbs.dreamstime.com/b/business-concept-notebook-text-event-management-sheet-white-paper-notes-glasses-wooden-background-209778687.jpg',
      liveUrl: 'https://github.com/Programmer-M1shka/Event-FULL-Stack-Diploma',
      tags: ['C#', 'Angular', 'Entity Framework', 'jwt', 'sql server']
    },
    {
      title: 'Tic Tac Toe Game',
      description: 'Tic-Tac-Toe — A 3×3 classic game where you play against the computer and try to get three in a row.',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKNKaKsJoO93z-1rtHLaDh1yxVQsHn5SuKLQ&s',
      liveUrl: 'https://tic-tac-toe-gamma-six-42.vercel.app/',
      tags: ['html', 'css', 'javascript']
    }
  ];
}