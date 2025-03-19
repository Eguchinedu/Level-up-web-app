import { Component, Renderer2 } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'Level-up-web-app';

  constructor(private renderer: Renderer2) {}

  ngOnInit() {
    this.overrideReducedMotion();
  }

  overrideReducedMotion() {
    const style = this.renderer.createElement('style');
    style.innerHTML = `
      @media (prefers-reduced-motion: reduce) {
        * {
          animation-duration: 1s !important;
          animation-iteration-count: infinite !important;
          transition: all 0.3s ease-in-out !important;
        }
      }
    `;
    this.renderer.appendChild(document.head, style);
  }
}
