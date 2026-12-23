import { KNOWLEDGE_CORE } from './generated/knowledge';
import { DEFAULT_SCHOOL_PROFILE_ID } from './schema/constants';
import type { SchoolProfileDocument } from './schema/school-profile';

/**
 * 학파 프로파일을 돌려준다 (기본: default).
 * 생성 파일의 프로파일은 빌드 단계에서 스키마와 테이블 참조 검증을 통과한 값이다.
 */
export function getSchoolProfile(id: string = DEFAULT_SCHOOL_PROFILE_ID): SchoolProfileDocument {
  const profile = KNOWLEDGE_CORE.schoolProfiles.find((item) => item.id === id);
  if (profile === undefined) {
    throw new Error(`학파 프로파일을 찾을 수 없습니다: ${id}`);
  }
  return profile;
}

/** 학파 프로파일 목록: 기본 프로파일을 맨 앞에 둔다 (전문가 설정 화면의 선택지, T2.6) */
export function listSchoolProfiles(): readonly SchoolProfileDocument[] {
  const isDefault = (profile: SchoolProfileDocument) => profile.id === DEFAULT_SCHOOL_PROFILE_ID;
  return [
    ...KNOWLEDGE_CORE.schoolProfiles.filter(isDefault),
    ...KNOWLEDGE_CORE.schoolProfiles.filter((profile) => !isDefault(profile)),
  ];
}
