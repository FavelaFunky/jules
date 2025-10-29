// src/components/Footer.tsx
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-text text-background py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Оранжевый сезон</h3>
            <p>г. Красноярск, пр. Металлургов, д. 38, оф. 307</p>
            <p>8 (391) 987-62-77</p>
            <p>8 (913) 191-15-22</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Быстрые ссылки</h3>
            <ul>
              <li><Link href="/about" className="hover:text-primary transition-colors">О компании</Link></li>
              <li><Link href="/contacts" className="hover:text-primary transition-colors">Контакты</Link></li>
              <li><Link href="/reviews" className="hover:text-primary transition-colors">Отзывы</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Социальные сети</h3>
            <div className="flex space-x-4">
              <a href="https://vk.com/orangeseason" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">VK</a>
              <a href="https://ok.ru/profile/571358706774" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">OK</a>
              <a href="https://wa.me/+79836176277" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">WhatsApp</a>
              <a href="https://t.me/orangeseason" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Telegram</a>
            </div>
          </div>
        </div>
        <div className="text-center mt-8 pt-8 border-t border-background/20">
          <p>© {new Date().getFullYear()} &quot;Оранжевый сезон&quot; - Туристическая компания</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
