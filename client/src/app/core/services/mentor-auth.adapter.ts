import { Injectable } from '@angular/core';

/**
 * Integration seam for mentor-owned authentication.
 * Do not implement login/token storage here. When mentor code is supplied,
 * inject its existing AuthService and delegate to its established methods.
 * Public Story Feed and Story Detail intentionally do not depend on auth.
 */
@Injectable({ providedIn: 'root' })
export class MentorAuthAdapter {
  // Example integration after receiving mentor service:
  // constructor(private readonly mentorAuth: ExistingAuthService) {}
  // isLoggedIn() { return this.mentorAuth.isLoggedIn(); }
  // logout() { return this.mentorAuth.logout(); }

  integrationStatus(): string {
    return 'Waiting for mentor-provided authentication service and API contract.';
  }
}
