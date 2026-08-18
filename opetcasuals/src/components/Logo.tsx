import { siteConfig } from '../config/site';

export function Logo({ className }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 200 200" 
      className={className} 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer Blue Ring with White Stroke */}
      <circle cx="100" cy="100" r="96" fill="var(--color-brand-blue)" stroke="currentColor" strokeWidth="2" className="text-white dark:text-neutral-900" />
      
      {/* White Ring */}
      <circle cx="100" cy="100" r="75" fill="white" />
      
      {/* Inner Red Circle */}
      <circle cx="100" cy="100" r="45" fill="var(--color-brand-red)" />
      
      {/* Blue Banner spanning across */}
      <rect x="12" y="80" width="176" height="40" fill="var(--color-brand-blue)" />
      
      {/* Logo Text */}
      <text
        x="100"
        y="107"
        textAnchor="middle"
        fill="white"
        fontFamily="ui-serif, Georgia, serif"
        fontWeight="900"
        fontSize="17.5"
        letterSpacing="0.5"
      >
        {siteConfig.brand.logoText}
      </text>
    </svg>
  );
}
