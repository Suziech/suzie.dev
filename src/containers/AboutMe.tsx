"use client";

import type { LocaleTypes } from "@/utils/localization/settings";
import { useTranslation } from "@/utils/localization/client";
import { useParams } from "next/navigation";
import Image from "next/image";
import keyboard_image from "@/assets/images/keyboard_image.jpg";

export default function AboutMe() {
  const locale = useParams()?.locale as LocaleTypes;
  const { t } = useTranslation(locale, "about_me");
  return (
    <div id='aboutMe' className='flex min-h-screen bg-[#b1ff87]'>
      <Image
        src={keyboard_image}
        alt='keyboard'
        width={1000}
        height={1000}
        className='grayscale rounded-[100px] m-10 hover:grayscale-0 transition-all duration-300'
      />
      <div className='text-[#002f7b] m-20 gap-15 flex flex-col justify-center'>
        <h1 className='font-bold text-[50px]'>About Me</h1>
        <p className='text-[40px]'>{t("desc1")}</p>
        <p className='text-[40px]'>{t("desc2")}</p>
      </div>
    </div>
  );
}
