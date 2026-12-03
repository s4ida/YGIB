import React from 'react';
import { SITE_INFO } from '../data/siteData';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Rəsmi Loqo Komponenti.
 * SITE_INFO.logoImageUrl doldurulduqda həmin şəkil göstərilir;
 * əks halda təşkilatın rəsmi rəng palitrasına uyğun vektor emblem göstərilir.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  size = 'md',
}) => {
  const iconSize = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-12 h-12' : 'w-10 h-10';

  if (SITE_INFO.logoImageUrl) {
    return (
      <img
        src={SITE_INFO.logoImageUrl}
        alt={SITE_INFO.organizationName}
        referrerPolicy="no-referrer"
        className={`${iconSize} object-contain shrink-0`}
      />
    );
  }

  const circleFill = variant === 'light' ? '#08745A' : '#064E3B';
  const strokeRing = variant === 'light' ? '#E7B83F' : '#E7B83F';

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${iconSize} shrink-0`}
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="22.5" fill={circleFill} stroke={strokeRing} strokeWidth="1.75" />
      <path
        d="M24 36V19"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M24 27C18.5 27 14.5 22.8 14.5 17.2C19.8 17.2 24 21.2 24 27Z"
        fill="#FFFFFF"
        fillOpacity="0.95"
      />
      <path
        d="M24 24.5C29.5 24.5 33.5 20.3 33.5 14.7C28.2 14.7 24 18.7 24 24.5Z"
        fill="#E7B83F"
      />
      <path
        d="M17 34.5C19.2 33.2 21.5 32.5 24 32.5C26.5 32.5 28.8 33.2 31 34.5"
        stroke="#E7B83F"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
};
