
import React from 'react';
import { TOOL_CATEGORIES, TOOLS } from '../constants/tools';
import type { Tool } from '../constants/tools';
import { useTranslation } from '../hooks/useTranslation';

interface AuzaarDrishtiProps {
  onSelectTool: (tool: Tool) => void;
}

const ToolCard: React.FC<{ tool: Tool; onSelect: () => void }> = ({ tool, onSelect }) => {
  const { t } = useTranslation();
  return (
    <button
      onClick={onSelect}
      className="bg-surface hover:shadow-xl hover:border-border-secondary hover:-translate-y-1 border border-border-primary rounded-2xl p-6 flex flex-col items-start text-left transition-all duration-300 ease-in-out transform-gpu group"
    >
      <div className="w-12 h-12 bg-accent-light/60 group-hover:bg-accent-light rounded-xl flex items-center justify-center mb-4 transition-colors">
        <tool.icon className="w-6 h-6 text-accent" />
      </div>
      <h3 className="font-semibold text-primary">{t(tool.title)}</h3>
      <p className="text-sm text-secondary mt-1">{t(tool.description)}</p>
    </button>
  );
};
export const AuzaarDrishti: React.FC<AuzaarDrishtiProps> = ({ onSelectTool }) => {
  const { t } = useTranslation();
  const categories = Object.values(TOOL_CATEGORIES);

  const getCategoryName = (category: string) => {
    switch(category) {
      case TOOL_CATEGORIES.TEXT: return t('tools.categories.text');
      case TOOL_CATEGORIES.IMAGE: return t('tools.categories.image');
      case TOOL_CATEGORIES.CODE: return t('tools.categories.code');
      case TOOL_CATEGORIES.SEO_MARKETING: return t('tools.categories.seo');
      case TOOL_CATEGORIES.MARKETING_SALES: return t('tools.categories.marketing');
      case TOOL_CATEGORIES.BUSINESS_STRATEGY: return t('tools.categories.business');
      case TOOL_CATEGORIES.PRODUCTIVITY: return t('tools.categories.productivity');
      case TOOL_CATEGORIES.OFFICE: return t('tools.categories.office');
      default: return category;
    }
  }

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto w-full">
      <header className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-primary tracking-tight">{t('tools.title')}</h1>
        <p className="text-secondary mt-3 text-lg md:text-xl">
          {t('tools.subtitle')}
        </p>
      </header>

      <div className="space-y-12">
        {categories.map((category) => (
          <section key={category}>
            <h2 className="text-2xl font-semibold text-primary mb-6 tracking-tight">{getCategoryName(category)}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {TOOLS.filter((tool) => tool.category === category).map((tool) => (
                <ToolCard key={tool.id} tool={tool} onSelect={() => onSelectTool(tool)} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
