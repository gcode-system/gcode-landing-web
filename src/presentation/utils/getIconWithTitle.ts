export const getIconWithTitle = (title: string): string => {
  switch (title) {
    case '업종선택':
      return '🏪 업종선택';
    case '제품소개':
      return '💡 제품소개';
    case '프로그램소개':
      return '⚙️ 프로그램소개';
    case '설치사례':
      return '💬 설치사례';
    case '회사소개':
      return '🏢 회사소개';
    case '고객센터':
      return '🙌 고객센터';
    default:
      return '';
  }
};
