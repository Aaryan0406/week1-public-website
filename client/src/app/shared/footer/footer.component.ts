import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="site-footer" id="about">
      <span>© {{ year }} Open Stories</span>
      <span>Ideas worth sharing.</span>
    </footer>
  `,
  styles: [`
    .site-footer{display:flex;justify-content:space-between;gap:16px;padding:28px 0;color:#8a9188;border-top:1px solid #e9e5dc;font-size:13px}
    @media(max-width:520px){.site-footer{flex-direction:column}}
  `]
})
export class FooterComponent { year = new Date().getFullYear(); }
