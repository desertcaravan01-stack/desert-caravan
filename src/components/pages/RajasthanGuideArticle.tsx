import EditorialPageLayout from "@/components/pages/EditorialPageLayout";
import EditorialArticle from "@/components/pages/EditorialArticle";
import type { GuidePage } from "@/lib/guide-pages";

export default function RajasthanGuideArticle({ page }: { page: GuidePage }) {
  return (
    <EditorialPageLayout title={page.title} eyebrow={page.eyebrow} description={page.description} heroImage={page.image} quickFacts={page.quickFacts}>
      <EditorialArticle intro={page.intro} sections={page.sections} note={page.note} />
    </EditorialPageLayout>
  );
}