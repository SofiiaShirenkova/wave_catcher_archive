import Image from "next/image";
// import { createClient } from '@/lib/supabase/client';
import { getArchiveData } from "@/lib/supabase/get_data";
import Link from 'next/link';
import ArticleCard from "@/components/ArtcielCard"
import SimpleCard from "@/components/SimpleCard"


export default async function Card() {
    const archiveData = await getArchiveData()

    return(
        archiveData?.map((row) => {
            if (row?.description) {
                return <ArticleCard
                    key={row.id}
                    id={row.id}
                    images = {row.images}
                    title = {row.title}
                    color_overlay = {row.color_overlay}
                    year_text = {row.year_text}
                    description= {row.description}
                    />
            } else {
                return <SimpleCard 
                    key={row.id}
                    id={row.id}
                    images = {row.images}
                    title = {row.title}
                    color_overlay = {row.color_overlay}
                    year_text = {row.year_text}
                    />
            }
        })
    )    
}

// export default async function Card() {
//     return (

//             <>
//                 cardRender()

//                 {/* {archiveData?.map((row) => (





//                     // <div 
//                     //     className="px-2 py-6"
//                     //     key={row.id}
//                     // >
//                     //     <div className={row.color_overlay ? 'bg-yellow-400' : ''}>
//                     //         {row.images?.map((image) => (
//                     //             <img
//                     //                 key={row.id}
//                     //                 className="w-full h-auto mix-blend-multiply"
//                     //                 src={image}
//                     //                 alt='pics description' 
//                     //             />
//                     //         ))}
//                     //     </div>

//                     //     <div>
//                     //         <p key={row.id}>{row.title}</p>
//                     //         <p>{row.year_text}</p>
//                     //     </div>
//                     // </div>
//                 ))} */}
//             </>
//     )
// }

































    // return (
    //         <>
    //             {archiveData?.map((row) => (
    //                 <div 
    //                     className="px-2 py-6"
    //                     key={row.id}
    //                 >
    //                     <div className={row.color_overlay ? 'bg-yellow-400' : ''}>
    //                         {row.images?.map((image) => (
    //                             <img
    //                                 key={row.id}
    //                                 className="w-full h-auto mix-blend-multiply"
    //                                 src={image}
    //                                 alt='pics description' 
    //                             />
    //                         ))}
    //                     </div>

    //                     <div>
    //                         <p key={row.id}>{row.title}</p>
    //                         <p>{row.year_text}</p>
    //                     </div>
    //                 </div>
    //             ))}
    //         </>
    // )