export default function Home() {
  return (
    <>
      <section className="relative h-screen bg-cover bg-center" style={{ backgroundImage: "url('/hero-background.jpg')" }}>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-white">
          <h1 className="text-5xl font-bold mb-4 text-center">НАЙДИ СВОЙ ТУР ПРЯМО СЕЙЧАС</h1>
          <button className="bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-primary/80 transition-colors">
            Искать туры
          </button>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">Поиск тура</h2>
          {/* Компонент поиска тура будет здесь */}
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">Горящие туры</h2>
          {/* Компонент горящих туров будет здесь */}
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">Лучшие предложения</h2>
          {/* Компонент лучших предложений будет здесь */}
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">Отзывы</h2>
          {/* Компонент отзывов будет здесь */}
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">О нас</h2>
          <p className="text-center max-w-2xl mx-auto">Мы - команда профессионалов, увлеченных путешествиями. Мы знаем все о странах, отелях и курортах и готовы поделиться своими знаниями с вами. Наша цель - сделать ваш отдых незабываемым.</p>
        </div>
      </section>
    </>
  );
}
