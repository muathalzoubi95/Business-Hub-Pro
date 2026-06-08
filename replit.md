# شركة تأسيس الأعمال

موقع احترافي عربي (RTL) لشركة متخصصة في تأسيس الشركات وخدمات الأعمال (السعودية والخليج)، يقدم خدمات تأسيس شركات محلية ودولية (USA/UK)، فتح بوابات الدفع العالمية، التسويق، والاستشارات عبر واتساب.

## Stack

- **Framework**: React 19 + Vite 7
- **Styling**: Tailwind CSS v4 + shadcn/ui
- **Animation**: framer-motion
- **Routing**: wouter
- **Icons**: lucide-react + react-icons
- **Language**: TypeScript 5.9
- **Node**: 24

## Structure

تطبيق واحد بسيط (لا monorepo). الكود في `src/`، والإعدادات في الجذر.

```
.
├── src/                     # React source
├── public/                  # Static assets
├── .replit-artifact/        # Replit artifact config
├── artifacts/company-formation/.replit-artifact/  # mirrored for proxy routing
├── index.html               # Vite entry
├── vite.config.ts
├── tsconfig.json
├── components.json          # shadcn/ui config
└── package.json
```

## Key Commands

- `pnpm run dev` — تشغيل سيرفر التطوير
- `pnpm run build` — بناء الإنتاج
- `pnpm run typecheck` — فحص الأنواع

## Theme

- ألوان: navy + gold/amber (معرفة في `src/index.css`)
- خطوط: Cairo (sans) + Reem Kufi (للعناوين عبر `font-serif`)
- ⚠️ **ممنوع** استخدام `italic` لأن خط Reem Kufi لا يدعم الإمالة

## User preferences

- التواصل بالعربية
- موقع فاخر/سينمائي بصرياً
- متجاوب بالكامل على الموبايل
- رابط واتساب الافتراضي: `https://wa.me/966500000000`
