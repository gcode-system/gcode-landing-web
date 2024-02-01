import styled from '@emotion/styled';
import { headerHeight } from '@presentation/assets/styles/variables';

export const Container = styled.div`
  padding-top: ${headerHeight};
  position: relative;
  width: 100vw;
  display: flex;
  flex-direction: column;
`;

export const Content = styled.main`
  min-height: 500vh;
`;
