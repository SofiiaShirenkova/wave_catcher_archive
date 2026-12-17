import { typograf } from "@/lib/typograf";

const rawText = `
                Wave Catcher — медиа-архив независимых радиостанций.

                Визуальное исследование, которое на данный момент сосавляет основу сайта, 
                посвящено независимому радио как культурному явлению.

                Основной целью работы является сбор, отбор 
                и организация визуальных материалов с характерной спецификой, 
                которые работают как самостоятельные источники и инструменты для 
                понимания культурного поля независимого радио.
`;
const formattedText = typograf(rawText);

export default function About() {
  return (
    <div className="pt-12">
      <p className="whitespace-pre-line pb-12">{formattedText}</p>
    </div>
  );
}
