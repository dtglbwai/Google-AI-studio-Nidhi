import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeftIcon, EditIcon, ZapIcon,
  LayersIcon, GitCommitIcon, CloudIcon,
  DatabaseIcon, SparklesIcon, ChevronRightIcon,
  CheckCircleIcon, CodeIcon, BoxIcon, DownloadIcon, CopyIcon
} from './icons';

interface TinaFeature {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  gradient: string;
}

const tinaFeatures: TinaFeature[] = [
  {
    id: 'visual-editing',
    title: 'Visual Editing',
    description: 'Edit your site in real-time with an intuitive, on-page visual editor. No more back-and-forth between CMS and site.',
    icon: EditIcon,
    gradient: 'from-blue-500 to-cyan-400'
  },
  {
    id: 'git-backed',
    title: 'Git-Backed Architecture',
    description: 'Your content lives in your repository. Use Markdown, MDX, or JSON. Perfect version control for content and code.',
    icon: GitCommitIcon,
    gradient: 'from-purple-500 to-indigo-500'
  },
  {
    id: 'tina-cloud',
    title: 'Tina Cloud',
    description: 'Scalable auth, content database, and media management. Enterprise-grade infrastructure for your Jamstack site.',
    icon: CloudIcon,
    gradient: 'from-orange-500 to-amber-500'
  },
  {
    id: 'dynamic-blocks',
    title: 'Dynamic Blocks',
    description: 'Build complex pages using custom React components as content blocks. Total flexibility for editors and devs.',
    icon: BoxIcon,
    gradient: 'from-pink-500 to-rose-500'
  },
  {
    id: 'branching',
    title: 'Branching & Previews',
    description: 'Create branches for new features or content updates. Preview everything before it goes live.',
    icon: LayersIcon,
    gradient: 'from-emerald-500 to-teal-500'
  },
  {
    id: 'graphql-api',
    title: 'GraphQL API',
    description: 'A powerful, auto-generated GraphQL API to query your content. Type-safe and performant.',
    icon: CodeIcon,
    gradient: 'from-cyan-500 to-blue-500'
  }
];

const STORAGE_KEY = 'bharatcloud_tinacms_draft_v1';

export const TinaCMSView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [viewMode, setViewMode] = useState<'overview' | 'editor' | 'schema'>('overview');
  const [postTitle, setPostTitle] = useState(() => localStorage.getItem(`${STORAGE_KEY}_title`) || 'Launching Bharatcloud Edge v2.0');
  const [postSlug, setPostSlug] = useState(() => localStorage.getItem(`${STORAGE_KEY}_slug`) || 'launching-bharatcloud-edge');
  const [postBody, setPostBody] = useState(
    () =>
      localStorage.getItem(`${STORAGE_KEY}_body`) ||
      `# Edge Compute Across 28 Indian Cities\n\nModern applications demand sub-20ms round-trip latency.\n\n- Zero cold starts\n- Git-backed MDX publishing\n- Automated TLS & WAF protection`
  );
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(`${STORAGE_KEY}_title`, postTitle);
      localStorage.setItem(`${STORAGE_KEY}_slug`, postSlug);
      localStorage.setItem(`${STORAGE_KEY}_body`, postBody);
    } catch {}
  }, [postTitle, postSlug, postBody]);

  const notify = (msg: string) => {
    setSavedNotice(msg);
    setTimeout(() => setSavedNotice(null), 2200);
  };

  const buildMdxFile = () =>
    `---\ntitle: "${postTitle.replace(/"/g, '\\"')}"\nslug: "${postSlug}"\nupdatedAt: "${new Date().toISOString()}"\n---\n\n${postBody}\n`;

  const handleExportMdx = () => {
    const blob = new Blob([buildMdxFile()], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${postSlug || 'content'}.mdx`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Exported MDX file!');
  };

  const tinaSchemaCode = `import { defineConfig } from "tinacms";

export default defineConfig({
  branch: process.env.HEAD || "main",
  schema: {
    collections: [
      {
        name: "post",
        label: "Blog Posts",
        path: "content/posts",
        format: "mdx",
        fields: [
          { type: "string", name: "title", label: "Title", isTitle: true, required: true },
          { type: "string", name: "slug", label: "Slug", required: true },
          { type: "rich-text", name: "body", label: "Body", isBody: true }
        ]
      }
    ]
  }
});`;

  const renderMarkdownPreview = (md: string) =>
    md.split('\n').map((line, i) => {
      if (line.startsWith('# ')) return <h1 key={i} className="text-3xl font-black text-white mt-2 mb-4">{line.slice(2)}</h1>;
      if (line.startsWith('## ')) return <h2 key={i} className="text-xl font-bold text-orange-400 mt-4 mb-2">{line.slice(3)}</h2>;
      if (line.startsWith('- ')) return <li key={i} className="ml-5 list-disc text-slate-300 text-sm my-1">{line.slice(2)}</li>;
      if (!line.trim()) return <div key={i} className="h-3" />;
      return <p key={i} className="text-slate-300 text-sm leading-relaxed">{line}</p>;
    });

  return (
    <div className="min-h-screen bg-[#080808] text-white font-sans flex flex-col selection:bg-orange-500/30 overflow-hidden h-screen relative">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-orange-500/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Header */}
      <header className="px-8 py-5 flex items-center justify-between border-b border-white/5 bg-black/60 backdrop-blur-3xl sticky top-0 z-50">
        <div className="flex items-center gap-6">
          <button
            onClick={onBack}
            className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl transition-all hover:scale-105 active:scale-95 group"
          >
            <ArrowLeftIcon className="w-5 h-5 text-orange-400 group-hover:-translate-x-1 transition-transform" />
          </button>
          <div className="flex flex-col">
            <h1 className="text-2xl font-black italic tracking-tighter uppercase leading-none bg-gradient-to-r from-orange-400 via-rose-500 to-blue-600 bg-clip-text text-transparent">
              TINA.IO CMS HUB
            </h1>
            <div className="flex items-center gap-2 mt-1">
              <ZapIcon className="w-3 h-3 text-orange-500" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-orange-500/80">VISUAL CONTENT ENGINE</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-white/5 p-1 rounded-2xl border border-white/10">
          {([
            { id: 'overview', label: 'Overview' },
            { id: 'editor', label: 'Visual Editor' },
            { id: 'schema', label: 'Schema & Docs' }
          ] as const).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setViewMode(tab.id)}
              className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                viewMode === tab.id ? 'bg-orange-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          {savedNotice && <span className="text-xs font-bold text-emerald-400">{savedNotice}</span>}
          <div className="px-4 py-2 bg-orange-500/10 border border-orange-500/30 rounded-full flex items-center gap-2">
            <SparklesIcon className="w-3 h-3 text-orange-400" />
            <span className="text-[10px] font-black uppercase tracking-wider text-orange-400">V4.0.0 Stable</span>
          </div>
        </div>
      </header>

      <main className="flex-grow overflow-y-auto p-8 lg:p-12 relative z-10">
        <div className="max-w-7xl mx-auto space-y-16">
          {viewMode === 'overview' && (
            <>
              <section className="relative group">
                <div className="relative z-10 flex flex-col items-center text-center space-y-8 py-8">
                  <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/10 rounded-full">
                    <GitCommitIcon className="w-4 h-4 text-orange-500" />
                    <span className="text-xs font-black uppercase tracking-widest text-slate-400">GIT-BACKED HEADLESS CMS</span>
                  </div>

                  <h2 className="text-6xl lg:text-8xl font-black italic tracking-tighter leading-none uppercase">
                    EDIT YOUR SITE, <br />
                    <span className="text-orange-500 italic">VISUALLY.</span>
                  </h2>

                  <p className="text-slate-400 text-xl font-medium max-w-3xl leading-relaxed italic">
                    The ultimate CMS for modern React frameworks. Tina combines the power of Git with live visual editing and MDX export.
                  </p>

                  <div className="flex flex-wrap justify-center gap-6 pt-4">
                    <button
                      onClick={() => setViewMode('editor')}
                      className="px-12 py-5 bg-orange-600 text-white font-black uppercase tracking-widest text-xs rounded-2xl hover:bg-orange-500 shadow-2xl shadow-orange-600/20 transition-all"
                    >
                      OPEN VISUAL EDITOR
                    </button>
                    <button
                      onClick={() => setViewMode('schema')}
                      className="px-12 py-5 bg-white/5 border border-white/10 font-black uppercase tracking-widest text-xs rounded-2xl hover:bg-white/10 transition-all flex items-center gap-3"
                    >
                      INSPECT SCHEMA <ChevronRightIcon className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </section>

              <section className="space-y-10">
                <div className="flex flex-col items-center text-center space-y-4">
                  <h3 className="text-4xl font-black italic tracking-tighter uppercase">THE TINA STACK</h3>
                  <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-rose-500 rounded-full" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {tinaFeatures.map((feature) => (
                    <motion.div
                      key={feature.id}
                      onClick={() => setViewMode(feature.id === 'graphql-api' || feature.id === 'git-backed' ? 'schema' : 'editor')}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      className="cursor-pointer relative p-10 bg-white/5 border border-white/10 rounded-[3rem] overflow-hidden group hover:bg-white/[0.08] transition-all"
                    >
                      <div className="relative z-10 space-y-6">
                        <div className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-xl`}>
                          <feature.icon className="w-8 h-8 text-black" />
                        </div>
                        <h4 className="text-2xl font-black italic uppercase tracking-tighter group-hover:text-orange-400 transition-colors">
                          {feature.title}
                        </h4>
                        <p className="text-slate-400 text-sm font-semibold leading-relaxed italic">
                          {feature.description}
                        </p>
                        <div className="pt-2 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-orange-500 group-hover:text-white transition-colors">
                          LAUNCH {feature.title} <ChevronRightIcon className="w-3 h-3" />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </section>
            </>
          )}

          {viewMode === 'editor' && (
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white/5 border border-white/10 rounded-3xl p-8 space-y-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-black uppercase tracking-wider text-orange-400">MDX Content Fields</h3>
                  <div className="flex gap-2">
                    <button
                      onClick={() => { navigator.clipboard.writeText(buildMdxFile()); notify('MDX copied to clipboard!'); }}
                      className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold flex items-center gap-2"
                    >
                      <CopyIcon className="w-4 h-4" /> Copy MDX
                    </button>
                    <button
                      onClick={handleExportMdx}
                      className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 text-xs font-bold flex items-center gap-2"
                    >
                      <DownloadIcon className="w-4 h-4" /> Export .mdx
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-xs uppercase text-slate-400 font-bold mb-1">Post Title</label>
                  <input
                    type="text"
                    value={postTitle}
                    onChange={(e) => setPostTitle(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-sm text-white outline-none focus:border-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase text-slate-400 font-bold mb-1">URL Slug</label>
                  <input
                    type="text"
                    value={postSlug}
                    onChange={(e) => setPostSlug(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-sm text-white font-mono outline-none focus:border-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase text-slate-400 font-bold mb-1">Markdown / MDX Body</label>
                  <textarea
                    rows={11}
                    value={postBody}
                    onChange={(e) => setPostBody(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-sm text-emerald-300 font-mono outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              <div className="bg-black/60 border border-white/10 rounded-3xl p-8 flex flex-col">
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
                  <span className="text-xs font-black uppercase tracking-widest text-slate-400">Live Visual Page Preview</span>
                  <span className="text-xs font-mono text-orange-400">/posts/{postSlug}</span>
                </div>
                <div className="flex-grow">
                  <div className="text-xs font-bold uppercase tracking-widest text-orange-500 mb-2">Draft Preview</div>
                  <h2 className="text-3xl font-black text-white mb-6">{postTitle}</h2>
                  <div className="space-y-1">{renderMarkdownPreview(postBody)}</div>
                </div>
              </div>
            </section>
          )}

          {viewMode === 'schema' && (
            <section className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-black uppercase italic">tina/config.ts Schema Definition</h3>
                  <p className="text-sm text-slate-400">Type-safe Git-backed collection schema with auto-generated GraphQL queries</p>
                </div>
                <button
                  onClick={() => { navigator.clipboard.writeText(tinaSchemaCode); notify('Schema copied!'); }}
                  className="px-5 py-2.5 bg-orange-600 hover:bg-orange-500 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-2"
                >
                  <CopyIcon className="w-4 h-4" /> Copy Config
                </button>
              </div>
              <pre className="bg-black/80 border border-white/10 rounded-2xl p-6 text-xs md:text-sm text-amber-300 font-mono overflow-x-auto">
                {tinaSchemaCode}
              </pre>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                {['Real-time dynamic previews', 'Schema with TypeScript support', 'Markdown & MDX formatted content', 'Cloud-hosted database layer'].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-black/40 border border-white/5 text-sm font-bold text-white/80">
                    <CheckCircleIcon className="w-5 h-5 text-emerald-500 shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <footer className="px-10 py-4 bg-black border-t border-white/5 flex items-center justify-between mt-auto">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
          <span className="text-[10px] font-black uppercase tracking-widest text-orange-500">Tina Cloud: Online</span>
        </div>
        <div className="hidden sm:flex items-center gap-3">
          <DatabaseIcon className="w-3 h-3 text-slate-600" />
          <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest italic">Local Draft Synced</span>
        </div>
      </footer>
    </div>
  );
};
