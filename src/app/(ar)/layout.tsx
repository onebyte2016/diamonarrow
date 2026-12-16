import type { ReactNode } from 'react'
import '@fontsource-variable/alexandria'
import '../globals.css'
import { Shell } from '@/components/shell'

export default function Layout({ children }: { children: ReactNode }) {
  return <Shell lang="ar">{children}</Shell>
}
