const fs = require('fs');
const path = require('path');

const directoryPaths = [
  'd:/mern_chat_latest/client/src/pages',
  'd:/mern_chat_latest/client/src/components'
];

const replacements = {
  'bg-\\[#13161b\\]': 'bg-base-100',
  'bg-\\[#181c23\\]': 'bg-base-200',
  'bg-\\[#181c23\\]/50': 'bg-base-200/50',
  'bg-\\[#2a303c\\]': 'bg-base-300',
  'bg-\\[#1e2229\\]': 'bg-base-300/50',
  'bg-\\[#232730\\]': 'bg-base-300',
  'border-white/5': 'border-base-300',
  'border-white/10': 'border-base-300',
  'border-white/20': 'border-base-content/20',
  'text-white': 'text-base-content',
  'text-slate-200': 'text-base-content',
  'text-slate-300': 'text-base-content/80',
  'text-slate-400': 'text-base-content/60',
  'text-slate-500': 'text-base-content/40',
  'bg-\\[#ff7b5c\\]': 'bg-primary',
  'text-\\[#ff7b5c\\]': 'text-primary',
  'border-\\[#ff7b5c\\]': 'border-primary',
  'bg-\\[var\\(--theme-primary\\)\\]': 'bg-primary',
  'text-\\[var\\(--theme-primary\\)\\]': 'text-primary',
  'border-\\[var\\(--theme-primary\\)\\]': 'border-primary',
  'hover:text-\\[#ff7b5c\\]': 'hover:text-primary',
  'hover:bg-\\[#ff6a47\\]': 'hover:bg-primary-focus',
  'hover:bg-\\[#ff6b4a\\]': 'hover:bg-primary-focus',
  'ring-white/20': 'ring-base-content/20',
  'bg-white/10': 'bg-base-content/10',
  'bg-white/5': 'bg-base-content/5',
  'hover:bg-white/5': 'hover:bg-base-content/5',
  'hover:bg-[#343a46]': 'hover:bg-base-300',
  'hover:bg-\\[#343a46\\]': 'hover:bg-base-300'
};

function processDirectory(dir) {
  const files = fs.readdirSync(dir);
  
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDirectory(fullPath);
    } else if (fullPath.endsWith('.jsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      
      for (const [regexStr, replacement] of Object.entries(replacements)) {
        const regex = new RegExp(regexStr, 'g');
        content = content.replace(regex, replacement);
      }
      
      fs.writeFileSync(fullPath, content, 'utf8');
      console.log(`Updated ${fullPath}`);
    }
  }
}

directoryPaths.forEach(processDirectory);
