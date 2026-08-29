import { useState, useRef, KeyboardEvent } from 'react';
import { X } from 'lucide-react';
import { cn } from '../lib/utils';

interface TagInputProps {
  value: string[];
  onChange: (tags: string[]) => void;
  placeholder?: string;
  className?: string;
  variant?: 'default' | 'destructive';
}

export function TagInput({ value = [], onChange, placeholder, className, variant = 'default' }: TagInputProps) {
  const [inputValue, setInputValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    
    // Auto-create tag if comma is typed
    if (val.includes(',')) {
      const newTags = val
        .split(',')
        .map(t => t.trim())
        .filter(t => t.length > 0 && !value.includes(t));
      
      if (newTags.length > 0) {
        onChange([...value, ...newTags]);
      }
      setInputValue('');
    } else {
      setInputValue(val);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const val = inputValue.trim();
      if (val && !value.includes(val)) {
        onChange([...value, val]);
        setInputValue('');
      }
    } else if (e.key === 'Backspace' && inputValue === '' && value.length > 0) {
      // Pop last tag if backspace is pressed on empty input
      e.preventDefault();
      const lastTag = value[value.length - 1];
      onChange(value.slice(0, -1));
      // Optionally put the text back in the input for easy editing
      setInputValue(lastTag);
    }
  };

  const removeTag = (tagToRemove: string) => {
    onChange(value.filter(t => t !== tagToRemove));
  };

  return (
    <div 
      className={cn(
        "flex flex-wrap items-center gap-2 bg-background border border-border rounded-xl p-2 focus-within:ring-2 focus-within:ring-primary/50 transition-all",
        className
      )}
      onClick={() => inputRef.current?.focus()}
    >
      {value.map((tag) => (
        <span 
          key={tag} 
          className={cn(
            "flex items-center gap-1 px-2.5 py-1 text-sm rounded-lg font-medium animate-in fade-in zoom-in duration-200",
            variant === 'destructive' 
              ? "bg-destructive/10 text-destructive border border-destructive/20" 
              : "bg-secondary text-secondary-foreground"
          )}
        >
          {tag}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              removeTag(tag);
            }}
            className={cn(
              "p-0.5 rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors",
              variant === 'destructive' ? "hover:bg-destructive/20" : ""
            )}
          >
            <X className="w-3 h-3" />
          </button>
        </span>
      ))}
      <input
        ref={inputRef}
        type="text"
        value={inputValue}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        placeholder={value.length === 0 ? placeholder : ''}
        className="flex-1 min-w-[120px] bg-transparent outline-none py-1 px-1 text-sm text-foreground placeholder:text-muted-foreground/50"
      />
    </div>
  );
}
