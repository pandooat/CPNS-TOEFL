import { describe, expect, it } from 'vitest';
import { buildPathForView, parseAppLocation } from './router';

describe('clean URL router', () => {
  it('parses all public, VIP, onboarding, and hidden admin paths accurately', () => {
    expect(parseAppLocation('/')).toEqual({ view: 'dashboard', blogSlug: null });
    expect(parseAppLocation('/landingpage')).toEqual({ view: 'landingpage', blogSlug: null });
    expect(parseAppLocation('/landingpage/')).toEqual({ view: 'landingpage', blogSlug: null });
    expect(parseAppLocation('/formasi')).toEqual({ view: 'formations', blogSlug: null });
    expect(parseAppLocation('/kalkulator-gaji')).toEqual({ view: 'salary', blogSlug: null });
    expect(parseAppLocation('/gaji')).toEqual({ view: 'salary', blogSlug: null });
    expect(parseAppLocation('/gaji/kalkulator/')).toEqual({ view: 'salary', blogSlug: null });
    expect(parseAppLocation('/materi')).toEqual({ view: 'materials', blogSlug: null });
    expect(parseAppLocation('/jadwal-cpns/')).toEqual({ view: 'timeline', blogSlug: null });
    expect(parseAppLocation('/dashboard')).toEqual({ view: 'progress', blogSlug: null });
    expect(parseAppLocation('/tryout')).toEqual({ view: 'tryout', blogSlug: null });
    expect(parseAppLocation('/latihan')).toEqual({ view: 'practice', blogSlug: null });
    expect(parseAppLocation('/analisis')).toEqual({ view: 'analytics', blogSlug: null });
    expect(parseAppLocation('/leaderboard')).toEqual({ view: 'leaderboard', blogSlug: null });
    expect(parseAppLocation('/lengkapi-profil')).toEqual({ view: 'onboarding', blogSlug: null });
    expect(parseAppLocation('/rumus')).toEqual({ view: 'mnemonics', blogSlug: null });
    expect(parseAppLocation('/profil')).toEqual({ view: 'profile', blogSlug: null });
    expect(parseAppLocation('/kebijakan-privasi')).toEqual({ view: 'privacy', blogSlug: null });
    expect(parseAppLocation('/syarat-ketentuan')).toEqual({ view: 'terms', blogSlug: null });
    expect(parseAppLocation('/bank-soal')).toEqual({ view: 'bank', blogSlug: null });
    expect(parseAppLocation('/import-soal')).toEqual({ view: 'import', blogSlug: null });
  });

  it('parses clean blog detail URLs and legacy ?blog= query param', () => {
    expect(parseAppLocation('/blog/playbook-lulus-cpns-2026-1x-tes')).toEqual({
      view: 'blog',
      blogSlug: 'playbook-lulus-cpns-2026-1x-tes',
    });
    expect(parseAppLocation('/', '?blog=strategi-toefl-itp-target-500-cpns-bumn')).toEqual({
      view: 'blog',
      blogSlug: 'strategi-toefl-itp-target-500-cpns-bumn',
    });
  });

  it('builds clean paths for views and blog slugs', () => {
    expect(buildPathForView('dashboard')).toBe('/');
    expect(buildPathForView('landingpage')).toBe('/landingpage');
    expect(buildPathForView('formations')).toBe('/formasi');
    expect(buildPathForView('salary')).toBe('/kalkulator-gaji');
    expect(buildPathForView('onboarding')).toBe('/lengkapi-profil');
    expect(buildPathForView('timeline')).toBe('/jadwal-cpns');
    expect(buildPathForView('blog', 'playbook-lulus-cpns-2026-1x-tes')).toBe(
      '/blog/playbook-lulus-cpns-2026-1x-tes'
    );
  });
});
