import Link from "next/link";

export default function TopPromo() {
    return (
        <section className="flex bg-[#161616] h-[40px] text-white text-xs justify-center items-center">
                <Link href={'/contact'}>Получите аудит вашего сайта/продукта. Бесплатно.</Link>
        </section>
    )
}   