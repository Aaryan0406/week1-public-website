import { Component } from '@angular/core';

@Component({
  selector: 'app-loader',
  standalone: true,
  template: `<div class="loader-wrap" role="status"><span class="spinner"></span><span>Loading stories…</span></div>`,
  styles: [`
    .loader-wrap{display:flex;align-items:center;justify-content:center;gap:12px;padding:60px 16px;color:#69736a}
    .spinner{width:20px;height:20px;border:2px solid #d9dfd8;border-top-color:#314b3b;border-radius:50%;animation:spin .8s linear infinite}
    @keyframes spin{to{transform:rotate(360deg)}}
  `]
})
export class LoaderComponent {}
