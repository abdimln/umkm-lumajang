import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { errorMessage } from '../../core/utils';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <main class="login-page">
      <form class="login-card" [formGroup]="form" (ngSubmit)="submit()" novalidate>
        <a class="brand" routerLink="/">UMKM Lumajang</a>
        <h1>Masuk Admin</h1>
        <p class="muted">Khusus pengelola. Masuk untuk mengelola data UMKM.</p>

        @if (error()) {
          <div class="alert" role="alert">{{ error() }}</div>
        }

        <label for="username">Username</label>
        <input id="username" type="text" formControlName="username" autocomplete="username" autofocus />
        @if (invalid('username')) { <small class="field-error">Username wajib diisi</small> }

        <label for="password">Password</label>
        <div class="pw">
          <input id="password" [type]="show() ? 'text' : 'password'" formControlName="password" autocomplete="current-password" />
          <button type="button" class="btn btn-outline" (click)="show.set(!show())"
                  [attr.aria-label]="show() ? 'Sembunyikan password' : 'Tampilkan password'">
            {{ show() ? 'Sembunyikan' : 'Tampilkan' }}
          </button>
        </div>
        @if (invalid('password')) { <small class="field-error">Password wajib diisi</small> }

        <button class="btn btn-lg" type="submit" [disabled]="loading()">
          {{ loading() ? 'Memproses…' : 'Masuk' }}
        </button>
        <a class="back" routerLink="/">← Kembali ke beranda</a>
      </form>
    </main>
  `,
})
export class Login {
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  protected readonly form = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
  });
  protected readonly loading = signal(false);
  protected readonly error = signal('');
  protected readonly show = signal(false);

  constructor() {
    if (this.auth.isLoggedIn()) this.router.navigate(['/admin']);
  }

  protected invalid(name: 'username' | 'password'): boolean {
    const c = this.form.controls[name];
    return c.invalid && c.touched;
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading.set(true);
    this.error.set('');
    const { username, password } = this.form.getRawValue();
    this.auth.login(username, password).subscribe({
      next: () => {
        const back = this.route.snapshot.queryParamMap.get('returnUrl');
        // hanya izinkan kembali ke halaman admin (cegah open redirect)
        this.router.navigateByUrl(back && back.startsWith('/admin') ? back : '/admin');
      },
      error: (e) => {
        this.loading.set(false);
        this.error.set(errorMessage(e));
      },
    });
  }
}
