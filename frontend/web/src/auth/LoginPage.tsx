import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ShieldCheck, Sun, Moon, Bot, Gauge, ScrollText, Lock } from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import { useApiMutation } from '@/services/query';
import { getApiClient } from '@qzda/web-api';
import { toast } from '@qzda/web-ui';
import { useUiStore } from '@/stores/uiStore';
import { isDemoApiMode } from '@/lib/api-mode';
import type { LoginRequest, LoginResponse } from '@qzda/web-types';
import { BrandLogo } from '@/components/brand';
import { LoginBrandPanel, type LoginHeroBullet, type LoginHeroStat } from './components/LoginBrandPanel';
import { LoginCredentialsForm } from './components/LoginCredentialsForm';
import { ExperienceRoleButtons } from './components/ExperienceRoleButtons';

interface OidcLoginStart {
  enabled: boolean;
  authorizationUrl?: string;
  hint?: string;
}

// 仅开发态预填体验账号；生产构建中两者折叠为空串，不进入产物。
const DEV_PREFILL_EMAIL = import.meta.env.DEV ? 'admin@acme.com' : '';
const DEV_PREFILL_PASSWORD = import.meta.env.DEV ? 'demo123456' : '';

const HERO_BULLETS: LoginHeroBullet[] = [
  {
    Icon: ShieldCheck,
    title: '安全零信任',
    desc: '工作区硬隔离、双签会签、职责分离，写路径逐条策略判定。',
  },
  {
    Icon: Bot,
    title: '先进生产力',
    desc: '数字伙伴按岗位装配上岗，人机在受控边界内协同完成重复性工作。',
  },
  {
    Icon: Gauge,
    title: '成本新范式',
    desc: '每一次协同都可度量：模型路由按难度分档，用量归属到人与工作区。',
  },
];

const HERO_STATS: LoginHeroStat[] = [
  { value: '16', label: '一级功能模块' },
  { value: '10', label: '开箱知识包' },
  { value: '21', label: '流程模板' },
];

const TRUST_ITEMS = [
  { label: '持续验证', sub: '运行时逐次判定', Icon: ShieldCheck },
  { label: '权限隔离', sub: '工作区硬边界', Icon: Lock },
  { label: '全程审计', sub: '证据只读追溯', Icon: ScrollText },
];

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuthStore();
  const { theme, toggleTheme } = useUiStore();
  const [email, setEmail] = useState(DEV_PREFILL_EMAIL);
  const [password, setPassword] = useState(DEV_PREFILL_PASSWORD);
  const [mfa, setMfa] = useState('');
  const [oidcPending, setOidcPending] = useState(false);

  const mut = useApiMutation<LoginResponse, LoginRequest>(
    '/api/auth/login',
    {
      onSuccess: (data) => {
        login(data.user, data.token);
        toast.success(`欢迎回来，${data.user.name}`);
        const from = (location.state as any)?.from?.pathname ?? (data.user.role === 'auditor' ? '/audit-center' : '/home');
        navigate(from, { replace: true });
      },
      onError: (err: any) => {
        toast.error(err?.message ?? '登录失败');
      },
    },
  );

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return toast.warn('请输入邮箱和密码');
    mut.mutate({ email, password });
  };

  const chooseRole = (nextEmail: string) => {
    setEmail(nextEmail);
    setPassword(DEV_PREFILL_PASSWORD);
  };

  const startOidc = async () => {
    setOidcPending(true);
    try {
      const res = await getApiClient().request<OidcLoginStart>('/api/auth/oidc/login');
      if (!res.enabled || !res.authorizationUrl) {
        toast.warn(res.hint ?? '企业账号登录未启用');
        return;
      }
      window.location.assign(res.authorizationUrl);
    } catch (err: any) {
      toast.error(err?.message ?? '企业账号登录不可用');
    } finally {
      setOidcPending(false);
    }
  };

  return (
    <div className="login-page relative h-screen w-screen overflow-x-hidden overflow-y-auto">
      <div className="grid min-h-full grid-cols-1 md:grid-cols-[3fr_2fr]">
        <LoginBrandPanel
          product="企智搭 · 数字伙伴平台"
          tagline="数字伙伴平台"
          badge="DIGITAL PARTNER · 工作区门禁"
          title1="安全零信任"
          title2="驱动先进生产力"
          subtitle="把大模型、企业知识、技能与工作流装配为可上岗的数字伙伴，在受控边界内完成协作、执行与审计。"
          bullets={HERO_BULLETS}
          stats={HERO_STATS}
        />

        <main className="login-sheet relative flex min-h-full flex-col">
          <button
            onClick={toggleTheme}
            aria-label={theme === 'light' ? '切换到深色' : '切换到浅色'}
            title={theme === 'light' ? '切换到深色' : '切换到浅色'}
            className="absolute right-5 top-5 z-30 grid h-9 w-9 place-items-center rounded-full border border-[var(--border)] text-[var(--text-muted)] transition-colors hover:text-[var(--text)] hover:bg-[var(--bg-hover)] md:right-7 md:top-7"
          >
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>

          <div className="flex flex-1 items-start justify-center px-6 py-16 sm:px-8 md:items-center xl:px-12 2xl:px-14">
            <div className="w-full max-w-[26rem] xl:max-w-[28rem]">
              <div className="mb-8 flex items-center gap-2.5 md:hidden">
                <BrandLogo variant="icon" className="h-9 w-9" />
                <span className="text-base font-bold text-[var(--text)]">企智搭 · 数字伙伴平台</span>
              </div>

              <header className="mb-8">
                <p className="login-kicker text-[var(--text-muted)]">WORKSPACE GATE</p>
                <h1 className="login-sheet-title mt-3 text-[34px] leading-none text-[var(--text)]">欢迎登录</h1>
                <p className="mt-3 max-w-[34ch] text-[13px] leading-6 text-[var(--text-muted)]">
                  使用已授权的企业账号登录平台，进入您的工作区。
                </p>
              </header>

              <LoginCredentialsForm
                email={email}
                setEmail={setEmail}
                password={password}
                setPassword={setPassword}
                mfa={mfa}
                setMfa={setMfa}
                submit={submit}
                isPending={mut.isPending}
                oidcPending={oidcPending}
                onStartOidc={startOidc}
                showOidc={!isDemoApiMode()}
              />

              <div className="mt-8">
                <ExperienceRoleButtons onPick={chooseRole} />
              </div>

              <div id="security" className="mt-8 border-t border-[var(--border)] pt-5">
                <ul className="login-trust flex flex-wrap items-center gap-x-5 gap-y-2">
                  {TRUST_ITEMS.map(({ label, sub, Icon }) => (
                    <li key={label} className="flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
                      <Icon className="h-3 w-3 text-[var(--brand)]" />
                      <span className="text-[var(--text-secondary)]">{label}</span>
                      <span>{sub}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
