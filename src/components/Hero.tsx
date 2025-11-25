import type { ReactNode } from 'react';

interface HeroProps {
  title: string;
  subtitle?: string;
  description?: string;
  backgroundImage?: string;
  children?: ReactNode;
  height?: 'small' | 'medium' | 'large' | 'full';
}

const Hero = ({
  title,
  subtitle,
  description,
  backgroundImage = '/images/hero-bg.png',
  children,
  height = 'large',
}: HeroProps) => {
  const heightClasses = {
    small: 'min-h-[50vh]',
    medium: 'min-h-[70vh]',
    large: 'min-h-[85vh]',
    full: 'min-h-screen',
  };

  return (
    <section
      className={`relative ${heightClasses[height]} flex items-center justify-center overflow-hidden`}
    >
      {/* Background */}
      <div className="absolute inset-0 gradient-primary">
        {backgroundImage && (
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: `url(${backgroundImage})` }}
          />
        )}
        <div className="absolute inset-0 bg-pattern" />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 border-2 border-gold-500/20 transform rotate-45 animate-float" />
      <div className="absolute bottom-20 right-10 w-24 h-24 border-2 border-gold-500/20 transform rotate-45 animate-float" style={{ animationDelay: '1s' }} />

      {/* Content */}
      <div className="relative z-10 container-custom text-center text-white px-4">
        <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
          {subtitle && (
            <p className="text-gold-500 font-semibold text-lg md:text-xl tracking-wide uppercase">
              {subtitle}
            </p>
          )}
          
          <h1 className="heading-1 text-shadow-lg animate-slide-down">
            {title}
          </h1>
          
          {description && (
            <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto leading-relaxed animate-slide-up">
              {description}
            </p>
          )}
          
          {children && (
            <div className="pt-4 animate-scale-in">
              {children}
            </div>
          )}
        </div>
      </div>

      {/* Bottom gradient overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
};

export default Hero;
