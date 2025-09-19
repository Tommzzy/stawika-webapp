import stawikaLogo from 'figma:asset/005471b4350ce6a3cf009791e77c2c587a7e2058.png';

interface StawikaLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showText?: boolean;
  textSize?: 'sm' | 'md' | 'lg' | 'xl';
}

export default function StawikaLogo({ 
  size = 'md', 
  className = '', 
  showText = true,
  textSize = 'md'
}: StawikaLogoProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-20 h-20'
  };

  const textSizeClasses = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
    xl: 'text-3xl'
  };

  if (!showText) {
    return (
      <div className={`${sizeClasses[size]} ${className}`}>
        <img 
          src={stawikaLogo} 
          alt="Stawika Logo" 
          className="w-full h-full object-contain" 
        />
      </div>
    );
  }

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      <div className={sizeClasses[size]}>
        <img 
          src={stawikaLogo} 
          alt="Stawika Logo" 
          className="w-full h-full object-contain" 
        />
      </div>
      <div>
        <h1 className={`${textSizeClasses[textSize]} font-bold gradient-text`}>Stawika</h1>
        <p className="text-xs text-muted-foreground">Smart Lending Platform</p>
      </div>
    </div>
  );
}