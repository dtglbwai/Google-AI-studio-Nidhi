
import React, { useEffect, useState, useMemo } from 'react';
import type { LearningModule } from '../types';
import { usePublicApis } from '../hooks/usePublicApis';
import { ExternalLinkIcon } from './icons';
import { marked } from 'marked';
import DOMPurify from 'dompurify';

interface LearningModuleViewProps {
  module: LearningModule;
  onBack: () => void;
}

const RelatedApisSection: React.FC<{ module: LearningModule }> = ({ module }) => {
    const { apis, isLoading } = usePublicApis();
    
    const relatedApis = useMemo(() => {
        if (!apis || !module.relatedApiCategories) return [];
        return apis
            .filter(api => module.relatedApiCategories?.includes(api.Category))
            .slice(0, 4); // Show a maximum of 4 related APIs
    }, [apis, module.relatedApiCategories]);

    if (isLoading || relatedApis.length === 0) {
        return null;
    }
    
    const openInBrowser = (url: string) => {
        window.open(url, '_blank', 'noopener,noreferrer');
    };

    return (
        <div className="max-w-4xl mx-auto mt-12">
            <h2 className="text-2xl font-bold text-primary mb-4">Related Public APIs</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {relatedApis.map((api, index) => (
                    <div key={`${api.API}-${index}`} className="bg-app p-4 rounded-lg border border-border-primary">
                        <div className="flex justify-between items-start">
                             <h3 className="font-semibold text-primary">{api.API}</h3>
                             <button onClick={() => openInBrowser(api.Link)} className="flex items-center gap-1 text-xs text-accent hover:underline font-semibold flex-shrink-0 ml-2">
                                Visit <ExternalLinkIcon className="w-3 h-3" />
                            </button>
                        </div>
                        <p className="text-sm text-secondary mt-1 line-clamp-2">{api.Description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export const LearningModuleView: React.FC<LearningModuleViewProps> = ({ module, onBack }) => {
  const [htmlContent, setHtmlContent] = useState('');

  useEffect(() => {
    if (module.content) {
      const rawHtml = marked.parse(module.content) as string;
      const sanitizedHtml = DOMPurify.sanitize(rawHtml, { ADD_ATTR: ['target'] });
      setHtmlContent(sanitizedHtml);
    } else {
        setHtmlContent('');
    }
  }, [module.content]);

  const ModuleComponent = module.component;

  return (
    <div className="flex-grow flex flex-col h-full bg-surface">
      <div className="flex-shrink-0 p-4 border-b border-border-primary">
          <button onClick={onBack} className="text-sm font-medium text-accent hover:underline flex items-center">
             Learning Hub
          </button>
          <div className="flex items-center gap-4 mt-2">
            <div className="w-12 h-12 bg-accent-light rounded-xl flex items-center justify-center flex-shrink-0">
                <module.icon className="w-6 h-6 text-accent" />
            </div>
            <div>
                 <h1 className="text-2xl font-bold text-primary tracking-tight">{module.title}</h1>
                 <p className="text-secondary text-base">{module.description}</p>
            </div>
          </div>
      </div>
      <div className="flex-grow overflow-y-auto">
        {ModuleComponent ? <ModuleComponent /> : (
          <div className="p-6 md:p-8">
            <div 
              className="prose prose-sm md:prose-base max-w-4xl mx-auto prose-p:text-text-primary prose-headings:text-text-primary prose-strong:text-text-primary prose-a:text-accent hover:prose-a:text-accent-hover prose-ul:text-text-primary prose-ol:text-text-primary prose-li:marker:text-text-tertiary"
              dangerouslySetInnerHTML={{ __html: htmlContent }}
            />
             {module.relatedApiCategories && <RelatedApisSection module={module} />}
          </div>
        )}
      </div>
    </div>
  );
};
