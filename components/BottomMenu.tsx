import Link from 'next/link';


export default function BottomMenu() {
    return (
        <nav>
          <ul>
            <li>
              <Link href="/">Wave Catcher</Link>
            </li>
            <li>
              <Link href="/concept">Концепция</Link>
            </li>
          </ul>
        </nav>
    )
        
}