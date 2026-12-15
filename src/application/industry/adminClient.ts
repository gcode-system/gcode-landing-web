export async function industryAdminRequest<T = void>(payload: Record<string, unknown>): Promise<T> {
  const response = await fetch('/api/admin/industry', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const result = await response.json().catch(() => null);
  if (!response.ok) throw new Error(result?.message || '업종 저장 요청에 실패했습니다.');
  return result as T;
}

export async function uploadIndustryImage(file: File): Promise<string> {
  if (file.size > 3 * 1024 * 1024) throw new Error('이미지 한 장은 3MB 이하로 첨부해주세요.');
  const data = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
  const result = await industryAdminRequest<{ url: string }>({ action: 'upload', data });
  return result.url;
}
