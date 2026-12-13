
import React from 'react';
import { ServerIcon, GlobeIcon, WrenchScrewdriverIcon, SparklesIcon } from './icons';

const ServiceCard: React.FC<{ icon: React.ElementType; title: string; price: string; features: string[] }> = ({ icon: Icon, title, price, features }) => (
    <div className="bg-surface rounded-2xl p-6 border border-border-primary shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
        <Icon className="w-10 h-10 text-accent mb-4" />
        <h3 className="text-xl font-bold text-primary">{title}</h3>
        <p className="text-secondary mt-1">Starting from</p>
        <p className="text-3xl font-bold text-primary my-2">{price}<span className="text-base font-normal text-secondary">/mo</span></p>
        <ul className="space-y-2 text-sm text-secondary mt-4">
            {features.map(f => <li key={f} className="flex items-center"><span className="text-green-500 mr-2">✔</span> {f}</li>)}
        </ul>
        <button className="w-full mt-6 bg-accent-light text-accent font-semibold py-2.5 rounded-lg hover:bg-accent hover:text-white transition-colors">
            View Plans
        </button>
    </div>
);

const ToolCard: React.FC<{ icon: React.ElementType; title: string; description: string }> = ({ icon: Icon, title, description }) => (
    <button className="bg-surface rounded-2xl p-6 text-left border border-border-primary hover:shadow-lg hover:border-accent transition-all duration-300 w-full flex items-start space-x-4">
        <div className="bg-accent-light p-3 rounded-lg">
            <Icon className="w-6 h-6 text-accent" />
        </div>
        <div>
            <h3 className="font-semibold text-primary">{title}</h3>
            <p className="text-sm text-secondary mt-1">{description}</p>
        </div>
    </button>
);

export const WebServicesView: React.FC = () => {
    return (
        <div className="p-6 md:p-10 max-w-7xl mx-auto w-full">
            <header className="mb-12 text-center">
                <ServerIcon className="w-16 h-16 text-accent mx-auto mb-4" />
                <h1 className="text-4xl md:text-5xl font-bold text-primary tracking-tight">Web Hosting & Domain Services</h1>
                <p className="text-secondary mt-3 text-lg md:text-xl max-w-3xl mx-auto">
                    Reliable, high-performance web solutions to power your projects, inspired by ResellerBano.
                </p>
            </header>

            <section className="mb-12">
                <h2 className="text-2xl font-semibold text-primary mb-6 tracking-tight text-center">Hosting Solutions</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <ServiceCard 
                        icon={GlobeIcon}
                        title="Web Hosting"
                        price="$2.99"
                        features={['10 GB SSD Storage', 'Unlimited Bandwidth', 'Free SSL Certificate', 'cPanel Control Panel']}
                    />
                    <ServiceCard 
                        icon={WrenchScrewdriverIcon}
                        title="WordPress Hosting"
                        price="$4.99"
                        features={['Optimized for WP', '25 GB NVMe Storage', 'Staging Environment', 'Daily Backups']}
                    />
                    <ServiceCard 
                        icon={ServerIcon}
                        title="VPS Hosting"
                        price="$19.99"
                        features={['2 CPU Cores', '4 GB RAM', '100 GB SSD Storage', 'Full Root Access']}
                    />
                </div>
            </section>
            
            <section className="mb-12">
                 <h2 className="text-2xl font-semibold text-primary mb-6 tracking-tight text-center">Find Your Perfect Domain</h2>
                 <div className="max-w-2xl mx-auto bg-surface p-4 rounded-lg border border-border-primary shadow-sm flex items-center space-x-2">
                    <input type="text" placeholder="yourperfectdomain.com" className="flex-grow bg-transparent focus:outline-none p-2 text-primary" />
                    <button className="bg-accent hover:bg-accent-hover text-white font-semibold py-2 px-6 rounded-md transition-colors">
                        Search
                    </button>
                 </div>
            </section>

             <section>
                 <h2 className="text-2xl font-semibold text-primary mb-6 tracking-tight text-center">AI Tools For Your Website</h2>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
                    <ToolCard 
                        icon={SparklesIcon}
                        title="AI SEO Analyzer"
                        description="Get AI-powered recommendations to improve your search engine rankings."
                    />
                     <ToolCard 
                        icon={WrenchScrewdriverIcon}
                        title="Website Health Check"
                        description="Scan your site for performance, security, and accessibility issues."
                    />
                 </div>
            </section>

        </div>
    );
};
