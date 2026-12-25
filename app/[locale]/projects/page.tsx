import Projects from "@/components/Projects"
import { locales } from "@/lib/data"
import { getTranslations, unstable_setRequestLocale } from "next-intl/server"

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string }
}) {
  const t = await getTranslations({ locale, namespace: "ProjectSection" })

  return {
    title: t("title"),
    description: t("description"),
  }
}

export default function ProjectsPage({
  params: { locale },
}: {
  params: { locale: string }
}) {
  unstable_setRequestLocale(locale)

  return (
    <main className="flex flex-col items-center justify-center px-4 overflow-x-hidden">
      <Projects />
    </main>
  )
}
