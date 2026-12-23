{/*__DESIGN_SYSTEM__={"primary":"rose-500","secondary":"zinc-900","radius":"rounded-3xl","shadow":"shadow-2xl","spacing":"generous","font":"Inter","tone":"playful social","darkMode":"media (system preference)","stack":"react+vite+tailwindcss v4"}__*/}
import React from 'react';

// Variabel referensi icon utama agar tersentralisasi dan konsisten dengan tab icon (favicon)
export const SECRETLY_ICON_URL = `${import.meta.env.BASE_URL}logo.svg`;
export const SECRETLY_BRAND_NAME = 'Secretly';

/**
 * Komponen Icon utama Secretly (tanpa teks)
 */
export const SecretlyIcon = ({ 
  className = "w-8 h-8 md:w-10 md:h-10", 
  shadow = "shadow-md hover:shadow-lg transition-shadow" 
}) => {
  return (
    <img 
      src={SECRETLY_ICON_URL} 
      alt={`${SECRETLY_BRAND_NAME} Icon`} 
      className={`${className} ${shadow} rounded-[25%] shrink-0 object-cover`} 
    />
  );
};

/**
 * Komponen Logo lengkap Secretly (icon + teks brand)
 */
export const SecretlyLogo = ({ 
  onClick, 
  iconClassName = "w-8 h-8 md:w-10 md:h-10",
  textClassName = "text-xl md:text-2xl",
  className = "" 
}) => {
  return (
    <div 
      onClick={onClick}
      className={`flex items-center space-x-2 md:space-x-2.5 shrink-0 ${onClick ? 'cursor-pointer group' : ''} ${className}`}
    >
      <div className={onClick ? 'group-hover:scale-105 transition-transform duration-200' : ''}>
        <SecretlyIcon className={iconClassName} shadow="shadow-md" />
      </div>
      <span className={`${textClassName} font-black tracking-tight text-zinc-900 dark:text-white transition-colors`}>
        {SECRETLY_BRAND_NAME}
      </span>
    </div>
  );
};

export default SecretlyLogo;
