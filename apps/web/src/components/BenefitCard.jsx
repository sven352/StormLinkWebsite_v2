
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Check } from 'lucide-react';

const BenefitCard = ({ title, description, stats }) => {
  return (
    <Card className="bg-background shadow-sm h-full">
      <CardContent className="p-8 flex flex-col h-full">
        <div className="flex items-start gap-4 mb-6">
          <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm">
            <Check className="w-4 h-4" strokeWidth={3} />
          </div>
          <div className="flex-grow">
            <h3 className="text-xl font-bold mb-3 text-secondary">{title}</h3>
            <p className="text-muted-foreground leading-relaxed">
              {description}
            </p>
          </div>
        </div>
        {stats && (
          <div className="mt-auto pt-6 border-t border-muted-foreground/10">
            <div className="flex items-baseline gap-3 border-l-4 border-primary pl-4">
              <span className="text-4xl font-extrabold text-secondary">{stats.value}</span>
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-wide">{stats.label}</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default BenefitCard;
