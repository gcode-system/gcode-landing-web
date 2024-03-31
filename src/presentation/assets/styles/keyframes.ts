import { keyframes } from '@emotion/react';
import { mobileNavsWidth } from '@presentation/assets/styles/variables';

// Main Intro
export const chevronUpDown = keyframes`0% { transform: translateY(0); } 50% { transform: translateY(30%); } 90%, 100% { transform: translateY(0); }`;

// Mobile_BaseLayout
export const translateXByMobileNavsWidth = keyframes`0% { transform: translateX(0) } 100% { transform: translateX(${mobileNavsWidth}); }`;

// Mobile_Nav
export const widthExpand = keyframes`0% { width: 0% } 100% { width: 100% }`;
export const backgroundFadeIn = keyframes`0% { background: rgba(0, 0, 0, 0) } 100% { background: rgba(0, 0, 0, 0.075) }`;
