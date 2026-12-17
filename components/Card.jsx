import Image from "next/image";
// import { createClient } from '@/lib/supabase/client';
import { getArchiveData } from "@/lib/supabase/get_data";
import Link from "next/link";
import ArticleCard from "@/components/ArtcielCard";
import SimpleCard from "@/components/SimpleCard";
import AudioCard from "@/components/AudioCard";

import { typograf } from "@/lib/typograf";

export default async function Card() {
  const archiveData = await getArchiveData();

  return archiveData?.map((row) => {
    if (row?.description) {
      return (
        <ArticleCard
          key={row.id}
          id={row.id}
          images={row.images}
          title={typograf(row.title)}
          color_overlay={row.color_overlay}
          year_text={row.year_text}
          description={typograf(row.description)}
        />
      );
    } else if (row?.audio) {
      return (
        <AudioCard
          key={row.id}
          id={row.id}
          images={row.images}
          title={typograf(row.title)}
          color_overlay={row.color_overlay}
          year_text={row.year_text}
          audio={row.audio}
        />
      );
    } else {
      return (
        <SimpleCard
          key={row.id}
          id={row.id}
          images={row.images}
          title={typograf(row.title)}
          color_overlay={row.color_overlay}
          year_text={row.year_text}
          externe_link={row.externe_link}
        />
      );
    }
  });
}
