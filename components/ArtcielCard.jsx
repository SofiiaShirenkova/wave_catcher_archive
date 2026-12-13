import Image from "next/image";
import { getArchiveData } from "@/lib/supabase/get_data";
import Link from 'next/link';


export default function ArticleCard({id, images, title, color_overlay, year_text, description}) {

    return (

                        <Link href={`/article/${id}`}>
                            <div 
                                className="px-2 py-6"
                            >
                                <div className={color_overlay ? 'bg-yellow-400' : ''}>
                                    {images?.map((image) => (
                                        <img
                                            key={image}
                                            className="w-full h-auto mix-blend-multiply"
                                            src={image}
                                            alt='pics description' 
                                        />
                                    ))}
                                </div>

                                <div>
                                    <p>{title}</p>
                                    <p>{year_text}</p>
                                </div>

                            </div>
                        </Link>
    )
}















