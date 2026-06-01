
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';

const UseCaseCard = ({ icon: Icon, title, description, image }) => {
  return (
    <Card className="card-hover overflow-hidden h-full shadow-md border-transparent">
      {image && (
        <div className="aspect-[16/10] overflow-hidden bg-muted">
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>
      )}
      <CardContent className="p-8 flex flex-col">
        <div className="flex items-center gap-4 mb-4">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary text-primary-foreground shadow-sm">
            <Icon className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-bold text-secondary">{title}</h3>
        </div>
        <p className="text-muted-foreground leading-relaxed text-lg">
          {description}
        </p>
      </CardContent>
    </Card>
  );
};

export default UseCaseCard;
