import React from 'react';

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  action
}) => {
  return (
    <div className="text-center py-16 px-4 animate-fade-in">
      {icon && (
        <div className="flex justify-center mb-6">
          <div className="p-6 bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl text-gray-400 transform hover:scale-110 transition-transform duration-300">
            {icon}
          </div>
        </div>
      )}
      <h3 className="text-xl font-heading font-bold text-gray-900 mb-3">{title}</h3>
      {description && (
        <p className="text-base text-gray-600 mb-8 max-w-md mx-auto leading-relaxed">{description}</p>
      )}
      {action && <div className="mt-6 flex justify-center">{action}</div>}
    </div>
  );
};
