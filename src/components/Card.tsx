interface CardProps {
  cardKey: string;
  t: (key: string) => string;
}

export default function Card({ cardKey, t }: CardProps) {
  return (
    <div className='bg-[#002f7b] p-10 rounded-2xl text-white w-[25%] h-[600px] flex flex-col gap-10'>
      <p className='font-bold text-[50px]'>{t(`${cardKey}.company_name`)}</p>
      <p className='text-[#b1ff87] font-bold text-[30px]'>
        {t(`${cardKey}.position`)}
      </p>
      <p className='text-[25px]'>{t(`${cardKey}.tech_stack`)}</p>
      <p className='text-[25px]'>{t(`${cardKey}.period`)}</p>
    </div>
  );
}
