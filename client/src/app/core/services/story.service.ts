import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { StoriesResponse, StoryResponse } from '../../models/story.model';

@Injectable({ providedIn: 'root' })
export class StoryService {
  constructor(private readonly api: ApiService) {}

  getStories(page = 1, limit = 9, search = '') {
    return this.api.get<StoriesResponse>('/stories', { page, limit, search });
  }

  getStory(idOrSlug: string) {
    return this.api.get<StoryResponse>(`/stories/${encodeURIComponent(idOrSlug)}`);
  }
}
