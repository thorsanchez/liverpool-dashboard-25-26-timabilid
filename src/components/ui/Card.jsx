export const Card = ({ children, className = '', hover = false }) => {
    return (
      <div 
        className={`
          bg-gray-50 rounded-2xl p-6 border-l-6 border-red-600 transition-all duration-300
          ${hover ? 'hover:transform hover:-translate-y-1 hover:shadow-lg' : ''}
          ${className}
        `}
      >
        {children}
      </div>
    );
  };