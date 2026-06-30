import type { ReactNode } from 'react';import { Header } from './Header';import { Disclaimer } from './Disclaimer';
export function Shell({children}:{children:ReactNode}){return <><Header/><Disclaimer/><main>{children}</main><footer className="px-4 py-10 text-center text-sm text-slate-500">© 2026 Gradient Grant Bank — Fictional demo UI.</footer></>}
