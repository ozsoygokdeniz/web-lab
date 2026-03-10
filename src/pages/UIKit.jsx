import React from 'react';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';
import Alert from '../components/Alert';

export default function UIKit() {
    return (
        <div className="min-h-screen bg-white dark:bg-gray-950 p-8 pt-20 space-y-12 max-w-7xl mx-auto">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
                UI Kit
            </h1>

            {/* --- BUTTONS --- */}
            <section className="space-y-4">
                <h2 className="text-2xl font-semibold border-b border-gray-200 dark:border-gray-800 pb-2">Buttons</h2>
                {/* Varyant 1: Renkler */}
                <div className="flex flex-wrap gap-3">
                    <Button variant="primary">Primary</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="danger">Danger</Button>
                    <Button variant="ghost">Ghost</Button>
                </div>
                {/* Varyant 2: Boyutlar */}
                <div className="flex flex-wrap items-end gap-3 pt-4">
                    <Button size="sm">Small</Button>
                    <Button size="md">Medium</Button>
                    <Button size="lg">Large</Button>
                </div>
                {/* Varyant 3: Disabled */}
                <div className="flex flex-wrap items-end gap-3 pt-4">
                    <Button variant="primary" disabled>Disabled Primary</Button>
                    <Button variant="danger" disabled>Disabled Danger</Button>
                </div>
            </section>

            {/* --- INPUTS --- */}
            <section className="space-y-4 max-w-md">
                <h2 className="text-2xl font-semibold border-b border-gray-200 dark:border-gray-800 pb-2">Inputs</h2>
                <Input id="ui-name" label="Normal Input" placeholder="Bir seyler yazin..." />
                <Input id="ui-err" label="Hatalı Input" error="Bu alan zorunludur" defaultValue="Yanlış veri" />
                <Input id="ui-help" label="Help Text'li Input" type="email" helpText="E-posta adresinizi girin" placeholder="ornek@mail.com" />
                <Input id="ui-dis" label="Disabled Input" disabled value="Değiştirilemez veribilgisi" />
            </section>

            {/* --- CARDS --- */}
            <section className="space-y-4">
                <h2 className="text-2xl font-semibold border-b border-gray-200 dark:border-gray-800 pb-2">Cards</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <Card variant="elevated" title="Elevated Card">
                        <p>Gölge ile yükseltilmiş, varsayılan kart görünümü.</p>
                    </Card>
                    <Card variant="outlined" title="Outlined Card">
                        <p>Sadece kenarlıklı duru görünüm.</p>
                    </Card>
                    <Card variant="filled" title="Filled Card" footer={<Button size="sm">Detay</Button>}>
                        <p>Arka plan rengiyle ayrıştırılmış kart türü.</p>
                    </Card>
                </div>
            </section>

            {/* --- ALERTS --- */}
            <section className="space-y-4 max-w-2xl">
                <h2 className="text-2xl font-semibold border-b border-gray-200 dark:border-gray-800 pb-2">Alerts</h2>
                <Alert variant="info" title="Bilgi">
                    Yeni bir güncelleme mevcut. Sayfayı yenileyin.
                </Alert>
                <Alert variant="success" title="Başarılı!" dismissible onDismiss={() => console.log('Kapatıldı')}>
                    Formunuz başarıyla kaydedildi.
                </Alert>
                <Alert variant="warning" title="Uyarı">
                    Oturum süreniz 5 dakika sonra sona erecek. Lütfen kaydedin.
                </Alert>
                <Alert variant="error" title="Hata" dismissible>
                    Sunucu bağlantısı kurulamadı. Lütfen tekrar deneyin.
                </Alert>
            </section>
        </div>
    );
}
