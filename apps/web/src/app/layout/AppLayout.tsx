import type { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { Button, Popover } from '@attendly/ui';
import { Icon } from '@attendly/icons';
import type { IconName } from '@attendly/icons';
import { mockSchool } from '../../mockData/school';

const nav = [
  ['/', 'Overview', 'home'],
  ['/attendance', 'Mark attendance', 'list'],
  ['/students', 'Students & parents', 'users'],
  ['/reports', 'Reports', 'chart'],
  ['/messages', 'WhatsApp messages', 'chat'],
  ['/settings', 'Settings', 'gear'],
] satisfies [string, string, IconName][];

export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen max-sm:block">
      <aside className="flex w-[232px] shrink-0 flex-col border-r border-stroke bg-surface px-4 py-5 max-sm:w-full max-sm:border-r-0 max-sm:px-4 max-sm:py-3">
        <div className="flex items-center gap-3 pb-[18px] max-sm:pb-0 [&_strong]:text-[19px]">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-brand text-[17px] font-extrabold text-white">
            <Icon name="check" />
          </span>
          <div>
            <strong>Attendly</strong>
          </div>
        </div>
        <div className="mb-5 flex items-center gap-2 rounded-sm bg-canvas px-3 py-2.5 max-sm:hidden [&_strong]:block [&_strong]:text-xs [&_small]:block [&_small]:text-xs [&_small]:text-muted [&_.icon]:text-xl [&_.icon]:text-muted">
          <Icon name="school" />
          <span>
            <strong>{mockSchool.name}</strong>
            <small>School workspace</small>
          </span>
        </div>
        <div className="mb-3 px-3 text-[10px] font-bold tracking-[.12em] text-muted max-sm:hidden">
          WORKSPACE
        </div>
        <nav aria-label="Main navigation" className="max-sm:hidden">
          {nav.map(([path, label, icon]) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-sm px-3 py-3 font-semibold [&_.icon]:text-xl ${isActive ? 'bg-brand-soft text-brand' : 'text-muted'}`
              }
            >
              <Icon name={icon} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto border-t border-stroke p-4 max-sm:hidden [&_p]:my-2 [&_p]:text-xs [&_p]:text-muted [&_span]:text-[11px] [&_span]:text-muted">
          <strong>Need a hand?</strong>
          <p>Everything you need to keep your school connected.</p>
          <span>Sample workspace</span>
        </div>
      </aside>
      <main className="min-w-0 flex-1">
        <header className="flex h-16 items-center justify-between border-b border-stroke bg-surface px-10 text-[13px] text-muted max-sm:hidden">
          <span>
            School workspace <span className="mx-2 text-stroke">/</span>{' '}
            Attendance
          </span>
          <Popover
            trigger={
              <Button variant="ghost">
                Admin account <Icon name="down" />
              </Button>
            }
          >
            <strong>School administrator</strong>
            <p className="text-muted">Demo account</p>
          </Popover>
        </header>
        <div className="mx-auto max-w-[1500px] px-7 pt-6 pb-12 max-sm:px-4 max-sm:pt-4 max-sm:pb-[110px] [&_h2]:text-[17px] [&_h2]:font-semibold [&_p]:leading-normal">
          <div className="mb-6 rounded-sm bg-brand-soft px-4 py-3 text-[13px] text-brand-hover max-sm:mb-4">
            Demo mode · Sample data only. WhatsApp messages are not sent.
          </div>
          {children}
        </div>
        <nav
          className="fixed inset-x-0 bottom-0 z-10 hidden justify-around border-t border-stroke bg-surface px-1 py-2 max-sm:flex"
          aria-label="Mobile navigation"
        >
          {(
            [
              ['/', 'Home', 'home'],
              ['/attendance', 'Attendance', 'list'],
              ['/reports', 'Reports', 'chart'],
              ['/messages', 'WhatsApp', 'chat'],
            ] satisfies [string, string, IconName][]
          ).map(([path, label, icon]) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 rounded-sm p-2 text-xs [&_.icon]:text-xl ${isActive ? 'bg-brand-soft text-brand' : 'text-muted'}`
              }
            >
              <Icon name={icon} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </main>
    </div>
  );
}
