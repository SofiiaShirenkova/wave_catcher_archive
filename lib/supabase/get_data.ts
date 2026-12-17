import { createClient } from "@supabase/supabase-js";
import { cacheLife } from "next/cache";

function createPublicSupabaseClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
        detectSessionInUrl: false,
      },
    },
  );
}

export async function getArchiveData() {
  "use cache";
  cacheLife("hours");

  const supabase = createPublicSupabaseClient();

  const { data: archiveData, error } = await supabase
    .from("archiveData")
    .select(
      "title, id, images, video, audio, year, year_text, description, color_overlay, link_to_bibliography, externe_link",
    )
    .order("year", { ascending: false });

  if (error) {
    console.error("ошибка загрузки заголовка:", error.message);
    return null;
  }

  console.log("ЗАПРОС К SUPABASE");
  return archiveData;
}

export async function getArticleById(id: string | number) {
  "use cache";
  cacheLife("hours");

  const supabase = createPublicSupabaseClient();

  const { data, error } = await supabase
    .from("archiveData")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    return null;
  }

  return data;
}
