import React from 'react';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';

export default function Portfolio() {
    return (
        <>
            <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 bg-blue-800 text-white p-2 z-50 text-sm font-medium">
                Ana İçeriğe Atla
            </a>

            {/* Header */}
            <header className="sticky top-0 z-40 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shadow-sm">
                <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col sm:flex-row justify-between items-center gap-3">
                    <h1 className="text-xl font-bold text-blue-800 dark:text-blue-400">
                        Ahmet Yılmaz
                    </h1>
                    <nav aria-label="Ana navigasyon">
                        <ul className="flex flex-wrap gap-2 text-sm">
                            <li>
                                <a href="#hakkimda" className="px-3 py-1.5 rounded-md text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-800 transition-colors">
                                    Hakkımda
                                </a>
                            </li>
                            <li>
                                <a href="#projeler" className="px-3 py-1.5 rounded-md text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-800 transition-colors">
                                    Projeler
                                </a>
                            </li>
                            <li>
                                <a href="#iletisim" className="px-3 py-1.5 rounded-md text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-800 transition-colors">
                                    İletişim
                                </a>
                            </li>
                        </ul>
                    </nav>
                </div>
            </header>

            <main id="main-content" className="pt-8 pb-16">
                {/* Hakkımda */}
                <section id="hakkimda" className="py-16 px-4">
                    <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center md:items-start gap-8">
                        <figure className="shrink-0">
                            <img
                                src="https://ui-avatars.com/api/?name=Ahmet+Yilmaz&size=200&background=1E3A8A&color=fff"
                                alt="Ahmet Yılmaz vesikalık fotoğrafı"
                                className="w-40 h-40 rounded-full object-cover shadow-lg border-4 border-white dark:border-gray-800"
                            />
                        </figure>
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 text-center md:text-left">
                                Hakkımda
                            </h2>
                            <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed text-lg">
                                Merhaba, ben Ahmet. Web teknolojilerine tutkulu, yenilikçi ve modern arayüzler geliştiren bir Frontend Geliştiricisiyim. Kullanıcı deneyimini ön planda tutan, erişilebilir ve responsive web uygulamaları inşa ediyorum.
                            </p>
                            <ul className="flex flex-wrap gap-2" aria-label="Yetenekler">
                                {['HTML5', 'CSS3', 'JavaScript', 'React', 'TypeScript', 'Tailwind CSS'].map(skill => (
                                    <li key={skill} className="bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 px-3 py-1 rounded-full text-sm font-medium border border-blue-200 dark:border-blue-800">
                                        {skill}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </section>

                {/* Projelerim */}
                <section id="projeler" className="py-16 px-4 bg-gray-50/50 dark:bg-gray-900/50 border-y border-gray-100 dark:border-gray-800">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-10">
                            Projelerim
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            <Card
                                variant="elevated"
                                title="E-Ticaret Sitesi"
                                image="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=800&auto=format&fit=crop"
                                imageAlt="E-Ticaret anasayfa görünümü"
                            >
                                <p className="text-sm mb-4">React ve Node.js ile tam kapsamlı uygulama. Sepet ve ödeme sistemleri tasarlandı.</p>
                                <div className="flex gap-2 flex-wrap">
                                    <span className="text-xs font-mono bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">React</span>
                                    <span className="text-xs font-mono bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">Node.js</span>
                                </div>
                            </Card>

                            <Card
                                variant="elevated"
                                title="Blog Uygulaması"
                                image="https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=800&auto=format&fit=crop"
                                imageAlt="Blog yazı listesi"
                            >
                                <p className="text-sm mb-4">Markdown destekli, SEO uyumlu kişisel blog platformu.</p>
                                <div className="flex gap-2 flex-wrap">
                                    <span className="text-xs font-mono bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">TypeScript</span>
                                    <span className="text-xs font-mono bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">Next.js</span>
                                </div>
                            </Card>

                            <Card
                                variant="elevated"
                                title="Hava Durumu"
                                image="https://images.unsplash.com/photo-1592210454359-9043f067919b?q=80&w=800&auto=format&fit=crop"
                                imageAlt="Hava durumu arayüzü"
                            >
                                <p className="text-sm mb-4">OpenWeather API entegrasyonu ile 5 günlük tahmin dashboard'u.</p>
                                <div className="flex gap-2 flex-wrap">
                                    <span className="text-xs font-mono bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">API</span>
                                    <span className="text-xs font-mono bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">Tailwind</span>
                                </div>
                            </Card>
                        </div>
                    </div>
                </section>

                {/* İletişim Formu */}
                <section id="iletisim" className="py-16 px-4">
                    <div className="max-w-xl mx-auto">
                        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-8">
                            İletişim
                        </h2>
                        <form className="space-y-4 bg-white dark:bg-gray-900 p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
                            <Input id="name" label="Ad Soyad" required placeholder="Örn: Ahmet Yılmaz" />
                            <Input id="email" type="email" label="E-posta" required placeholder="ornek@mail.com" />

                            <div className="space-y-1">
                                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Konu
                                </label>
                                <select id="subject" className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors" required>
                                    <option value="">-- Seçiniz --</option>
                                    <option value="is">İş Teklifi</option>
                                    <option value="soru">Soru</option>
                                    <option value="oneri">Öneri</option>
                                </select>
                            </div>

                            <div className="space-y-1">
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Mesajınız
                                </label>
                                <textarea
                                    id="message"
                                    rows="5"
                                    required
                                    className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors dark:text-gray-100"
                                    placeholder="Mesajınızı buraya yazın..."
                                ></textarea>
                            </div>

                            <div className="pt-2">
                                <Button variant="primary" size="lg" type="submit" className="w-full sm:w-auto">
                                    Gönder
                                </Button>
                            </div>
                        </form>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="bg-gray-100 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 text-center py-8 px-4 text-gray-500 dark:text-gray-400 text-sm">
                <p>&copy; 2026 Ahmet Yılmaz. Tüm hakları saklıdır.</p>
            </footer>
        </>
    );
}
