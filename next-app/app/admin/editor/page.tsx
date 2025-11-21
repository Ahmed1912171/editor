import { getStoreContext } from "@/lib/db";
import { ThemeEditor } from "@/components/editor/theme-editor";
import { notFound } from "next/navigation";

export default async function EditorPage() {
  const storeContext = await getStoreContext();

  if (!storeContext) {
    notFound();
  }

  return (
    <div className="min-h-screen">
      <ThemeEditor initialTheme={storeContext.theme} storeId={storeContext.storeId} />
    </div>
  );
}

