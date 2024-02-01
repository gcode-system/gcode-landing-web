import styled from '@emotion/styled';
import {
  commonMaxWidth,
  commonPaddingHorizontal,
} from '@presentation/assets/styles/variables';

export const Container = styled.div`
  width: 100vw;
  display: flex;
  justify-content: center;
`;

export const Content = styled.div`
  padding: 0 ${commonPaddingHorizontal};
  max-width: ${commonMaxWidth};
  width: 100%;
`;
