import Link from "next/link";

export default function Header() {


    return (
        <header className="flex w-full h-[70px] items-center justify-between px-[30px] py-8 bg-white border-b-[1px] border-b-[#E6E6E6]">
            <div className="flex items-center gap-12">
                <Link href={'/'} className="text-[24px] font-medium">scale.angel</Link>
                <nav className="flex gap-12 text-sm">
                    <Link href={'/projects'}>Проекты</Link>
                    <Link href={'/services'}>Услуги</Link>
                    <Link href={'/audit'}>Аудит</Link>
                    <Link href={'/blog'}>Блог</Link>
                </nav>
            </div>

            <div className="flex gap-6 items-center">
                <Link href={'/projects'}>Наши работы</Link>
                <Link href={"/contact"} className="text-[#fff] text-sm font-normal bg-[#393939] px-[18px] py-[12px] rounded-full">Напишите нам</Link>
            </div>
        </header>

    )
}