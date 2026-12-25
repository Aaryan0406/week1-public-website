import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="site-header">
      <a class="brand" routerLink="/" aria-label="Open Stories home">
        <span class="brand-mark">O</span><span>open<span class="brand-light">stories</span></span>
      </a>
      <nav aria-label="Main navigation">
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}">Stories</a>
        <a class="nav-note" href="#about">About</a>
      </nav>
    </header>
  `,
  styles: [`
    .site-header{height:76px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #e9e5dc}
    .brand{display:flex;align-items:center;gap:11px;text-decoration:none;color:#20251f;font-family:Georgia,serif;font-size:22px;font-weight:700;letter-spacing:-.7px}
    .brand-mark{display:grid;place-items:center;width:35px;height:35px;background:#314b3b;color:#fff;border-radius:50%;font-size:20px}
    .brand-light{font-weight:400;color:#718073}
    nav{display:flex;gap:28px} nav a{color:#69736a;text-decoration:none;font-size:14px}
    nav a.active,nav a:hover{color:#263e30}
    @media(max-width:520px){.site-header{height:66px}.nav-note{display:none}}
  `]
})
export class HeaderComponent {}
