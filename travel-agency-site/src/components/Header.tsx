// src/components/Header.tsx
import Link from 'next/link';

const navItems = [
  { href: '/', label: 'Главная' },
  { href: '/tour-selection', label: 'Подбор тура' },
  { href: '/hot-tours', label: 'Горящие туры' },
  { href: '/countries', label: 'Страны' },
  { href: '/services', label: 'Наши услуги' },
  { href: '/about', label: 'О компании' },
  { href: '/contacts', label: 'Контакты' },
  { href: '/reviews', label: 'Отзывы' },
];

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-glass backdrop-blur-xs shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="text-2xl font-bold text-text">
            <Link href="/">Оранжевый сезон</Link>
          </div>
          <nav>
            <ul className="flex space-x-6">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-text hover:text-primary transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
