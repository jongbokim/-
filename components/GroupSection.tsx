import React from 'react';
import { MBTIGroup, MBTIResponse } from '../types';
import { GROUP_TITLES, GROUP_COLORS, MBTI_DATA } from '../constants';
import { ResponseCard } from './ResponseCard';

interface GroupSectionProps {
  group: MBTIGroup;
  responses: MBTIResponse[];
}

export const GroupSection: React.FC<GroupSectionProps> = ({ group, responses }) => {
  const groupResponses = responses.filter(r => {
    const info = MBTI_DATA[r.mbtiCode.toUpperCase()];
    return info && info.group === group;
  });

  if (groupResponses.length === 0) return null;

  return (
    <div className={`mb-10 pl-4 md:pl-6 ${GROUP_COLORS[group]}`}>
      <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
        {GROUP_TITLES[group]}
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {groupResponses.map((response) => (
          <ResponseCard key={response.mbtiCode} data={response} />
        ))}
      </div>
    </div>
  );
};