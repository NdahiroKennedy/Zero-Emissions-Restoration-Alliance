import React from 'react';
import { ViewState } from '../App';

interface Props {
    onNavigate: (view: ViewState) => void;
}

const ContextCard: React.FC<{ icon: React.ReactNode, title: string, items: string[] }> = ({ icon, title, items }) => (
    <div className="bg-white/5 border border-soft-beige/10 p-8 rounded-xl h-full hover:bg-white/10 transition-colors duration-300 flex flex-col">
        <div className="mb-6">{icon}</div>
        <h3 className="text-xl font-bold mb-4 text-soft-beige leading-snug">{title}</h3>
        <div className="space-y-4 flex-grow">
            {items.map((item, idx) => (
                <p key={idx} className="text-soft-beige/80 text-sm md:text-base leading-relaxed">
                    {item}
                </p>
            ))}
        </div>
    </div>
);

const SolutionItem: React.FC<{ 
    title: string; 
    description: string[]; 
    buttonText: string; 
    onAction?: () => void; 
    extraContent?: React.ReactNode 
}> = ({ title, description, buttonText, onAction, extraContent }) => (
    <div className="flex flex-col md:flex-row gap-8 items-start py-12 border-b border-deep-green/10 dark:border-soft-beige/10 last:border-0">
        <div className="flex-1">
            <h3 className="text-2xl font-bold text-deep-green dark:text-soft-beige mb-4">{title}</h3>
            {description.map((desc, i) => (
                <p key={i} className="text-deep-green/80 dark:text-soft-beige/80 mb-3 leading-relaxed">{desc}</p>
            ))}
            {extraContent}
        </div>
        <div className="flex-shrink-0 pt-2">
            <button 
                onClick={onAction}
                className="inline-block bg-deep-green hover:bg-muted-green dark:bg-muted-green dark:hover:bg-darker-muted-green text-soft-beige font-semibold py-3 px-8 rounded-lg transition-colors duration-300 whitespace-nowrap"
            >
                {buttonText}
            </button>
        </div>
    </div>
);

const PurposeProblemSolution: React.FC<Props> = ({ onNavigate }) => {
    return (
        <div className="flex flex-col">
            {/* CONTEXT / OPPORTUNITY SECTION */}
            <section id="the-problem" className="bg-deep-green py-20 px-6 md:px-12">
                <div className="container mx-auto">
                    {/* Header removed for natural flow */}
                    
                    <div className="grid md:grid-cols-3 gap-8">
                        <ContextCard 
                            icon={
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-muted-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                </svg>
                            }
                            title="Carbon-Free Tourism Infrastructure Can Grow Even Further"
                            items={[
                                "Rwanda is leading the region in sustainability—and expanding carbon-free tourism would make that leadership even stronger.",
                                "Electric safari and tour vehicles are emerging, and increasing access would enhance Rwanda’s green tourism edge.",
                                "More charging stations along tourism routes would support the national shift toward e-mobility.",
                                "The foundation is here—now we’re helping accelerate the transition."
                            ]}
                        />
                        <ContextCard 
                            icon={
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-muted-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            }
                            title="Women Can Benefit Even More from Emerging Green Economy Opportunities"
                            items={[
                                "Rwanda has made remarkable progress in women’s leadership. Strengthening income pathways in the green economy will elevate this even further.",
                                "Many women currently rely on informal work—supporting them with stable, long-term opportunities boosts entire families.",
                                "Skills development, mental wellbeing support, and financial literacy open doors to meaningful participation in Rwanda’s sustainability goals.",
                                "With the right tools, women can become leaders in green transport and community development."
                            ]}
                        />
                        <ContextCard 
                            icon={
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-muted-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                </svg>
                            }
                            title="Children Thrive When Education Support Keeps Pace with Growing Community Needs"
                            items={[
                                "Rwanda continues to prioritize children’s education. Supporting families with additional resources ensures every child keeps up with this progress.",
                                "School fees and materials can be a challenge for some households—helping fill this gap keeps children in class and confident.",
                                "Many brilliant children simply need consistent support to stay aligned with the country’s educational momentum.",
                                "Stronger community support today builds a more knowledgeable, sustainable generation tomorrow."
                            ]}
                        />
                    </div>
                </div>
            </section>

            {/* OUR SOLUTION */}
            <section id="our-solution" className="bg-white dark:bg-deep-green py-20 px-6 md:px-12 transition-colors duration-300">
                <div className="container mx-auto max-w-5xl">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-deep-green dark:text-soft-beige mt-2">How ZERA Is Solving This</h2>
                    </div>

                    <div className="space-y-4">
                        <SolutionItem 
                            title="Carbon-Free Tourism & Advocacy"
                            description={[
                                "We offer responsible, nature-centered tours while advocating for Rwanda’s transition to fully carbon-free safari vehicles.",
                                "At the same time, tourists plant trees — restoring nature and directly supporting communities."
                            ]}
                            buttonText="Explore Carbon-Free Tourism"
                            onAction={() => onNavigate('tourism')}
                        />

                        <SolutionItem 
                            title="Women’s Savings, Skills & Cooperative Leadership"
                            description={[
                                "We help mothers save weekly, learn new skills, gain mental wellbeing support, and build income through community programs.",
                                "Their long-term goal: to own green transport cooperatives across Rwanda, becoming pioneers of sustainable mobility."
                            ]}
                            buttonText="Explore Women’s Empowerment"
                            onAction={() => onNavigate('women')}
                            extraContent={
                                <div className="mt-4 bg-soft-beige dark:bg-white/10 p-4 rounded-lg border-l-4 border-muted-green inline-block">
                                    <p className="font-bold text-sm text-deep-green dark:text-soft-beige uppercase mb-1">Donate directly to this program:</p>
                                    <p className="font-mono text-lg text-deep-green dark:text-soft-beige">+250 784 325 750 — Ndahiro Kennedy</p>
                                </div>
                            }
                        />

                        <SolutionItem 
                            title="Child Education & Family Stability"
                            description={[
                                "We support families so their children can stay in school.",
                                "We help with school fees, materials, and stability at home — giving children the future they deserve."
                            ]}
                            buttonText="Explore Child Education Support"
                            onAction={() => onNavigate('education')}
                        />

                        <SolutionItem 
                            title="Youth & Creative Storytelling"
                            description={[
                                "Storytelling is at the heart of all our programs — from tourism to women’s empowerment.",
                                "We use creativity to preserve culture, inspire youth, and strengthen identity."
                            ]}
                            buttonText="Explore Youth & Storytelling"
                            onAction={() => {
                                // Since there isn't a dedicated page yet, scroll to Get Involved or just top
                                const el = document.getElementById('get-involved');
                                if(el) el.scrollIntoView({ behavior: 'smooth' });
                            }}
                        />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default PurposeProblemSolution;