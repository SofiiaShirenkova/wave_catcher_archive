import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getArticleById } from "@/lib/supabase/get_data";

import { typograf } from "@/lib/typograf";
// import { useRouter } from 'next/navigation';

async function ArticleContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const article = await getArticleById(id);

  if (!article) {
    notFound();
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className={article.color_overlay ? "bg-yellow-400" : ""}>
        {article.images?.map((image: string) => (
          <img
            key={image}
            className="w-full h-full mix-blend-multiply"
            src={image}
            alt="pics description"
          />
        ))}
      </div>
      <div className="">
        <h1>{typograf(article.title)}</h1>
        {article.description && (
          <p className="pt-4 whitespace-pre-line">
            {typograf(article.description)}
          </p>
        )}
        {article.year_text && <p className="mt-2">{article.year_text}</p>}
      </div>
    </div>
  );
}

export default function ArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div className="pb-6 pt-12">
      <Link
        href="/"
        className="text-sm underline underline-offset-4 decoration-yellow-400 mb-6 inline-block"
      >
        Назад
      </Link>

      <Suspense fallback={<p>Загрузка...</p>}>
        <ArticleContent params={params} />
      </Suspense>
    </div>
  );
}
