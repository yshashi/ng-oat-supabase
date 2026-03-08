import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { Router } from '@angular/router';
import {
  NgOatCard,
  NgOatCardHeader,
  NgOatCardFooter,
  NgOatInput,
  NgOatButton,
  NgOatSeparator,
} from '@letsprogram/ng-oat';
import { SbIcon } from '../../shared/icons/sb-icons';

@Component({
  selector: 'app-sign-in',
  imports: [
    NgOatCard,
    NgOatCardHeader,
    NgOatCardFooter,
    NgOatInput,
    NgOatButton,
    NgOatSeparator,
    SbIcon,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex items-center justify-center h-full">
      <div class="w-full max-w-md px-6">
        <div class="flex justify-center mb-6">
          <svg width="40" height="40" viewBox="0 0 109 113" fill="none">
            <path
              d="M63.7076 110.284C60.8481 113.885 55.0502 111.912 54.9813 107.314L53.9738 40.0627L99.1935 40.0627C107.384 40.0627 111.952 49.5228 106.859 55.9374L63.7076 110.284Z"
              fill="url(#si0)"
            />
            <path
              d="M45.317 2.07103C48.1765 -1.53037 53.9745 0.442937 54.0434 5.041L54.4849 72.2922H9.83113C1.64038 72.2922 -2.92775 62.8321 2.1655 56.4175L45.317 2.07103Z"
              fill="#3ECF8E"
            />
            <defs>
              <linearGradient
                id="si0"
                x1="53.9738"
                y1="54.974"
                x2="94.1635"
                y2="71.8295"
                gradientUnits="userSpaceOnUse"
              >
                <stop stop-color="#249361" />
                <stop offset="1" stop-color="#3ECF8E" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <ng-oat-card>
          <ng-oat-card-header>
            <div class="text-center mb-4">
              <h2 class="text-semibold mb-1">Welcome back</h2>
              <p class="text-lighter">Sign in to your account</p>
            </div>
          </ng-oat-card-header>

          <div class="vstack mb-4">
            <ng-oat-button btnStyle="outline" (clicked)="signIn()">
              <span class="flex items-center gap-2 justify-center w-full">
                <sb-icon name="github" [size]="18" />
                Continue with GitHub
              </span>
            </ng-oat-button>
          </div>

          <ng-oat-separator label="or" />

          <div class="vstack mt-4 mb-2">
            <ng-oat-input
              label="Email address"
              type="email"
              placeholder="you@example.com"
              [(value)]="email"
            />
            <ng-oat-input
              label="Password"
              [type]="showPassword() ? 'text' : 'password'"
              placeholder="••••••••"
              [(value)]="password"
            />
          </div>

          <ng-oat-card-footer>
            <div class="vstack w-100">
              <ng-oat-button (clicked)="signIn()">Sign In</ng-oat-button>
              <p class="text-center text-light text-xs">
                Don't have an account?
                <a href="javascript:void(0)" class="text-primary no-underline">Sign Up Now</a>
              </p>
            </div>
          </ng-oat-card-footer>
        </ng-oat-card>

        <p class="text-center text-lighter mt-6 text-xs leading-relaxed">
          By continuing, you agree to Supabase's Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  `,
})
export class SignInPage {
  readonly email = signal('');
  readonly password = signal('');
  readonly showPassword = signal(false);

  constructor(private router: Router) {}

  signIn() {
    this.router.navigate(['/projects']);
  }
}
