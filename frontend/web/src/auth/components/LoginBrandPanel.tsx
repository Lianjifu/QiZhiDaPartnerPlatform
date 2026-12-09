/**
 * LoginBrandPanel — 登录页左侧品牌舞台，占分栏的 6/12。
 *
 * 版式：标识 → 眉标 → 主标题（两行）→ 副文案 → 编号要点 → 指标行。
 * 配色全部走平台自身 token，星点与水印为装饰层。
 */
import type { ComponentType } from 'react';
import { BrandLogo } from '@/components/brand';

export interface LoginHeroStat {
  value: string;
  label: string;
}

export interface LoginHeroBullet {
  Icon: ComponentType<{ className?: string }>;
  title: string;
  desc: string;
}

interface LoginBrandPanelProps {
  product: string;
  tagline: string;
  badge: string;
  title1: string;
  title2: string;
  subtitle: string;
  bullets: LoginHeroBullet[];
  stats: LoginHeroStat[];
}

export function LoginBrandPanel(props: LoginBrandPanelProps) {
  return (
    <aside className="login-stage relative hidden min-h-full overflow-hidden md:flex md:flex-col" aria-label="产品介绍">
      <div className="login-stars" aria-hidden />
      <div className="login-stars-bright" aria-hidden />

      <div className="relative z-10 flex h-full min-h-full flex-col justify-center px-10 py-10 lg:px-12 xl:px-14 2xl:px-20">
        <div className="login-rise mx-auto w-full max-w-[36rem]">
          <div className="flex items-center gap-3.5">
            <BrandLogo variant="icon" className="h-12 w-12" />
            <div className="min-w-0">
              <div className="text-[24px] font-bold leading-none tracking-tight text-[var(--text)]">企智搭</div>
              <div className="mt-1.5 flex items-center gap-2 text-[12px] text-[var(--text-muted)]">
                <span className="font-mono font-semibold tracking-[0.28em] text-[var(--brand)]">QIZHIDA</span>
                <span className="text-[var(--border-strong)]">·</span>
                <span>{props.tagline}</span>
              </div>
            </div>
          </div>

          <p className="login-kicker mt-12 text-[var(--text-muted)]">{props.badge}</p>
          <h2 className="login-display mt-4 text-[var(--text)]">
            {props.title1}
            <span className="mt-1 block text-[var(--brand)]">{props.title2}</span>
          </h2>
          <p className="mt-5 max-w-[40ch] text-[14px] leading-7 text-[var(--login-fg-soft)]">{props.subtitle}</p>

          <ol className="mt-8 space-y-5">
            {props.bullets.map((b, index) => (
              <li key={b.title} className="grid grid-cols-[3rem_1fr] gap-3">
                <span className="login-kicker pt-1 text-[var(--brand)]">{String(index + 1).padStart(2, '0')}</span>
                <span>
                  <span className="flex items-center gap-2 text-[15px] font-medium text-[var(--text)]">
                    <b.Icon className="h-4 w-4 text-[var(--brand)]" />
                    {b.title}
                  </span>
                  <span className="mt-1 block text-[13px] leading-6 text-[var(--login-fg-muted)]">{b.desc}</span>
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-8 grid grid-cols-3 gap-6">
            {props.stats.map((s) => (
              <div key={s.label}>
                <div className="font-mono text-[22px] font-medium leading-none tracking-tight text-[var(--text)]">{s.value}</div>
                <div className="mt-2 text-[12px] text-[var(--login-fg-muted)]">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
