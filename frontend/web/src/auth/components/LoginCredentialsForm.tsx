/**
 * LoginCredentialsForm — 凭据表单：邮箱 / 密码 / MFA + 记住登录 + 主按钮 + 企业账号入口 + 协议。
 *
 * 输入框走下划线样式（.login-field），由 global.css 的登录页样式块统一控制。
 */
import { useState, type ComponentProps } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Button, Input } from '@qzda/web-ui';

type InputProps = ComponentProps<typeof Input>;

interface LoginCredentialsFormProps {
  email: string;
  setEmail: (v: string) => void;
  password: string;
  setPassword: (v: string) => void;
  mfa: string;
  setMfa: (v: string) => void;
  submit: (e: React.FormEvent) => void;
  isPending: boolean;
  oidcPending: boolean;
  onStartOidc: () => void;
  showOidc: boolean;
}

export function LoginCredentialsForm(props: LoginCredentialsFormProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="animate-[loginSlideUp_420ms_ease-out]">
      <form noValidate onSubmit={props.submit} className="space-y-6">
        <div className="login-field">
          <label className="mb-1 block text-[12px] text-[var(--text-secondary)]">企业邮箱</label>
          <Input
            value={props.email}
            onChange={(e) => props.setEmail(e.target.value)}
            placeholder="name@company.com"
            autoComplete="username"
            inputMode="email"
          />
        </div>

        <div className="login-field">
          <label className="mb-1 block text-[12px] text-[var(--text-secondary)]">密码</label>
          <div className="relative">
            <Input
              type={showPassword ? 'text' : 'password'}
              value={props.password}
              onChange={(e) => props.setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? '隐藏密码' : '显示密码'}
              title={showPassword ? '隐藏密码' : '显示密码'}
              className="absolute right-0 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center text-[var(--text-muted)] hover:text-[var(--text)]"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div className="login-field">
          <label className="mb-1 flex items-center justify-between text-[12px] text-[var(--text-secondary)]">
            <span>多因素验证码</span>
            <span className="text-[11px] text-[var(--text-muted)]">演示环境可不填</span>
          </label>
          <Input
            value={props.mfa}
            onChange={(e) => props.setMfa(e.target.value.replace(/\D/g, '').slice(0, 6))}
            placeholder="请输入 6 位验证码"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            className="font-mono tracking-[0.28em]"
          />
        </div>

        <div className="flex items-center justify-between pt-1 text-[13px]">
          <label className="flex cursor-pointer items-center gap-2 text-[var(--text-muted)]">
            <input
              type="checkbox"
              defaultChecked
              className="h-3.5 w-3.5 rounded-sm border-[var(--login-rule)] accent-[var(--brand)]"
            />
            在本设备保持登录状态
          </label>
          <a className="text-[var(--text)] underline decoration-[var(--login-rule)] underline-offset-4 hover:text-[var(--brand)]" href="#">
            忘记密码？
          </a>
        </div>

        <Button type="submit" loading={props.isPending} size="lg" className="login-cta mt-1 w-full text-[14px] font-medium">
          登录平台
        </Button>

        {props.showOidc ? (
          <Button
            type="button"
            variant="outline"
            size="lg"
            loading={props.oidcPending}
            onClick={props.onStartOidc}
            className="w-full text-[13px]"
          >
            企业账号登录（OIDC）
          </Button>
        ) : null}
      </form>

      <p className="mt-6 text-[11px] leading-relaxed text-[var(--text-muted)]">
        登录即表示您已阅读并同意{' '}
        <a className="text-[var(--text)] underline decoration-[var(--login-rule)] underline-offset-4" href="#">
          《用户协议》
        </a>{' '}
        与{' '}
        <a className="text-[var(--text)] underline decoration-[var(--login-rule)] underline-offset-4" href="#">
          《隐私政策》
        </a>
      </p>
    </div>
  );
}
