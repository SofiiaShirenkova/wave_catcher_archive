import Image from "next/image";
import { getArchiveData } from "@/lib/supabase/get_data";
import Link from "next/link";

export default function ArticleCard({
  id,
  images,
  title,
  color_overlay,
  year_text,
  description,
}) {
  return (
    <Link href={`/article/${id}`}>
      <div className="pb-5">
        <div
          className={`${color_overlay ? "bg-yellow-400 hover:bg-transparent transition-colors duration-700" : ""}`}
        >
          {images?.map((image) => (
            <img
              key={image}
              className="w-full h-auto mix-blend-multiply"
              src={image}
              alt="pics description"
            />
          ))}
        </div>

        <div className="pt-2">
          <p>{title}</p>
          <p className="pt-[0.5]">{year_text}</p>
        </div>
      </div>
    </Link>
  );
}
