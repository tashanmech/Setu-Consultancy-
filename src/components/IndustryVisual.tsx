import { useState } from 'react';
import { FlaskConical, Briefcase } from 'lucide-react';
import type { IndustryItem } from '../data/siteData';

interface IndustryVisualProps {
  industry: IndustryItem;
}

export function IndustryVisual({ industry }: IndustryVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (industry.visualType === 'chemicals') {
    return (
      <div className="relative flex h-full min-h-[300px] w-full flex-col justify-between overflow-hidden rounded-xl bg-[#0F172A] p-7 text-white border border-slate-800">
        <div className="flex items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <span className="text-sm font-medium text-slate-200">
            Process &amp; Batch Architecture
          </span>
          <FlaskConical className="h-5 w-5 text-[#EA580C]" aria-hidden="true" />
        </div>

        {/* Architectural process flow schematic */}
        <svg
          viewBox="0 0 420 180"
          className="my-4 w-full h-auto"
          role="img"
          aria-label="SAP chemical batch manufacturing workflow schematic"
        >
          <defs>
            <linearGradient id="chemLine" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#475569" />
              <stop offset="50%" stopColor="#EA580C" />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>
          </defs>
          {/* Connection tracks */}
          <path
            d="M40 90 H380"
            stroke="url(#chemLine)"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          <path d="M125 90 V42 H295 V90" stroke="#334155" strokeWidth="1.5" fill="none" />
          <path d="M125 90 V138 H295 V90" stroke="#334155" strokeWidth="1.5" fill="none" />

          {/* Nodes */}
          <g transform="translate(20,66)">
            <rect width="84" height="48" rx="8" fill="#1E293B" stroke="#334155" />
            <text x="42" y="22" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontWeight="600">
              Recipe BOM
            </text>
            <text x="42" y="36" textAnchor="middle" fill="#94A3B8" fontSize="8.5">
              Active Potency
            </text>
          </g>

          <g transform="translate(168,18)">
            <rect width="84" height="48" rx="8" fill="#1E293B" stroke="#475569" />
            <text x="42" y="22" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontWeight="600">
              QA Lab Lot
            </text>
            <text x="42" y="36" textAnchor="middle" fill="#94A3B8" fontSize="8.5">
              Inspection Spec
            </text>
          </g>

          <g transform="translate(168,114)">
            <rect width="84" height="48" rx="8" fill="#1E293B" stroke="#475569" />
            <text x="42" y="22" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontWeight="600">
              EHS Control
            </text>
            <text x="42" y="36" textAnchor="middle" fill="#94A3B8" fontSize="8.5">
              MSDS &amp; Storage
            </text>
          </g>

          <g transform="translate(316,66)">
            <rect width="84" height="48" rx="8" fill="#EA580C" fillOpacity="0.16" stroke="#EA580C" />
            <text x="42" y="22" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="600">
              Batch Release
            </text>
            <text x="42" y="36" textAnchor="middle" fill="#FDBA74" fontSize="8.5">
              Auto COA Dispatch
            </text>
          </g>
        </svg>

        <div className="grid grid-cols-3 gap-4 border-t border-slate-800 pt-4 text-xs">
          <div>
            <p className="font-semibold text-white">Traceability</p>
            <p className="mt-1 text-slate-400">Raw lot to finished drum</p>
          </div>
          <div>
            <p className="font-semibold text-white">Valuation</p>
            <p className="mt-1 text-slate-400">Co-product cost split</p>
          </div>
          <div>
            <p className="font-semibold text-white">Compliance</p>
            <p className="mt-1 text-slate-400">Audit-ready batch logs</p>
          </div>
        </div>
      </div>
    );
  }

  if (industry.visualType === 'services') {
    return (
      <div className="relative flex h-full min-h-[300px] w-full flex-col justify-between overflow-hidden rounded-xl bg-[#0F172A] p-7 text-white border border-slate-800">
        <div className="flex items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <span className="text-sm font-medium text-slate-200">
            Engagement-to-Cash Flow
          </span>
          <Briefcase className="h-5 w-5 text-[#EA580C]" aria-hidden="true" />
        </div>

        <div className="my-5 space-y-4">
          {[
            { step: '01', name: 'Opportunity & WBS Setup', meta: 'Contract scoping & rate cards', pct: '100%' },
            { step: '02', name: 'Resource Allocation', meta: 'Skill-matched staffing plans', pct: '84%' },
            { step: '03', name: 'Time & Expense Capture', meta: 'Automated approval workflows', pct: '92%' },
            { step: '04', name: 'Milestone Billing & P&L', meta: 'Real-time margin visibility', pct: '76%' },
          ].map((row) => (
            <div key={row.step} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-100">
                  {row.step}. {row.name}
                </span>
                <span className="text-slate-400">{row.meta}</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#EA580C]"
                  style={{ width: row.pct }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-4 border-t border-slate-800 pt-4 text-xs">
          <div>
            <p className="font-semibold text-white">Utilization</p>
            <p className="mt-1 text-slate-400">Practice-level clarity</p>
          </div>
          <div>
            <p className="font-semibold text-white">Billing</p>
            <p className="mt-1 text-slate-400">T&amp;M and fixed milestones</p>
          </div>
          <div>
            <p className="font-semibold text-white">Margins</p>
            <p className="mt-1 text-slate-400">Live WIP reconciliation</p>
          </div>
        </div>
      </div>
    );
  }

  if (imgFailed || !industry.image) {
    return (
      <div className="flex h-full min-h-[300px] w-full flex-col items-center justify-center rounded-xl bg-slate-100 p-8 text-center border border-slate-200">
        <p className="text-lg font-semibold text-[#0F172A]">{industry.label}</p>
        <p className="mt-2 max-w-sm text-sm text-slate-600">{industry.modules}</p>
      </div>
    );
  }

  return (
    <div className="relative h-full min-h-[300px] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
      <img
        src={industry.image}
        alt={`${industry.label} SAP consulting operations`}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0F172A]/80 to-transparent"
      />
      <p className="absolute bottom-4 left-5 right-5 text-xs font-medium tracking-wide text-slate-100">
        {industry.modules}
      </p>
    </div>
  );
}
