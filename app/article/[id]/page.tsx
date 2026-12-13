import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getArticleById } from '@/lib/supabase/get_data';

// Подкомпонент: здесь выполняются await params и запрос данных
async function ArticleContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const article = await getArticleById(id);

  if (!article) {
    notFound();
  }

  return (
    <>
      <div className={article.color_overlay ? 'bg-yellow-400' : ''}>
        {article.images?.map((image: string) => (
          <img
            key={image}
            className="w-full h-auto mix-blend-multiply"
            src={image}
            alt="pics description"
          />
        ))}
      </div>
      <div className="mt-4">
        <h1 className="text-2xl font-bold">{article.title}</h1>
        {article.description && (
          <p className="mt-2 whitespace-pre-line">{article.description}</p>
        )}
        {article.year_text && (
          <p className="mt-2 text-sm text-gray-500">{article.year_text}</p>
        )}
      </div>
    </>
  );
}

// Страница: отвечает только за рендеринг статической части и обёртки Suspense
export default function ArticlePage({params, }: { params: Promise<{ id: string }>; }) {
  return (
    <div className="px-2 py-6 max-w-3xl mx-auto">
      <Link href="/" className="text-sm underline mb-6 inline-block">
        ← Назад
      </Link>

      <Suspense fallback={<p>Загрузка...</p>}>
        <ArticleContent params={params} />
      </Suspense>
    </div>
  );
}