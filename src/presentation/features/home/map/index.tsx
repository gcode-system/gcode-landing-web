import { container, content, desc, map, title } from './styles';

export function Map(): React.ReactNode {
  return (
    <div css={container}>
      <div css={content}>
        <div css={title}>
          <h1>전국 설치 서비스 진행</h1>
        </div>

        <div css={desc}>
          <p>어렵고 막막한 설치는</p>
          <p>비엔케이시스템의 숙련된 정직원이 전문설치 진행합니다.</p>
          <p>친절교육과 사후서비스로 시스템 사용에 신뢰를 더하겠습니다.</p>
        </div>
      </div>

      <div css={map}>
        <img src="/images/home/map/map.png" alt="map" />
      </div>
    </div>
  );
}
