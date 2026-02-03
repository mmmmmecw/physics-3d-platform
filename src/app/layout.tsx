import type { Metadata } from 'next'
import '@/styles/globals.css'

export const metadata: Metadata = {
  title: 'منصة الفيزياء - الكهربية والفيزياء الحديثة',
  description: 'منصة تعليمية فيزياء متقدمة للصف الثالث الثانوي - الكهربية والفيزياء الحديثة',
  keywords: 'فيزياء، تعليم، ثانوية عامة، دروس فيزياء، كهربية، فيزياء حديثة',
  openGraph: {
    title: 'منصة الفيزياء',
    description: 'تعلم الفيزياء بطريقة حديثة وتفاعلية مع محتوى محترف',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <main>
          {children}
        </main>
      </body>
    </html>
  )
}
