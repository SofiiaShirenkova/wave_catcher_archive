import "./globals.css";
import Image from "next/image";
import { createClient } from "@/lib/supabase/server";
import CardsLayout from "../components/CardsLayout";

export default async function Home() {
  return (
    <div>
      <CardsLayout />
    </div>
  );
}
