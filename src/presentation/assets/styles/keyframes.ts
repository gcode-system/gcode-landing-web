import { keyframes } from '@emotion/react';
import { mobileNavsWidth } from '@presentation/assets/styles/variables';

// Mobile_BaseLayout
export const paddingLeftExpand = keyframes`0% { padding-left: 0 } 100% { padding-left: ${mobileNavsWidth} }`;

// Mobile_Nav
export const widthExpand = keyframes`0% { width: 0% } 100% { width: 100% }`;
export const backgroundFadeIn = keyframes`0% { background: rgba(0, 0, 0, 0) } 100% { background: rgba(0, 0, 0, 0.075) }`;
