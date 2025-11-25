import type { ReactNode } from 'react';

interface CardProps {
  title?: string;
  description?: string;
  icon?: ReactNode;
  image?: string;
  children?: ReactNode;
  variant?: 'default' | 'glass' | 'gradient';
  className?: string;
  onClick?: () => void;
}

const Card = ({
  title,
  description,
  icon,
  image,
  children,
  variant = 'default',
  className = '',
  onClick,
}: CardProps) => {
  const variantClasses = {
    default: 'card',
    glass: 'card-glass',
    gradient: 'gradient-primary text-white shadow-lg',
  };

  return (
    <div
      className={`${variantClasses[variant]} ${className} ${
        onClick ? 'cursor-pointer' : ''
      }`}
      onClick={onClick}
    >
      {image && (
        <div className="mb-4 -mx-6 -mt-6 rounded-t-xl overflow-hidden">
          <img
            src={image}
            alt={title || 'Card image'}
            className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
          />
        </div>
      )}

      {icon && (
        <div className="mb-4 text-4xl text-gold-500 flex justify-center">
          {icon}
        </div>
      )}

      {title && (
        <h3
          className={`font-serif font-bold text-xl md:text-2xl mb-3 ${
            variant === 'gradient' || variant === 'glass' ? 'text-white' : 'text-primary-900'
          }`}
        >
          {title}
        </h3>
      )}

      {description && (
        <p
          className={`leading-relaxed ${
            variant === 'gradient' || variant === 'glass' ? 'text-gray-200' : 'text-gray-600'
          }`}
        >
          {description}
        </p>
      )}

      {children && <div className="mt-4">{children}</div>}
    </div>
  );
};

export default Card;
