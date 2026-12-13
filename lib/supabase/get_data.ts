import { createClient } from '@supabase/supabase-js'
import { cacheLife } from 'next/cache'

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
    }
  )
}

export async function getArchiveData() {
  'use cache'
  cacheLife('hours') 

  const supabase = createPublicSupabaseClient()

  const { data: archiveData, error } = await supabase
    .from('archiveData')
    .select('title, id, images, video, audio, year, year_text, description, color_overlay')
    .order('year', { ascending: false })

  if (error) {
    console.error('ошибка загрузки заголовка:', error.message)
    return null
  }

  console.log('ЗАПРОС К SUPABASE')
  return archiveData
}

export async function getArticleById(id: string | number) {
  'use cache'
  cacheLife('hours')

  const supabase = createPublicSupabaseClient()

  const { data, error } = await supabase
    .from('archiveData')
    .select('*')
    .eq('id', id)
    .single()

  if (error) {
    return null
  }

  console.log('ЗАПРОС К SUPABASE')
  return data
}




























// import { createClient } from '@supabase/supabase-js' 

// const supabase = await createClient(
//   process.env.NEXT_PUBLIC_SUPABASE_URL!,
//   process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
// )

// export async function getArchiveData() {
//   'use cache'
            
//       const { data: archiveData, error } = await supabase
//       .from('archiveData')
//       .select('title, id, images, video, audio, year, year_text, description, color_overlay')
//       .order('year', {ascending: false});
  
//       if (error) {
//           console.error('оищбка загрузки заголовка:', error.message)
//       }
  
//       // console.log('Запрос к Supabase выполнен:', new Date().toLocaleTimeString()) 

//       return archiveData
// }


// export async function getArticleById(id: string | number) {
//   'use cache'

//   const { data, error } = await supabase
//     .from('archiveData')          
//     .select('*')
//     .eq('id', id)
//     .single();

//   if (error) {
//     return null;
//   }

//   return data;
// }