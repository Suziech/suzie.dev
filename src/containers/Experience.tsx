"use client";

import type { LocaleTypes } from "@/utils/localization/settings";
import { useTranslation } from "@/utils/localization/client";
import { useParams } from "next/navigation";
import Card from "@/components/Card";

export default function Experience() {
  const locale = useParams()?.locale as LocaleTypes;
  const { t } = useTranslation(locale, "work_experience");

  const companies = ["company_1", "company_2", "company_3"];

  return (
    <div
      id='experience'
      className='min-h-screen bg-[#fff] text-black flex flex-col'>
      <div className='flex-none text-7xl pt-[150px] pl-[60px]'>
        <span>Work</span>
        <span>Experience</span>
      </div>
      {/* <Card cardKey={companies} /> */}
      <div className='flex-1 flex justify-around items-center'>
        {companies.map((companyKey) => (
          <div
            key={companyKey}
            className='bg-[#002f7b] p-10 rounded-2xl text-white w-[25%] h-[600px] flex flex-col gap-10'>
            <p className='font-bold text-[50px]'>
              {t(`${companyKey}.company_name`)}
            </p>
            <p className='text-[#b1ff87] font-bold text-[30px]'>
              {t(`${companyKey}.position`)}
            </p>
            <p className='text-[25px]'>{t(`${companyKey}.tech_stack`)}</p>
            <p className='text-[25px]'>{t(`${companyKey}.period`)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
