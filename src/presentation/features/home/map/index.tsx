import { address, container, content, desc, map, title } from './styles';

export function Map(): React.ReactNode {
  return (
    <div className={container}>
      <div className={content}>
        <div className={title}>
          <h1>전국 설치 서비스 진행</h1>
        </div>

        <div className={desc}>
          <p>어렵고 막막한 설치는</p>
          <p>지코드시스템에서 방문하여 설치 진행합니다.</p>
          <p>안심하고 맡길 수 있는 경험과 100% 정직원이 파견됩니다.</p>
        </div>

        <div className={address}>
          <h2>본사</h2>
          <p>서울 : 서울 강남구 광평로 295 사이룩스o/t동관 1518호</p>
          <p>부산 : 부산 부산진구 백양대로 34번길 18-5지안빌딩 1.2층</p>
        </div>
      </div>

      <div className={map}>
        <img src="/images/home/map/map.png" alt="map" />
      </div>
    </div>
  );
}
