import { Routes } from '@angular/router';
import { StoryFeedComponent } from './pages/story-feed/story-feed.component';
import { StoryDetailComponent } from './pages/story-detail/story-detail.component';

export const routes: Routes = [
  { path: '', component: StoryFeedComponent, title: 'Stories | Open Stories' },
  { path: 'stories/:id', component: StoryDetailComponent, title: 'Story | Open Stories' },
  { path: '**', redirectTo: '' }
];
