import { UserRound, Shield, ScrollText } from 'lucide-react';

interface ExperienceRoleButtonsProps {
  onPick: (email: string) => void;
}

const ROLE_BUTTONS = [
  { email: 'user@acme.com', label: '普通用户', sub: '协作与已授权伙伴', Icon: UserRound },
  { email: 'admin@acme.com', label: '管理员', sub: '全量读写与审批', Icon: Shield },
  { email: 'audit@acme.com', label: '审计用户', sub: '只读追溯与导出', Icon: ScrollText },
] as const;

/**
 * 一键填充体验角色邮箱的三连卡片。
 * onPick 触发后由调用方负责 setState('xxx@acme.com') + 重置密码。
 */
export function ExperienceRoleButtons({ onPick }: ExperienceRoleButtonsProps) {
  return (
    <div>
      <p className="login-kicker mb-3 text-[var(--text-muted)]">体验角色权限</p>
      <div className="grid grid-cols-3 gap-2">
        {ROLE_BUTTONS.map(({ email, label, sub, Icon }) => (
          <button
            key={email}
            type="button"
            onClick={() => onPick(email)}
            title={`${label} · ${sub}`}
            className="login-demo-chip group flex items-start gap-2 border border-[var(--border)] bg-transparent px-3 py-2.5 text-left transition-colors hover:border-[var(--brand)] hover:bg-[var(--brand-light)]"
          >
            <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--text-muted)] group-hover:text-[var(--brand)]" />
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block truncate text-[12px] text-[var(--text)]">{label}</span>
              <span className="mt-0.5 block truncate text-[11px] text-[var(--text-muted)]">{sub}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
