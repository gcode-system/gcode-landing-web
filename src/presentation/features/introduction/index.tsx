import { Title } from '@presentation/components/title';
import { FadeInContent } from '@presentation/components/fadeInContent';
import { backgroundImage, container, desc, item, items, sub } from './styles';

const companyFoundationYear = 2001;
const getCurrentYear = () => new Date().getFullYear();
const careerYears = getCurrentYear() - companyFoundationYear;

export function Introduction(): React.ReactNode {
  return (
    <div className={container}>
      <Title
        pageTitle="👋 지코드소개"
        title_1={`여러분의 성공 파트너!`}
        title_2={`지코드시스템을 소개합니다.`}
      />

      <FadeInContent>
        <div className={items}>
          <div className={item}>
            <h1>1️⃣ {careerYears}년의 전문성으로 이룬 신뢰</h1>
            <div className={sub}>
              <p>POS, 키오스크, 카드 단말기, 테블릿오더 분야의</p>
              <p>따라올 수 없는 선두주자</p>
            </div>
            <div className={desc}>
              <p>
                지코드시스템은 20년간의 경험을 토대로 POS, 키오스크, 카드
                단말기, 테블릿오더 설치 및 프로그램 개발 분야에서 전문성을
                발휘하는 기업입니다.
              </p>
              <p>
                부산 및 경남 지역에서 다양한 매장 및 프랜차이즈 사업장들에게
                설치와 유지보수 서비스를 제공하며 축적된 노하우로 신뢰를
                쌓아왔습니다.
              </p>
            </div>

            <img
              src="https://vrthumb.imagetoday.co.kr/2020/04/01/twi001t3120916.jpg"
              alt="image"
              className={backgroundImage}
            />
          </div>

          <div className={item}>
            <h1>2️⃣ 신속하고 정확한 서비스</h1>
            <div className={sub}>
              <p>직접적인 상담 및 원격제어를 통한</p>
              <p>발빠른 대처 및 평생 A/S 약속</p>
            </div>
            <div className={desc}>
              <p>
                지코드시스템은 직접적인 상담과 근접한 서비스를 통해 고객의
                요구에 신속하게 대응하며, 발빠른 솔루션 개발과 유지보수를 통해
                진정한 고객 만족을 실현하고자 최선의 노력을 다하고 있습니다.
              </p>
            </div>

            <img
              src="https://vrthumb.imagetoday.co.kr/2020/06/23/twi001t3220723.jpg"
              alt="image"
              className={backgroundImage}
            />
          </div>

          <div className={item}>
            <h1>3️⃣ 고객과 함께 성장하는 파트너</h1>
            <div className={sub}>
              <p>동반 성장을 위한 프로세스 개발 및</p>
              <p>시대를 앞서가는 지능형 프로그램 연구</p>
            </div>
            <div className={desc}>
              <p>
                지속적인 프로세스 개발과 고도화된 지능형 프로그램을 통해
                고객사와 함께 동반 성장하는 파트너가 되고자 노력합니다.
              </p>
              <p>
                또한 특화된 기능의 지속적인 발굴을 통해 고객사들이 최고의
                서비스를 받을 수 있도록 지원하고 있습니다.
              </p>
            </div>

            <img
              src="https://vrthumb.imagetoday.co.kr/2017/03/28/tip014t012566.jpg"
              alt="image"
              className={backgroundImage}
            />
          </div>

          <div className={item}>
            <h1>4️⃣ 고객 중심으로 창출하는 가치</h1>
            <div className={sub}>
              <p>고임금, 고물가, 저성장 시대에 대응하여</p>
              <p>혁신적인 비용 및 효율적인 솔루션 제공</p>
            </div>
            <div className={desc}>
              <p>
                지코드시스템은 고객의 성공을 위해 최선을 다하는 기업으로서,
                지속적인 혁신과 고객 중심의 서비스 제공을 통해 성장하고
                있습니다.
              </p>
              <p>항상 고객과 함께하는 가치 창출에 주력하고 있습니다.</p>
            </div>

            <img
              src="https://vrthumb.imagetoday.co.kr/2023/11/17/td0502t131342.jpg"
              alt="image"
              className={backgroundImage}
            />
          </div>
        </div>
      </FadeInContent>
    </div>
  );
}
