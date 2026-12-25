import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { StoryService } from '../../core/services/story.service';
import { Story } from '../../models/story.model';
import { LoaderComponent } from '../../shared/loader/loader.component';

@Component({
  selector: 'app-story-detail',
  standalone: true,
  imports: [CommonModule, DatePipe, RouterLink, LoaderComponent],
  template: `
    <main class="detail-page">
      <a class="back-link" routerLink="/">← Back to all stories</a>
      <app-loader *ngIf="loading"></app-loader>
      <section class="not-found" *ngIf="!loading && error">
        <p class="eyebrow">STORY UNAVAILABLE</p><h1>We couldn't find that story.</h1>
        <p>{{ error }}</p><a routerLink="/">Return to stories →</a>
      </section>
      <article *ngIf="!loading && story">
        <header class="article-header">
          <p class="eyebrow">THE JOURNAL</p>
          <h1>{{ story.title }}</h1>
          <p class="summary">{{ story.summary }}</p>
          <div class="byline"><span>By {{ story.authorName }}</span><span>·</span><time>{{ story.publishedAt | date:'MMMM d, y' }}</time></div>
        </header>
        <img class="cover" [src]="story.coverImage || fallbackImage" [alt]="story.title" (error)="useFallback($event)">
        <div class="article-content">
          <p *ngFor="let paragraph of paragraphs">{{ paragraph }}</p>
        </div>
        <div class="article-end"><span>END OF STORY</span><a routerLink="/">Discover more stories ↗</a></div>
      </article>
    </main>
  `,
  styles: [`
    .detail-page{padding:36px 0 80px}
    .back-link{display:inline-block;color:#647365;text-decoration:none;font-size:13px;margin-bottom:48px}
    .back-link:hover{color:#263e30}
    .article-header{max-width:780px;margin:0 auto 35px;text-align:center}
    .eyebrow{font-size:10px;letter-spacing:2px;font-weight:700;color:#849181;margin:0 0 22px}
    h1{font:400 clamp(42px,6vw,68px)/1.08 Georgia,serif;letter-spacing:-2px;color:#29392e;margin:0}
    .summary{font:18px/1.65 Georgia,serif;color:#7b8579;max-width:650px;margin:22px auto}
    .byline{display:flex;justify-content:center;gap:12px;color:#899187;font-size:12px}
    .cover{display:block;width:100%;height:min(52vw,490px);min-height:250px;object-fit:cover;background:#e5e7df}
    .article-content{max-width:690px;margin:48px auto 55px}
    .article-content p{font:18px/1.95 Georgia,serif;color:#59645a;margin:0 0 25px;white-space:pre-line}
    .article-end{max-width:690px;margin:auto;padding-top:24px;border-top:1px solid #e5e5dc;display:flex;justify-content:space-between;gap:20px;align-items:center}
    .article-end span{font-size:9px;letter-spacing:2px;color:#9aa194}
    .article-end a,.not-found a{color:#314b3b;font-size:13px;text-decoration:none;border-bottom:1px solid #aab7a8;padding-bottom:4px}
    .not-found{text-align:center;padding:70px 10px}.not-found h1{font-size:42px}.not-found p:not(.eyebrow){color:#788076}
    @media(max-width:600px){.detail-page{padding-top:25px}.back-link{margin-bottom:35px}.article-content{margin:35px auto}.article-content p{font-size:16px}.article-end{align-items:flex-start;flex-direction:column}}
  `]
})
export class StoryDetailComponent implements OnInit, OnDestroy {
  story: Story | null = null;
  loading = true;
  error = '';
  readonly fallbackImage = 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1200&q=80';
  private routeSub?: Subscription;

  constructor(private readonly route: ActivatedRoute, private readonly storyService: StoryService) {}

  get paragraphs(): string[] {
    return (this.story?.content || '').split(/\n\s*\n/).filter(Boolean);
  }

  ngOnInit(): void {
    this.routeSub = this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (!id) { this.error = 'A story identifier was not provided.'; this.loading = false; return; }
      this.loading = true;
      this.storyService.getStory(id).subscribe({
        next: response => { this.story = response.data; this.loading = false; this.error = ''; },
        error: () => { this.error = 'This story may have been removed or is not published.'; this.loading = false; }
      });
    });
  }

  useFallback(event: Event): void {
    (event.target as HTMLImageElement).src = this.fallbackImage;
  }

  ngOnDestroy(): void { this.routeSub?.unsubscribe(); }
}
