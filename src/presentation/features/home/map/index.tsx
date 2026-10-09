import { container, content, desc, map, title } from './styles';

export function Map(): React.ReactNode {
  return (
    <div css={container}>
      <div css={content}>
        <div css={title}>
          <h1>전국 설치 서비스 진행</h1>
        </div>

        <div css={desc}>
          <p>전국 어디서나, 표준화된 고품격 설치 서비스</p>
          <p>까다롭고 막막한 시스템 설치, 이제 걱정하지 마세요.</p>
          <p>외주 대행이 아닌, 기술력을 검증받은 숙련된 정직원이</p>
          <p>직접 매장을 방문하여 전문 설치를 진행합니다.</p>
        </div>
      </div>

      <div css={map}>
        <img src="/images/home/map/map.png" alt="map" loading="lazy" />
      </div>
    </div>
  );
}
