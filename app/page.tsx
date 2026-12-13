import "./globals.css";
import Image from "next/image";
import { createClient } from '@/lib/supabase/server';
import CardsLayout from "../components/CardsLayout"

export default async function Home() {
  
  return (
    <div>

      <CardsLayout />
      <div className="bg-red-500 text-white p-6 m-4 rounded-xl font-bold text-2xl">
        Проверка Tailwind CSS
      </div>

    </div>

  )
}
        