import Link from "next/link";

export default function Hero() {
    return (
        <section className="flex flex-col-2 px-[30px] gap-4 items-center h-[600px]">
            <div className="flex flex-col gap-6">
                    <h1 className="text-[36px] font-medium leading-none">Команда, которая создает<br />чистые и сильные цифровые <br />продукты</h1>
                    <h2 className="text-base">Мы работаем как in-house партнёры.<br />
                        Глубоко погружаемся в ваш бизнес и создаём решения,<br /> опираясь на реальные потребности ваших пользователей.</h2>
                <div className="flex gap-6 items-center">
                    <Link href={"/contact"} className="text-[#fff] text-sm font-normal bg-[#393939] px-[18px] py-[12px] rounded-full">Напишите нам</Link>
                    <Link href={'/projects'}>Наши работы</Link>
                </div>
            </div>
            <div className="col 2">

            </div>





        </section>
    )
}