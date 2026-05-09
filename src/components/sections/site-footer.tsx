import { siteContent } from "@/data/site-content";
import { Container } from "@/components/ui/container";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 py-8">
      <Container className="flex flex-col gap-2 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>
          {new Date().getFullYear()} {siteContent.siteName}
        </p>
        <p>{siteContent.footerNote}</p>
      </Container>
    </footer>
  );
}
