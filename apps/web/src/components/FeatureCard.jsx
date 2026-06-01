
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';

const FeatureCard = ({ icon: Icon, title, description, variant = 'default' }) => {
  const cardClasses = variant === 'elevated' 
    ? 'card-hover shadow-md border-transparent' 
    : 'bg-background shadow-sm';

  return (
    <Card className={`${cardClasses} h-full overflow-hidden`}>
      <CardContent className="p-8 flex flex-col h-full">
        <div className="mb-6 inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary text-primary-foreground shadow-sm">
          <Icon className="w-7 h-7" />
        </div>
        <h3 className="text-xl font-bold mb-3 text-secondary">{title}</h3>
        <p className="text-muted-foreground leading-relaxed flex-grow">
          {description}
        </p>
      </CardContent>
    </Card>
  );
};

export default FeatureCard;
