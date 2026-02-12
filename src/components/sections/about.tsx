import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function AboutSection() {
    const aboutImage = PlaceHolderImages.find((img) => img.id === 'about-room');

    return (
        <section id="story" className="py-20 px-4 md:px-8 bg-background relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="order-2 lg:order-1 space-y-8">
                        <div className="flex items-center space-x-4">
                            <div className="h-[1px] w-12 bg-primary"></div>
                            <span className="text-primary uppercase tracking-widest text-sm font-semibold">Our Philosophy</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
                            A Legacy Preserved, <br /><span className="text-primary/80 italic">A Story Retold.</span>
                        </h2>
                        <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                            Built in the early 20th century, the Suryavanshi Haveli has witnessed the changing tides of time. Painstakingly restored to its former glory, every archway and pillar tells a tale of a bygone era. We invite you to step away from the modern rush and immerse yourself in the slow, rhythmic charm of heritage living.
                        </p>
                        <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                            Our hospitality is rooted in the ancient Indian tradition of "Atithi Devo Bhava" — the guest is god. Experience warmth that feels like coming home.
                        </p>
                        <Link href="/story" className="inline-flex items-center text-primary font-bold uppercase tracking-wider hover:text-primary/80 transition-colors mt-4 group">
                            Read Our Full Story
                            <span className="material-icons ml-2 transform group-hover:translate-x-1 transition-transform">arrow_forward</span>
                        </Link>
                    </div>
                    
                    <div className="order-1 lg:order-2 relative">
                        {aboutImage && (
                            <div className="relative z-10 rounded-lg overflow-hidden shadow-2xl border-4 border-white dark:border-gray-800">
                                <Image 
                                    src={aboutImage.imageUrl} 
                                    alt={aboutImage.description}
                                    data-ai-hint={aboutImage.imageHint}
                                    width={800} 
                                    height={1000}
                                    className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700" 
                                />
                            </div>
                        )}
                        <div className="absolute -bottom-6 -left-6 z-20 bg-primary p-6 rounded shadow-xl hidden md:block">
                            <p className="text-background-dark font-bold text-3xl font-display">99+</p>
                            <p className="text-background-dark/80 text-sm uppercase tracking-wider">Years of History</p>
                        </div>
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-gray-200 dark:bg-gray-800 rounded-full mix-blend-multiply dark:mix-blend-overlay opacity-50 z-0"></div>
                    </div>
                </div>
            </div>
        </section>
    );
}
