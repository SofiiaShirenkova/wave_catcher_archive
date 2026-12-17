import { getArchiveData } from "@/lib/supabase/get_data";

export default async function Sources() {
  const archiveData = await getArchiveData();

  return (
    <div className="pt-12 w-[50%]">
      {archiveData?.map((row) => (
        <div key={row.id}>
          {Array.isArray(row.link_to_bibliography) &&
            row.link_to_bibliography.map((link: string, index: number) => (
              <p key={index} className="pb-1">
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:bg-yellow-400"
                >
                  {`${link} (дата обращения 14.12.2026)`}
                </a>
              </p>
            ))}
        </div>
      ))}
    </div>
  );
}
