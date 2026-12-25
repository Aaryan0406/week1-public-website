import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { StoryService } from '../../core/services/story.service';
import { Story } from '../../models/story.model';
import { LoaderComponent } from '../../shared/loader/loader.component';

@Component({
  selector: 'app-story-feed',
  standalone: true,
  imports: [CommonModule, DatePipe, FormsModule, RouterLink, LoaderComponent],
  template: `
    <main>
      <section class="hero">
        <p class="eyebrow">A SPACE FOR GOOD IDEAS</p>
        <h1>Stories that bring<br><em>ideas to life.</em></h1>
        <p class="intro">Thoughtful reads, fresh perspectives, and little moments worth sharing.</p>
        <div class="hero-meta"><span class="dot"></span> Explore the latest stories</div>
      </section>

      <section class="feed-section" aria-labelledby="feed-title">
        <div class="section-heading">
          <div><p class="eyebrow">THE JOURNAL</p><h2 id="feed-title">Latest stories</h2></div>
          <label class="search"><span aria-hidden="true">⌕</span>
            <input [(ngModel)]="search" (keyup.enter)="loadStories(1)" placeholder="Search stories…" aria-label="Search stories">
            <button type="button" (click)="loadStories(1)">Search</button>
          </label>
        </div>

        <app-loader *ngIf="loading"></app-loader>
        <div class="error" *ngIf="error">{{ error }} <button (click)="loadStories(page)">Try again</button></div>

        <div class="story-grid" *ngIf="!loading && !error">
          <article class="story-card" *ngFor="let story of stories; let i = index">
            <a class="image-link" [routerLink]="['/stories', story.slug || story._id]">
              <img [src]="story.coverImage || fallbackImage" [alt]="story.title" loading="lazy"
                (error)="useFallback($event)">
              <span class="image-index">0{{ i + 1 }}</span>
            </a>
            <div class="card-body">
              <p class="card-meta">{{ story.publishedAt | date:'MMM d, y' }} <span>·</span> {{ story.authorName }}</p>
              <h3><a [routerLink]="['/stories', story.slug || story._id]">{{ story.title }}</a></h3>
              <p class="summary">{{ story.summary }}</p>
              <a class="read-link" [routerLink]="['/stories', story.slug || story._id]">Read story <span>↗</span></a>
            </div>
          </article>
          <div class="empty" *ngIf="stories.length === 0">No stories found. Try a different search.</div>
        </div>

        <div class="pagination" *ngIf="!loading && totalPages > 1">
          <button [disabled]="page <= 1" (click)="loadStories(page - 1)">← Previous</button>
          <span>Page {{ page }} of {{ totalPages }}</span>
          <button [disabled]="page >= totalPages" (click)="loadStories(page + 1)">Next →</button>
        </div>
      </section>
    </main>
  `,
  styles: [`
    .hero{padding:78px 0 72px;border-bottom:1px solid #e9e5dc}
    .eyebrow{font-size:10px;letter-spacing:2px;font-weight:700;color:#7a897b;margin:0 0 18px}
    h1{font-family:Georgia,serif;font-size:clamp(48px,7vw,82px);line-height:1.02;letter-spacing:-3.5px;font-weight:400;margin:0;color:#26352b}
    h1 em{color:#8a9b86;font-weight:400}
    .intro{font-size:17px;line-height:1.7;color:#727b71;max-width:470px;margin:24px 0}
    .hero-meta{font-size:12px;color:#6f796e;display:flex;align-items:center;gap:9px}
    .dot{width:7px;height:7px;background:#9cad91;border-radius:50%}
    .feed-section{padding:55px 0 72px}
    .section-heading{display:flex;justify-content:space-between;align-items:end;gap:20px;margin-bottom:28px}
    h2{font:400 36px Georgia,serif;color:#29392e;margin:0}
    .search{display:flex;align-items:center;gap:8px;border:1px solid #e1e3db;border-radius:5px;padding:5px 7px 5px 12px;color:#7d887c}
    .search input{border:0;outline:0;background:transparent;width:150px;font:13px Arial;color:#26352b}
    .search button,.pagination button,.error button{border:0;background:#314b3b;color:white;padding:9px 13px;border-radius:3px;cursor:pointer;font-size:12px}
    .story-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:25px}
    .story-card{background:#fff;border:1px solid #eceae3;min-width:0}
    .image-link{display:block;height:220px;position:relative;overflow:hidden;background:#e7e8df}
    .image-link img{width:100%;height:100%;object-fit:cover;transition:transform .5s}
    .story-card:hover img{transform:scale(1.04)}
    .image-index{position:absolute;bottom:12px;left:14px;color:white;font:italic 15px Georgia;text-shadow:0 1px 5px #333}
    .card-body{padding:21px 21px 23px}
    .card-meta{font-size:11px;color:#8b9388;margin:0 0 13px}.card-meta span{padding:0 5px}
    h3{font:400 24px/1.2 Georgia,serif;margin:0 0 12px;color:#29392e}
    h3 a{color:inherit;text-decoration:none}h3 a:hover{color:#758b75}
    .summary{font-size:13px;line-height:1.7;color:#788076;min-height:66px;margin:0 0 20px}
    .read-link{font-size:12px;color:#314b3b;text-decoration:none;font-weight:700;border-bottom:1px solid #aab7a8;padding-bottom:4px}
    .read-link span{margin-left:6px}
    .empty{grid-column:1/-1;text-align:center;padding:45px;color:#7c857b}
    .pagination{display:flex;justify-content:center;align-items:center;gap:22px;margin-top:35px;color:#7a8379;font-size:12px}
    .pagination button:disabled{opacity:.4;cursor:not-allowed}
    .error{padding:22px;background:#fff1ed;color:#9a3c2d;margin:20px 0}
    @media(max-width:850px){.story-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.image-link{height:200px}}
    @media(max-width:600px){.hero{padding:58px 0}.section-heading{align-items:start;flex-direction:column}.story-grid{grid-template-columns:1fr}.image-link{height:230px}.search{width:100%;box-sizing:border-box}.search input{flex:1}h1{letter-spacing:-2px}}
  `]
})
export class StoryFeedComponent implements OnInit {
  stories: Story[] = [];
  loading = true;
  error = '';
  search = '';
  page = 1;
  totalPages = 1;
  readonly fallbackImage = 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1200&q=80';

  constructor(private readonly storyService: StoryService) {}
  ngOnInit(): void { this.loadStories(); }

  loadStories(page = 1): void {
    this.loading = true;
    this.error = '';
    this.storyService.getStories(page, 9, this.search.trim()).subscribe({
      next: (response) => {
        this.stories = response.data;
        this.page = response.pagination.page;
        this.totalPages = Math.max(response.pagination.totalPages, 1);
        this.loading = false;
      },
      error: () => {
        this.error = 'Could not load stories. Check that the API and database are running.';
        this.loading = false;
      }
    });
  }

  useFallback(event: Event): void {
    (event.target as HTMLImageElement).src = this.fallbackImage;
  }
}
