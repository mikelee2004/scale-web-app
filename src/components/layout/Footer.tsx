import Link from "next/link";

export default function Footer() {
    return (
        <footer className="flex flex-col-3 px-[30px] py-[24px] gap-12">
            <div className="flex flex-col gap-12">
                <h1 className="text-[24px] font-medium">scale.angel</h1>
                <p className="text-sm">@ 2026. scale.angel Studio. <br /> Все права защищены.</p>
            </div>

            {/* О НАС */}
            <div className="flex flex-col gap-2">
                <div className="text-black/5">
                    <h1>О нас</h1>
                </div>
                <div className="flex flex-col">
                    <Link href={'/team'}>Команда</Link>
                    <Link href={'/process'}>Как мы работаем?</Link>
                    <Link href={'projects'}>Наши работы</Link>
                </div>

            </div>


            {/* КОНТАКТЫ */}
            <div className="flex flex-col gap-2">
                <div className="text-black/5">
                    <h1>Контакты</h1>
                </div>
                <div className="flex flex-col">
                    <Link href={'/'}>Telegram</Link>
                    <Link href={'/'}>WhatsApp</Link>
                    <Link href={'/'}>Email</Link>
                </div>
            </div>

        </footer>
    )
}