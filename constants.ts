import { MBTITypeData, MBTIGroup } from './types';

export const MBTI_DATA: Record<string, MBTITypeData> = {
  // Analysts (Purple)
  INTJ: { code: 'INTJ', name: '전략가', group: MBTIGroup.ANALYSTS, description: '용의주도한 전략가', color: 'bg-purple-100 text-purple-800 border-purple-200' },
  INTP: { code: 'INTP', name: '논리술사', group: MBTIGroup.ANALYSTS, description: '논리적인 사색가', color: 'bg-purple-100 text-purple-800 border-purple-200' },
  ENTJ: { code: 'ENTJ', name: '통솔자', group: MBTIGroup.ANALYSTS, description: '대담한 통솔자', color: 'bg-purple-100 text-purple-800 border-purple-200' },
  ENTP: { code: 'ENTP', name: '변론가', group: MBTIGroup.ANALYSTS, description: '뜨거운 논쟁을 즐기는 변론가', color: 'bg-purple-100 text-purple-800 border-purple-200' },

  // Diplomats (Green)
  INFJ: { code: 'INFJ', name: '옹호자', group: MBTIGroup.DIPLOMATS, description: '선의의 옹호자', color: 'bg-green-100 text-green-800 border-green-200' },
  INFP: { code: 'INFP', name: '중재자', group: MBTIGroup.DIPLOMATS, description: '열정적인 중재자', color: 'bg-green-100 text-green-800 border-green-200' },
  ENFJ: { code: 'ENFJ', name: '선도자', group: MBTIGroup.DIPLOMATS, description: '정의로운 사회운동가', color: 'bg-green-100 text-green-800 border-green-200' },
  ENFP: { code: 'ENFP', name: '활동가', group: MBTIGroup.DIPLOMATS, description: '재기발랄한 활동가', color: 'bg-green-100 text-green-800 border-green-200' },

  // Sentinels (Blue)
  ISTJ: { code: 'ISTJ', name: '현실주의자', group: MBTIGroup.SENTINELS, description: '청렴결백한 논리주의자', color: 'bg-blue-100 text-blue-800 border-blue-200' },
  ISFJ: { code: 'ISFJ', name: '수호자', group: MBTIGroup.SENTINELS, description: '용감한 수호자', color: 'bg-blue-100 text-blue-800 border-blue-200' },
  ESTJ: { code: 'ESTJ', name: '경영자', group: MBTIGroup.SENTINELS, description: '엄격한 관리자', color: 'bg-blue-100 text-blue-800 border-blue-200' },
  ESFJ: { code: 'ESFJ', name: '집정관', group: MBTIGroup.SENTINELS, description: '사교적인 외교관', color: 'bg-blue-100 text-blue-800 border-blue-200' },

  // Explorers (Yellow/Orange)
  ISTP: { code: 'ISTP', name: '장인', group: MBTIGroup.EXPLORERS, description: '만능 재주꾼', color: 'bg-amber-100 text-amber-800 border-amber-200' },
  ISFP: { code: 'ISFP', name: '모험가', group: MBTIGroup.EXPLORERS, description: '호기심 많은 예술가', color: 'bg-amber-100 text-amber-800 border-amber-200' },
  ESTP: { code: 'ESTP', name: '사업가', group: MBTIGroup.EXPLORERS, description: '모험을 즐기는 사업가', color: 'bg-amber-100 text-amber-800 border-amber-200' },
  ESFP: { code: 'ESFP', name: '연예인', group: MBTIGroup.EXPLORERS, description: '자유로운 영혼의 연예인', color: 'bg-amber-100 text-amber-800 border-amber-200' },
};

export const GROUP_TITLES: Record<MBTIGroup, string> = {
  [MBTIGroup.ANALYSTS]: '분석형 (Analysts)',
  [MBTIGroup.DIPLOMATS]: '외교형 (Diplomats)',
  [MBTIGroup.SENTINELS]: '관리형 (Sentinels)',
  [MBTIGroup.EXPLORERS]: '탐험형 (Explorers)',
};

export const GROUP_COLORS: Record<MBTIGroup, string> = {
  [MBTIGroup.ANALYSTS]: 'border-l-4 border-purple-500',
  [MBTIGroup.DIPLOMATS]: 'border-l-4 border-green-500',
  [MBTIGroup.SENTINELS]: 'border-l-4 border-blue-500',
  [MBTIGroup.EXPLORERS]: 'border-l-4 border-amber-500',
};