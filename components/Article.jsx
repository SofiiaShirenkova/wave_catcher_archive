import { getArchiveData } from "@/lib/supabase/get_data";

export default async function Article() {
    const archiveData = await getArchiveData()

    return (
        <>
            {archiveData?.map((row) => (
                <div key = {row.id}>
                    <p>{row.description}</p>
                </div>
            ))}
        </>
        
        
    )
} 