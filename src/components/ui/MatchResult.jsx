export const MatchResult = ({ result, size = 'md' }) => {
    const getResultStyle = () => {
      switch(result) {
        case 'W': return 'bg-green-500 text-white';
        case 'D': return 'bg-yellow-500 text-white';
        case 'L': return 'bg-red-500 text-white';
        default: return 'bg-gray-400 text-white';
      }
    };
  
    const sizeClass = size === 'sm' ? 'w-6 h-6 text-xs' : 'w-8 h-8 text-sm';
  
    return (
      <div className={`${sizeClass} rounded-full flex items-center justify-center font-bold ${getResultStyle()}`}>
        {result}
      </div>
    );
  };