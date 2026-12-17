import Image from "next/image";
import { getArchiveData } from "@/lib/supabase/get_data";
import Link from "next/link";

export default function SimpleCard({
  id,
  images,
  title,
  color_overlay,
  year_text,
  externe_link,
}) {
  return (
    <div className="pb-5">
      <div className={`${color_overlay ? "bg-yellow-400" : ""}`}>
        {images?.map((image) =>
          externe_link ? (
            <a
              key={image}
              href={externe_link}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <img
                className="w-full h-auto mix-blend-multiply"
                src={image}
                alt="pics description"
              />
            </a>
          ) : (
            <img
              key={image}
              className="w-full h-auto mix-blend-multiply"
              src={image}
              alt="pics description"
            />
          ),
        )}
      </div>

      <div className="pt-2">
        <p>{title}</p>
        <p className="pt-[0.5]">{year_text}</p>
      </div>
    </div>
  );
}
